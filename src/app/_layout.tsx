import { Stack, usePathname } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { View } from "react-native";

import DetailNavigation from "@/components/DetailNavigation";
import SplashLoader from "@/components/SplashLoader";
import { colors } from "@/theme";

// Layar yang menampilkan navigasi bawah melayang.
const RUTE_DENGAN_NAV = ["/", "/kuesioner", "/riwayat", "/info", "/hasil"];

export default function RootLayout() {
    const pathname = usePathname();
    const [splash, setSplash] = useState(true);
    const tampilNav = RUTE_DENGAN_NAV.includes(pathname);

    return (
        <View style={{ flex: 1, backgroundColor: colors.background }}>
            <StatusBar style="dark" />
            <Stack
                screenOptions={{
                    headerShown: false,
                    animation: "fade",
                    contentStyle: { backgroundColor: colors.background },
                }}
            />
            {tampilNav && <DetailNavigation />}
            {splash && <SplashLoader onFinish={() => setSplash(false)} />}
        </View>
    );
}
