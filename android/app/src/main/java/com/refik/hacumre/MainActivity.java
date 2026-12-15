package com.refik.hacumre;

import android.os.Bundle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(RefikSpeechPlugin.class);
        registerPlugin(RefikOtaPlugin.class);
        super.onCreate(savedInstanceState);
    }
}
