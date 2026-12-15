package com.refik.hacumre;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageInfo;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import androidx.core.content.pm.PackageInfoCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;
import org.json.JSONObject;

@CapacitorPlugin(name = "RefikOta")
public class RefikOtaPlugin extends Plugin {

    private static final String OTA_PREFS = "RefikOtaPrefs";
    private static final String KEY_ACTIVE_VERSION = "activeVersion";
    private static final String KEY_PENDING_CONFIRM = "pendingConfirmVersion";
    private static final String KEY_PREVIOUS_PATH = "previousServerPath";
    private static final String KEY_PREVIOUS_VERSION = "previousVersion";
    private static final String CAP_PREFS = com.getcapacitor.plugin.WebView.WEBVIEW_PREFS_NAME;
    private static final String CAP_SERVER_PATH = com.getcapacitor.plugin.WebView.CAP_SERVER_PATH;
    private static final int CONNECT_TIMEOUT_MS = 12_000;
    private static final int READ_TIMEOUT_MS = 25_000;
    private static final long ROLLBACK_WATCHDOG_MS = 10_000L;

    private final ExecutorService executor = Executors.newSingleThreadExecutor();
    private final Handler mainHandler = new Handler(Looper.getMainLooper());
    private Runnable watchdogRunnable;

    @Override
    public void load() {
        Context ctx = getContext();
        if (ctx == null) return;

        SharedPreferences capPrefs = ctx.getSharedPreferences(CAP_PREFS, Activity.MODE_PRIVATE);
        SharedPreferences otaPrefs = ctx.getSharedPreferences(OTA_PREFS, Activity.MODE_PRIVATE);

        // If Capacitor cleared serverBasePath after a fresh APK install, reset OTA state to match built-in bundle
        String serverPath = capPrefs.getString(CAP_SERVER_PATH, "");
        if (serverPath == null || serverPath.isEmpty() || !new File(serverPath, "index.html").exists()) {
            otaPrefs
                .edit()
                .remove(KEY_ACTIVE_VERSION)
                .remove(KEY_PENDING_CONFIRM)
                .remove(KEY_PREVIOUS_PATH)
                .remove(KEY_PREVIOUS_VERSION)
                .apply();
            if (serverPath != null && !serverPath.isEmpty()) {
                capPrefs.edit().putString(CAP_SERVER_PATH, "").apply();
            }
            return;
        }

        // Start anti-brick rollback watchdog when booting a newly downloaded OTA bundle
        String pending = otaPrefs.getString(KEY_PENDING_CONFIRM, null);
        if (pending != null && !pending.isEmpty()) {
            watchdogRunnable = () -> rollbackToSafeBundle();
            mainHandler.postDelayed(watchdogRunnable, ROLLBACK_WATCHDOG_MS);
        }
    }

    @PluginMethod
    public void notifyAppReady(PluginCall call) {
        if (watchdogRunnable != null) {
            mainHandler.removeCallbacks(watchdogRunnable);
            watchdogRunnable = null;
        }
        Context ctx = getContext();
        if (ctx != null) {
            SharedPreferences otaPrefs = ctx.getSharedPreferences(OTA_PREFS, Activity.MODE_PRIVATE);
            otaPrefs.edit().remove(KEY_PENDING_CONFIRM).apply();
        }
        JSObject out = new JSObject();
        out.put("confirmed", true);
        call.resolve(out);
    }

    @PluginMethod
    public void getInfo(PluginCall call) {
        Context ctx = getContext();
        if (ctx == null) {
            call.reject("Context hazir degil.");
            return;
        }
        SharedPreferences capPrefs = ctx.getSharedPreferences(CAP_PREFS, Activity.MODE_PRIVATE);
        SharedPreferences otaPrefs = ctx.getSharedPreferences(OTA_PREFS, Activity.MODE_PRIVATE);
        String serverPath = capPrefs.getString(CAP_SERVER_PATH, "");
        boolean isOtaActive = serverPath != null && !serverPath.isEmpty() && new File(serverPath, "index.html").exists();

        JSObject out = new JSObject();
        out.put("nativeVersionCode", getNativeVersionCode(ctx));
        out.put("nativeVersionName", getNativeVersionName(ctx));
        out.put("activeOtaVersion", isOtaActive ? otaPrefs.getString(KEY_ACTIVE_VERSION, "") : "");
        out.put("isOtaActive", isOtaActive);
        call.resolve(out);
    }

    @PluginMethod
    public void checkAndDownload(PluginCall call) {
        String manifestUrl = call.getString("manifestUrl", "");
        String currentVersion = call.getString("currentVersion", "0.0.0");
        if (manifestUrl == null || manifestUrl.isEmpty()) {
            call.reject("Guncelleme adresi bos.");
            return;
        }

        Context ctx = getContext();
        if (ctx == null) {
            call.reject("Context hazir degil.");
            return;
        }

        executor.execute(() -> {
            try {
                byte[] manifestBytes = downloadBytes(manifestUrl, 256 * 1024);
                JSONObject manifest = new JSONObject(new String(manifestBytes, StandardCharsets.UTF_8));

                String remoteVersion = manifest.optString("version", "").trim();
                int minNative = manifest.optInt("minNativeVersionCode", 1);
                String bundleUrl = manifest.optString("bundleUrl", "").trim();
                String expectedSha = manifest.optString("sha256", "").trim().toLowerCase();
                String notesTr = manifest.optString("notesTr", "");
                String notesEn = manifest.optString("notesEn", "");
                String apkUrl = manifest.optString("apkUrl", "").trim();

                if (remoteVersion.isEmpty()) {
                    JSObject res = new JSObject();
                    res.put("status", "up_to_date");
                    call.resolve(res);
                    return;
                }

                SharedPreferences otaPrefs = ctx.getSharedPreferences(OTA_PREFS, Activity.MODE_PRIVATE);
                String activeOta = otaPrefs.getString(KEY_ACTIVE_VERSION, "");
                String effectiveCurrent = (activeOta != null && !activeOta.isEmpty()) ? activeOta : currentVersion;

                if (compareSemver(remoteVersion, effectiveCurrent) <= 0) {
                    JSObject res = new JSObject();
                    res.put("status", "up_to_date");
                    res.put("currentVersion", effectiveCurrent);
                    call.resolve(res);
                    return;
                }

                long installedCode = getNativeVersionCode(ctx);
                if (installedCode < minNative) {
                    JSObject res = new JSObject();
                    res.put("status", "native_required");
                    res.put("version", remoteVersion);
                    res.put("notesTr", notesTr);
                    res.put("notesEn", notesEn);
                    res.put("apkUrl", apkUrl);
                    call.resolve(res);
                    return;
                }

                if (bundleUrl.isEmpty() || expectedSha.length() != 64) {
                    JSObject res = new JSObject();
                    res.put("status", "up_to_date");
                    call.resolve(res);
                    return;
                }

                // Download ZIP to temp file & verify SHA-256
                File otaRoot = new File(ctx.getFilesDir(), "refik-ota");
                if (!otaRoot.exists()) otaRoot.mkdirs();

                File tempZip = new File(otaRoot, "download-" + System.currentTimeMillis() + ".zip");
                String actualSha;
                try {
                    actualSha = downloadToFileAndHash(bundleUrl, tempZip);
                    if (!actualSha.equalsIgnoreCase(expectedSha)) {
                        tempZip.delete();
                        call.reject("Guncelleme paketi dogrulanamadi (SHA-256 uyusmazligi).");
                        return;
                    }

                    String safeDirName = "v_" + remoteVersion.replaceAll("[^a-zA-Z0-9._-]", "_");
                    File stagingDir = new File(otaRoot, safeDirName + "_tmp_" + System.currentTimeMillis());
                    unzipSafely(tempZip, stagingDir);

                    File entryHtml = new File(stagingDir, "index.html");
                    if (!entryHtml.exists()) {
                        deleteRecursive(stagingDir);
                        call.reject("Guncelleme paketinde index.html bulunamadi.");
                        return;
                    }

                    File finalDir = new File(otaRoot, safeDirName);
                    if (finalDir.exists()) {
                        deleteRecursive(finalDir);
                    }
                    if (!stagingDir.renameTo(finalDir)) {
                        deleteRecursive(stagingDir);
                        call.reject("Guncelleme klasoru yerlestirilemedi.");
                        return;
                    }

                    // Persist new serverBasePath so next launch automatically uses the updated bundle
                    SharedPreferences capPrefs = ctx.getSharedPreferences(CAP_PREFS, Activity.MODE_PRIVATE);
                    String prevPath = capPrefs.getString(CAP_SERVER_PATH, "");
                    String prevVer = otaPrefs.getString(KEY_ACTIVE_VERSION, "");

                    otaPrefs
                        .edit()
                        .putString(KEY_PREVIOUS_PATH, prevPath != null ? prevPath : "")
                        .putString(KEY_PREVIOUS_VERSION, prevVer != null ? prevVer : "")
                        .putString(KEY_ACTIVE_VERSION, remoteVersion)
                        .putString(KEY_PENDING_CONFIRM, remoteVersion)
                        .apply();

                    capPrefs.edit().putString(CAP_SERVER_PATH, finalDir.getAbsolutePath()).apply();

                    cleanupOldBundles(otaRoot, finalDir.getName(), prevPath);

                    JSObject res = new JSObject();
                    res.put("status", "ready");
                    res.put("version", remoteVersion);
                    res.put("notesTr", notesTr);
                    res.put("notesEn", notesEn);
                    res.put("bundlePath", finalDir.getAbsolutePath());
                    call.resolve(res);
                } finally {
                    if (tempZip.exists()) tempZip.delete();
                }
            } catch (Exception ex) {
                call.reject("Guncelleme kontrol edilemedi: " + ex.getLocalizedMessage());
            }
        });
    }

    @PluginMethod
    public void applyUpdateNow(PluginCall call) {
        Context ctx = getContext();
        if (ctx == null || getBridge() == null) {
            call.reject("Bridge hazir degil.");
            return;
        }
        SharedPreferences capPrefs = ctx.getSharedPreferences(CAP_PREFS, Activity.MODE_PRIVATE);
        String serverPath = capPrefs.getString(CAP_SERVER_PATH, "");
        if (serverPath == null || serverPath.isEmpty() || !new File(serverPath, "index.html").exists()) {
            call.reject("Uygulanacak guncelleme paketi bulunamadi.");
            return;
        }
        // Start watchdog before switching to newly downloaded bundle
        if (watchdogRunnable != null) {
            mainHandler.removeCallbacks(watchdogRunnable);
        }
        watchdogRunnable = () -> rollbackToSafeBundle();
        mainHandler.postDelayed(watchdogRunnable, ROLLBACK_WATCHDOG_MS);

        mainHandler.post(() -> {
            getBridge().setServerBasePath(serverPath);
            call.resolve();
        });
    }

    @PluginMethod
    public void resetToBuiltin(PluginCall call) {
        rollbackToBuiltinOnly();
        call.resolve();
    }

    @PluginMethod
    public void openExternalUrl(PluginCall call) {
        String url = call.getString("url", "");
        if (url == null || (!url.startsWith("https://") && !url.startsWith("http://"))) {
            call.reject("Gecersiz baglanti.");
            return;
        }
        try {
            Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
            intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(intent);
            call.resolve();
        } catch (Exception ex) {
            call.reject(ex.getLocalizedMessage());
        }
    }

    private void rollbackToSafeBundle() {
        Context ctx = getContext();
        if (ctx == null) return;

        SharedPreferences capPrefs = ctx.getSharedPreferences(CAP_PREFS, Activity.MODE_PRIVATE);
        SharedPreferences otaPrefs = ctx.getSharedPreferences(OTA_PREFS, Activity.MODE_PRIVATE);

        String failedPath = capPrefs.getString(CAP_SERVER_PATH, "");
        String prevPath = otaPrefs.getString(KEY_PREVIOUS_PATH, "");
        String prevVer = otaPrefs.getString(KEY_PREVIOUS_VERSION, "");

        boolean canUsePrev =
            prevPath != null &&
            !prevPath.isEmpty() &&
            !prevPath.equals(failedPath) &&
            new File(prevPath, "index.html").exists();

        if (canUsePrev) {
            capPrefs.edit().putString(CAP_SERVER_PATH, prevPath).apply();
            otaPrefs
                .edit()
                .putString(KEY_ACTIVE_VERSION, prevVer != null ? prevVer : "")
                .remove(KEY_PENDING_CONFIRM)
                .apply();
            if (getBridge() != null) {
                mainHandler.post(() -> getBridge().setServerBasePath(prevPath));
            }
        } else {
            rollbackToBuiltinOnly();
        }

        if (failedPath != null && !failedPath.isEmpty()) {
            deleteRecursive(new File(failedPath));
        }
    }

    private void rollbackToBuiltinOnly() {
        Context ctx = getContext();
        if (ctx == null) return;
        SharedPreferences capPrefs = ctx.getSharedPreferences(CAP_PREFS, Activity.MODE_PRIVATE);
        SharedPreferences otaPrefs = ctx.getSharedPreferences(OTA_PREFS, Activity.MODE_PRIVATE);
        capPrefs.edit().putString(CAP_SERVER_PATH, "").apply();
        otaPrefs
            .edit()
            .remove(KEY_ACTIVE_VERSION)
            .remove(KEY_PENDING_CONFIRM)
            .remove(KEY_PREVIOUS_PATH)
            .remove(KEY_PREVIOUS_VERSION)
            .apply();
        if (getBridge() != null) {
            mainHandler.post(() -> getBridge().setServerAssetPath("public"));
        }
    }

    private HttpURLConnection openConnectionFollowingRedirects(String urlStr) throws IOException {
        String current = urlStr;
        for (int i = 0; i < 6; i++) {
            URL url = new URL(current);
            if (!"https".equalsIgnoreCase(url.getProtocol())) {
                throw new IOException("Yalnizca HTTPS guncelleme adresleri kabul edilir.");
            }
            HttpURLConnection conn = (HttpURLConnection) url.openConnection();
            conn.setInstanceFollowRedirects(false);
            conn.setConnectTimeout(CONNECT_TIMEOUT_MS);
            conn.setReadTimeout(READ_TIMEOUT_MS);
            conn.setRequestProperty("User-Agent", "Refik-Android-OTA/1.0");
            conn.setRequestProperty("Cache-Control", "no-cache");
            int code = conn.getResponseCode();
            if (code == HttpURLConnection.HTTP_MOVED_PERM ||
                code == HttpURLConnection.HTTP_MOVED_TEMP ||
                code == HttpURLConnection.HTTP_SEE_OTHER ||
                code == 307 ||
                code == 308) {
                String loc = conn.getHeaderField("Location");
                conn.disconnect();
                if (loc == null || loc.isEmpty()) {
                    throw new IOException("Gecersiz yonlendirme.");
                }
                current = new URL(url, loc).toString();
                continue;
            }
            if (code < 200 || code >= 300) {
                conn.disconnect();
                throw new IOException("HTTP " + code);
            }
            return conn;
        }
        throw new IOException("Cok fazla yonlendirme.");
    }

    private byte[] downloadBytes(String urlStr, int maxBytes) throws IOException {
        HttpURLConnection conn = openConnectionFollowingRedirects(urlStr);
        try (InputStream is = new BufferedInputStream(conn.getInputStream());
             ByteArrayOutputStream bos = new ByteArrayOutputStream()) {
            byte[] buf = new byte[4096];
            int total = 0;
            int read;
            while ((read = is.read(buf)) != -1) {
                total += read;
                if (total > maxBytes) {
                    throw new IOException("Manifest boyutu siniri asildi.");
                }
                bos.write(buf, 0, read);
            }
            return bos.toByteArray();
        } finally {
            conn.disconnect();
        }
    }

    private String downloadToFileAndHash(String urlStr, File target) throws Exception {
        HttpURLConnection conn = openConnectionFollowingRedirects(urlStr);
        MessageDigest digest = MessageDigest.getInstance("SHA-256");
        try (InputStream is = new BufferedInputStream(conn.getInputStream());
             FileOutputStream fos = new FileOutputStream(target)) {
            byte[] buf = new byte[8192];
            int read;
            while ((read = is.read(buf)) != -1) {
                digest.update(buf, 0, read);
                fos.write(buf, 0, read);
            }
        } finally {
            conn.disconnect();
        }
        byte[] hash = digest.digest();
        StringBuilder sb = new StringBuilder(hash.length * 2);
        for (byte b : hash) {
            sb.append(String.format("%02x", b));
        }
        return sb.toString();
    }

    private void unzipSafely(File zipFile, File destDir) throws IOException {
        if (!destDir.exists()) destDir.mkdirs();
        String destCanonical = destDir.getCanonicalPath();

        try (ZipInputStream zis = new ZipInputStream(new BufferedInputStream(new FileInputStream(zipFile)))) {
            ZipEntry entry;
            byte[] buf = new byte[8192];
            while ((entry = zis.getNextEntry()) != null) {
                String name = entry.getName();
                if (name == null || name.isEmpty()) continue;
                File outFile = new File(destDir, name);
                String outCanonical = outFile.getCanonicalPath();
                if (!outCanonical.startsWith(destCanonical + File.separator) && !outCanonical.equals(destCanonical)) {
                    throw new IOException("Guvenlik hatasi: Zip-Slip engellendi (" + name + ")");
                }
                if (entry.isDirectory()) {
                    outFile.mkdirs();
                } else {
                    File parent = outFile.getParentFile();
                    if (parent != null && !parent.exists()) parent.mkdirs();
                    try (FileOutputStream fos = new FileOutputStream(outFile)) {
                        int read;
                        while ((read = zis.read(buf)) != -1) {
                            fos.write(buf, 0, read);
                        }
                    }
                }
                zis.closeEntry();
            }
        }
    }

    private void cleanupOldBundles(File otaRoot, String keepDirName, String keepPrevPath) {
        File[] children = otaRoot.listFiles();
        if (children == null) return;
        for (File f : children) {
            if (f.getName().equals(keepDirName)) continue;
            if (keepPrevPath != null && !keepPrevPath.isEmpty() && f.getAbsolutePath().equals(keepPrevPath)) {
                continue;
            }
            deleteRecursive(f);
        }
    }

    private void deleteRecursive(File target) {
        if (target == null || !target.exists()) return;
        if (target.isDirectory()) {
            File[] children = target.listFiles();
            if (children != null) {
                for (File c : children) {
                    deleteRecursive(c);
                }
            }
        }
        target.delete();
    }

    private long getNativeVersionCode(Context ctx) {
        try {
            PackageInfo info = ctx.getPackageManager().getPackageInfo(ctx.getPackageName(), 0);
            return PackageInfoCompat.getLongVersionCode(info);
        } catch (Exception ignored) {
            return 1;
        }
    }

    private String getNativeVersionName(Context ctx) {
        try {
            PackageInfo info = ctx.getPackageManager().getPackageInfo(ctx.getPackageName(), 0);
            return info.versionName != null ? info.versionName : "1.0";
        } catch (Exception ignored) {
            return "1.0";
        }
    }

    static int compareSemver(String a, String b) {
        String[] pa = a.replaceFirst("^v", "").split("\\.");
        String[] pb = b.replaceFirst("^v", "").split("\\.");
        int len = Math.max(pa.length, pb.length);
        for (int i = 0; i < len; i++) {
            int na = i < pa.length ? parseIntSafe(pa[i]) : 0;
            int nb = i < pb.length ? parseIntSafe(pb[i]) : 0;
            if (na != nb) return Integer.compare(na, nb);
        }
        return 0;
    }

    private static int parseIntSafe(String s) {
        try {
            return Integer.parseInt(s.replaceAll("[^0-9].*$", ""));
        } catch (Exception ignored) {
            return 0;
        }
    }

    @Override
    protected void handleOnDestroy() {
        if (watchdogRunnable != null) {
            mainHandler.removeCallbacks(watchdogRunnable);
        }
        executor.shutdownNow();
        super.handleOnDestroy();
    }
}
