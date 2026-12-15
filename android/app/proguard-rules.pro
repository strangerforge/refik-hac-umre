# Capacitor core and plugins (loaded via reflection)
-keep class com.getcapacitor.** { *; }
-keep class com.capacitorjs.** { *; }
-keep class com.getcapacitor.community.** { *; }
-keep class com.refik.hacumre.** { *; }

-keep @com.getcapacitor.annotation.CapacitorPlugin class * { *; }
-keepclassmembers class * {
    @com.getcapacitor.PluginMethod <methods>;
    @com.getcapacitor.annotation.PermissionCallback <methods>;
    @com.getcapacitor.annotation.ActivityCallback <methods>;
}

# WebView JavaScript bridge
-keepattributes *Annotation*,Signature,InnerClasses,EnclosingMethod
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}

# AndroidX FileProvider & Startup
-keep class androidx.core.content.FileProvider { *; }
-keep class * extends androidx.startup.Initializer { *; }

# Keep Google Play Services location callbacks used by Capacitor Geolocation
-keep class com.google.android.gms.location.** { *; }
-dontwarn com.google.android.gms.**
-dontwarn org.apache.cordova.**
