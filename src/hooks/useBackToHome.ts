import { useFocusEffect, useRouter } from "expo-router";
import { useCallback } from "react";
import { BackHandler } from "react-native";

export function useBackToHome() {
    const router = useRouter();

    useFocusEffect(
        useCallback(() => {
            const sub = BackHandler.addEventListener("hardwareBackPress", () => {
                router.navigate("/");
                return true;
            });
            return () => sub.remove();
        }, [router]),
    );
}
