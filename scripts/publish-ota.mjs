import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT, 'dist');
const OUT_DIR = path.join(ROOT, 'ota-out');
const REPO = 'strangerforge/refik-ota';

// Standard CRC32 table for pure-Node POSIX-slash ZIP builder (avoids Windows backslash ZipInputStream issues)
const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC_TABLE[i] = c >>> 0;
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function walkFiles(dir, base = dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...walkFiles(full, base));
    } else {
      const rel = path.relative(base, full).split(path.sep).join('/');
      out.push({ full, rel });
    }
  }
  return out;
}

function createPosixZip(sourceDir, targetZipPath) {
  const files = walkFiles(sourceDir);
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const { full, rel } of files) {
    const raw = fs.readFileSync(full);
    const nameBuf = Buffer.from(rel, 'utf8');
    const crc = crc32(raw);
    const isAlreadyCompressed = /\.(mp3|png|jpg|jpeg|webp|woff2)$/i.test(rel);
    const method = isAlreadyCompressed ? 0 : 8;
    const body = method === 8 ? zlib.deflateRawSync(raw, { level: 9 }) : raw;

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0x0800, 6); // UTF-8 filename flag
    localHeader.writeUInt16LE(method, 8);
    localHeader.writeUInt16LE(0, 10);
    localHeader.writeUInt16LE(0, 12);
    localHeader.writeUInt32LE(crc, 14);
    localHeader.writeUInt32LE(body.length, 18);
    localHeader.writeUInt32LE(raw.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    localParts.push(localHeader, nameBuf, body);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(0x0800, 8);
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt16LE(0, 12);
    centralHeader.writeUInt16LE(0, 14);
    centralHeader.writeUInt32LE(crc, 16);
    centralHeader.writeUInt32LE(body.length, 20);
    centralHeader.writeUInt32LE(raw.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);

    centralParts.push(centralHeader, nameBuf);
    offset += localHeader.length + nameBuf.length + body.length;
  }

  const centralDir = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(files.length, 8);
  eocd.writeUInt16LE(files.length, 10);
  eocd.writeUInt32LE(centralDir.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  fs.writeFileSync(targetZipPath, Buffer.concat([...localParts, centralDir, eocd]));
}

function readVersionInfo() {
  const src = fs.readFileSync(path.join(ROOT, 'src/version.ts'), 'utf8');
  const verMatch = src.match(/APP_BUNDLE_VERSION\s*=\s*'([^']+)'/);
  const codeMatch = src.match(/NATIVE_VERSION_CODE\s*=\s*(\d+)/);
  if (!verMatch || !codeMatch) {
    throw new Error('src/version.ts icinden surum bilgisi okunamadi.');
  }
  return {
    version: verMatch[1],
    minNativeVersionCode: Number(codeMatch[1]),
  };
}

function main() {
  const args = process.argv.slice(2);
  const skipUpload = args.includes('--pack-only');
  const notesIdx = args.indexOf('--notes');
  const notesTr =
    notesIdx >= 0 && args[notesIdx + 1]
      ? args[notesIdx + 1]
      : 'Performans, icerik ve hata duzeltmeleri iceren yeni surum.';

  const { version, minNativeVersionCode } = readVersionInfo();
  const tag = `ota-v${version}`;

  console.log(`[Refik OTA] Building web bundle v${version}...`);
  execSync('npm run build', { cwd: ROOT, stdio: 'inherit' });

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const zipPath = path.join(OUT_DIR, 'ota-bundle.zip');
  createPosixZip(DIST_DIR, zipPath);

  const zipBytes = fs.readFileSync(zipPath);
  const sha256 = crypto.createHash('sha256').update(zipBytes).digest('hex');

  const manifest = {
    version,
    minNativeVersionCode,
    bundleUrl: `https://github.com/${REPO}/releases/download/${tag}/ota-bundle.zip`,
    sha256,
    notesTr,
    notesEn: 'New update with improvements and fixes.',
    apkUrl: `https://github.com/${REPO}/releases/download/${tag}/Refik-Hac-Umre-Arkadasi.apk`,
    releasedAt: new Date().toISOString(),
  };

  const manifestPath = path.join(OUT_DIR, 'ota-manifest.json');
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + '\n', 'utf8');

  console.log(`[Refik OTA] Packed ${zipPath} (${(zipBytes.length / 1024 / 1024).toFixed(2)} MB)`);
  console.log(`[Refik OTA] SHA-256: ${sha256}`);

  if (skipUpload) {
    console.log('[Refik OTA] --pack-only aktif; GitHub yuklemesi atlandi.');
    return;
  }

  const apkPath = path.join(ROOT, 'Refik-Hac-Umre-Arkadasi.apk');
  const assets = [manifestPath, zipPath];
  if (fs.existsSync(apkPath)) {
    assets.push(apkPath);
  }
  const quotedAssets = assets.map((a) => `"${a}"`).join(' ');

  let releaseExists = false;
  try {
    execSync(`gh release view ${tag} --repo ${REPO}`, { stdio: 'ignore' });
    releaseExists = true;
  } catch {
    releaseExists = false;
  }

  if (releaseExists) {
    console.log(`[Refik OTA] Updating existing release ${tag} on ${REPO}...`);
    execSync(`gh release upload ${tag} ${quotedAssets} --repo ${REPO} --clobber`, {
      stdio: 'inherit',
    });
  } else {
    console.log(`[Refik OTA] Creating release ${tag} on ${REPO}...`);
    execSync(
      `gh release create ${tag} ${quotedAssets} --repo ${REPO} --title "Refik OTA v${version}" --notes "${notesTr.replace(/"/g, "'")}" --latest`,
      { stdio: 'inherit' }
    );
  }

  console.log(`[Refik OTA] Published! Phones will auto-update from:`);
  console.log(`  https://github.com/${REPO}/releases/latest/download/ota-manifest.json`);
}

main();
