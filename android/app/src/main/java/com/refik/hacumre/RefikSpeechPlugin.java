package com.refik.hacumre;

import android.content.Context;
import android.content.Intent;
import android.content.res.AssetFileDescriptor;
import android.media.AudioAttributes;
import android.media.MediaPlayer;
import android.media.PlaybackParams;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.UUID;

@CapacitorPlugin(name = "RefikSpeech")
public class RefikSpeechPlugin extends Plugin implements TextToSpeech.OnInitListener {

    private static final String GOOGLE_TTS_ENGINE = "com.google.android.tts";

    private TextToSpeech tts;
    private MediaPlayer mediaPlayer;
    private volatile boolean ttsReady = false;
    private volatile boolean initFailed = false;
    private boolean triedGoogleFallback = false;

    private PluginCall activeSpeakCall;
    private String finalUtteranceId;
    private PluginCall pendingSpeakCall;
    private PluginCall activeAssetCall;
    private final Handler mainHandler = new Handler(Looper.getMainLooper());

    @Override
    public void load() {
        initTts(null);
    }

    private void initTts(String enginePackage) {
        Context ctx = getContext();
        if (ctx == null) return;
        ttsReady = false;
        initFailed = false;
        if (tts != null) {
            try {
                tts.stop();
                tts.shutdown();
            } catch (Exception ignored) {}
            tts = null;
        }
        try {
            if (enginePackage != null) {
                tts = new TextToSpeech(ctx.getApplicationContext(), this, enginePackage);
            } else {
                tts = new TextToSpeech(ctx.getApplicationContext(), this);
            }
        } catch (Exception ex) {
            if (!triedGoogleFallback && !GOOGLE_TTS_ENGINE.equals(enginePackage)) {
                triedGoogleFallback = true;
                initTts(GOOGLE_TTS_ENGINE);
            } else {
                initFailed = true;
                rejectPending("TTS baslatilamadi: " + ex.getLocalizedMessage());
            }
        }
    }

    @Override
    public void onInit(int status) {
        if (status == TextToSpeech.SUCCESS && tts != null) {
            // If default engine has no Turkish voice and Google TTS has not been tried yet, switch to Google TTS
            if (!triedGoogleFallback && !hasLanguagePrefix("tr") && isPackageInstalled(GOOGLE_TTS_ENGINE)) {
                triedGoogleFallback = true;
                initTts(GOOGLE_TTS_ENGINE);
                return;
            }
            configureTts();
            ttsReady = true;
            initFailed = false;

            PluginCall queued = pendingSpeakCall;
            pendingSpeakCall = null;
            if (queued != null) {
                executeSpeak(queued);
            }
            return;
        }

        if (!triedGoogleFallback && isPackageInstalled(GOOGLE_TTS_ENGINE)) {
            triedGoogleFallback = true;
            initTts(GOOGLE_TTS_ENGINE);
            return;
        }

        initFailed = true;
        rejectPending("Cihazda sesli okuma motoru bulunamadi.");
    }

    private void configureTts() {
        if (tts == null) return;
        AudioAttributes attrs = new AudioAttributes.Builder()
            .setUsage(AudioAttributes.USAGE_MEDIA)
            .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
            .build();
        tts.setAudioAttributes(attrs);
        tts.setOnUtteranceProgressListener(
            new UtteranceProgressListener() {
                @Override
                public void onStart(String utteranceId) {}

                @Override
                public void onDone(String utteranceId) {
                    if (utteranceId != null && utteranceId.equals(finalUtteranceId)) {
                        resolveActiveSpeak();
                    }
                }

                @Override
                public void onError(String utteranceId) {
                    if (utteranceId != null && utteranceId.equals(finalUtteranceId)) {
                        rejectActiveSpeak("Sesli okuma sirasinda hata olustu.");
                    }
                }

                @Override
                public void onError(String utteranceId, int errorCode) {
                    if (utteranceId != null && utteranceId.equals(finalUtteranceId)) {
                        rejectActiveSpeak("Sesli okuma hatasi (" + errorCode + ").");
                    }
                }
            }
        );
    }

    private boolean isPackageInstalled(String pkg) {
        try {
            Context ctx = getContext();
            if (ctx == null) return false;
            ctx.getPackageManager().getPackageInfo(pkg, 0);
            return true;
        } catch (Exception ignored) {
            return false;
        }
    }

    private boolean hasLanguagePrefix(String prefix) {
        if (tts == null) return false;
        try {
            Locale primary = Locale.forLanguageTag(prefix.equals("tr") ? "tr-TR" : prefix);
            int res = tts.isLanguageAvailable(primary);
            if (res >= TextToSpeech.LANG_AVAILABLE) return true;
            Set<Locale> available = tts.getAvailableLanguages();
            if (available != null) {
                for (Locale l : available) {
                    if (l != null && prefix.equalsIgnoreCase(l.getLanguage())) {
                        return true;
                    }
                }
            }
        } catch (Exception ignored) {}
        return false;
    }

    private Locale resolveBestLocale(String langTag) {
        Locale requested = Locale.forLanguageTag(langTag != null && !langTag.isEmpty() ? langTag : "tr-TR");
        if (tts == null) return requested;
        try {
            if (tts.isLanguageAvailable(requested) >= TextToSpeech.LANG_AVAILABLE) {
                return requested;
            }
            String baseLang = requested.getLanguage();
            Locale baseLocale = new Locale(baseLang);
            if (tts.isLanguageAvailable(baseLocale) >= TextToSpeech.LANG_AVAILABLE) {
                return baseLocale;
            }
            Set<Locale> available = tts.getAvailableLanguages();
            if (available != null) {
                for (Locale loc : available) {
                    if (loc != null && baseLang.equalsIgnoreCase(loc.getLanguage())) {
                        return loc;
                    }
                }
            }
            Locale deviceDefault = Locale.getDefault();
            if (tts.isLanguageAvailable(deviceDefault) >= TextToSpeech.LANG_AVAILABLE) {
                return deviceDefault;
            }
        } catch (Exception ignored) {}
        return requested;
    }

    @PluginMethod
    public void speak(PluginCall call) {
        String text = call.getString("text", "");
        if (text == null || text.trim().isEmpty()) {
            call.resolve();
            return;
        }

        stopInternal();

        if (initFailed) {
            // Try one fresh initialization before giving up
            triedGoogleFallback = false;
            pendingSpeakCall = call;
            initTts(null);
            schedulePendingTimeout(call);
            return;
        }

        if (!ttsReady || tts == null) {
            pendingSpeakCall = call;
            if (tts == null) {
                initTts(null);
            }
            schedulePendingTimeout(call);
            return;
        }

        executeSpeak(call);
    }

    private void schedulePendingTimeout(PluginCall call) {
        mainHandler.postDelayed(
            () -> {
                if (pendingSpeakCall == call) {
                    pendingSpeakCall = null;
                    call.reject("Sesli okuma motoru zaman asimina ugradi.");
                }
            },
            4500
        );
    }

    private void executeSpeak(PluginCall call) {
        if (tts == null || !ttsReady) {
            call.reject("Sesli okuma motoru hazir degil.");
            return;
        }

        String text = call.getString("text", "").trim();
        String lang = call.getString("lang", "tr-TR");
        float rate = call.getFloat("rate", 1.0f);
        if (rate < 0.5f || rate > 2.0f) rate = 1.0f;

        Locale chosen = resolveBestLocale(lang);
        tts.setLanguage(chosen);
        tts.setSpeechRate(rate);
        tts.setPitch(1.0f);

        List<String> chunks = splitChunks(text, 850);
        if (chunks.isEmpty()) {
            call.resolve();
            return;
        }

        activeSpeakCall = call;
        String baseId = "refik-" + UUID.randomUUID().toString();
        finalUtteranceId = baseId + "-" + (chunks.size() - 1);

        for (int i = 0; i < chunks.size(); i++) {
            String uid = baseId + "-" + i;
            Bundle params = new Bundle();
            params.putString(TextToSpeech.Engine.KEY_PARAM_UTTERANCE_ID, uid);
            params.putFloat(TextToSpeech.Engine.KEY_PARAM_VOLUME, 1.0f);
            int queueMode = (i == 0) ? TextToSpeech.QUEUE_FLUSH : TextToSpeech.QUEUE_ADD;
            int res = tts.speak(chunks.get(i), queueMode, params, uid);
            if (res == TextToSpeech.ERROR) {
                rejectActiveSpeak("Cihaz metni seslendiremedi.");
                return;
            }
        }
    }

    private List<String> splitChunks(String text, int maxLen) {
        List<String> out = new ArrayList<>();
        if (text.length() <= maxLen) {
            out.add(text);
            return out;
        }
        String[] sentences = text.split("(?<=[.!?\\n])\\s+");
        StringBuilder current = new StringBuilder();
        for (String sentence : sentences) {
            if (sentence.length() > maxLen) {
                if (current.length() > 0) {
                    out.add(current.toString().trim());
                    current.setLength(0);
                }
                int idx = 0;
                while (idx < sentence.length()) {
                    int end = Math.min(sentence.length(), idx + maxLen);
                    out.add(sentence.substring(idx, end).trim());
                    idx = end;
                }
                continue;
            }
            if (current.length() + sentence.length() + 1 > maxLen && current.length() > 0) {
                out.add(current.toString().trim());
                current.setLength(0);
            }
            if (current.length() > 0) current.append(' ');
            current.append(sentence);
        }
        if (current.length() > 0) {
            out.add(current.toString().trim());
        }
        return out;
    }

    @PluginMethod
    public void playAsset(PluginCall call) {
        String assetPath = call.getString("assetPath", "");
        float rate = call.getFloat("rate", 1.0f);
        if (assetPath == null || assetPath.isEmpty()) {
            call.reject("Ses dosyasi yolu bos.");
            return;
        }

        stopInternal();

        Context ctx = getContext();
        if (ctx == null) {
            call.reject("Context hazir degil.");
            return;
        }

        try {
            MediaPlayer mp = new MediaPlayer();
            mp.setAudioAttributes(
                new AudioAttributes.Builder()
                    .setUsage(AudioAttributes.USAGE_MEDIA)
                    .setContentType(AudioAttributes.CONTENT_TYPE_SPEECH)
                    .build()
            );

            try (AssetFileDescriptor afd = ctx.getAssets().openFd(assetPath)) {
                mp.setDataSource(afd.getFileDescriptor(), afd.getStartOffset(), afd.getLength());
            } catch (Exception compressedFallback) {
                File tmp = new File(ctx.getCacheDir(), "refik_audio_" + Math.abs(assetPath.hashCode()) + ".mp3");
                try (InputStream is = ctx.getAssets().open(assetPath); FileOutputStream fos = new FileOutputStream(tmp)) {
                    byte[] buf = new byte[8192];
                    int read;
                    while ((read = is.read(buf)) != -1) {
                        fos.write(buf, 0, read);
                    }
                }
                mp.setDataSource(tmp.getAbsolutePath());
            }

            mp.prepare();
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && rate >= 0.5f && rate <= 2.0f) {
                try {
                    PlaybackParams params = mp.getPlaybackParams();
                    params.setSpeed(rate);
                    mp.setPlaybackParams(params);
                } catch (Exception ignored) {}
            }

            mediaPlayer = mp;
            activeAssetCall = call;

            mp.setOnCompletionListener(
                player -> {
                    releaseMediaPlayer();
                    resolveActiveAsset();
                }
            );
            mp.setOnErrorListener(
                (player, what, extra) -> {
                    releaseMediaPlayer();
                    rejectActiveAsset("Ses dosyasi oynatilamadi (" + what + ").");
                    return true;
                }
            );
            mp.start();
        } catch (Exception ex) {
            releaseMediaPlayer();
            call.reject("Ses dosyasi acilamadi: " + ex.getLocalizedMessage());
        }
    }

    @PluginMethod
    public void stop(PluginCall call) {
        stopInternal();
        call.resolve();
    }

    @PluginMethod
    public void openTtsSettings(PluginCall call) {
        try {
            Context ctx = getContext();
            if (ctx == null) {
                call.reject("Context hazir degil.");
                return;
            }
            Intent intent = new Intent("com.android.settings.TTS_SETTINGS");
            intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(intent);
            call.resolve();
        } catch (Exception ex) {
            try {
                Intent fallback = new Intent(TextToSpeech.Engine.ACTION_INSTALL_TTS_DATA);
                fallback.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                getContext().startActivity(fallback);
                call.resolve();
            } catch (Exception ex2) {
                call.reject(ex2.getLocalizedMessage());
            }
        }
    }

    private void stopInternal() {
        finalUtteranceId = null;
        if (tts != null) {
            try {
                tts.stop();
            } catch (Exception ignored) {}
        }
        resolveActiveSpeak();
        if (pendingSpeakCall != null) {
            PluginCall p = pendingSpeakCall;
            pendingSpeakCall = null;
            p.resolve();
        }
        releaseMediaPlayer();
        resolveActiveAsset();
    }

    private void releaseMediaPlayer() {
        if (mediaPlayer != null) {
            try {
                if (mediaPlayer.isPlaying()) {
                    mediaPlayer.stop();
                }
            } catch (Exception ignored) {}
            try {
                mediaPlayer.release();
            } catch (Exception ignored) {}
            mediaPlayer = null;
        }
    }

    private void resolveActiveSpeak() {
        PluginCall c = activeSpeakCall;
        activeSpeakCall = null;
        if (c != null) {
            JSObject out = new JSObject();
            out.put("done", true);
            c.resolve(out);
        }
    }

    private void rejectActiveSpeak(String message) {
        PluginCall c = activeSpeakCall;
        activeSpeakCall = null;
        if (c != null) {
            c.reject(message);
        }
    }

    private void resolveActiveAsset() {
        PluginCall c = activeAssetCall;
        activeAssetCall = null;
        if (c != null) {
            JSObject out = new JSObject();
            out.put("done", true);
            c.resolve(out);
        }
    }

    private void rejectActiveAsset(String message) {
        PluginCall c = activeAssetCall;
        activeAssetCall = null;
        if (c != null) {
            c.reject(message);
        }
    }

    private void rejectPending(String message) {
        PluginCall p = pendingSpeakCall;
        pendingSpeakCall = null;
        if (p != null) {
            p.reject(message);
        }
    }

    @Override
    protected void handleOnDestroy() {
        stopInternal();
        if (tts != null) {
            try {
                tts.shutdown();
            } catch (Exception ignored) {}
            tts = null;
        }
        super.handleOnDestroy();
    }
}
