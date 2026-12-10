import { useFocusEffect } from "expo-router";
import { useCallback, useRef } from "react";
import { BackHandler, Platform, ToastAndroid } from "react-native";

const ms = 2000;

export function useDoubleBackExit(message = "Ketuk sekali lagi untuk keluar") {
    const last = useRef(0);

    useFocusEffect(
        useCallback(() => {
            if (Platform.OS !== "android") return;

            const sub = BackHandler.addEventListener("hardwareBackPress", () => {
                const now = Date.now();
                if (now - last.current < ms) {
                    BackHandler.exitApp();
                    return true;
                }
                last.current = now;
                ToastAndroid.show(message, ToastAndroid.SHORT);
                return true;
            });
            return () => sub.remove();
        }, [message]),
    );
}
