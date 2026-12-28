import { Stack, usePathname } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Text, View } from "react-native";

import CatLoader from "@/components/CatLoader";
import DetailNavigation from "@/components/DetailNavigation";
import PrimaryButton from "@/components/PrimaryButton";
import SplashLoader from "@/components/SplashLoader";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { authStyles as s } from "@/styles";
import { colors } from "@/theme";

// Layar yang menampilkan navigasi bawah melayang.
const RUTE_DENGAN_NAV = ["/", "/riwayat", "/info", "/profile"];

function Navigasi() {
    const pathname = usePathname();
    const { pengguna, memuat, transisi, error, keluar } = useAuth();
    const responden = pengguna?.role === "responden";
    const admin = pengguna?.role === "admin";

    if (memuat || transisi) return <CatLoader message="Memuat akun…" />;

    if (error) {
        return (
            <View style={s.gagal}>
                <Text style={s.error}>{error}</Text>
                <PrimaryButton label="Keluar" onPress={keluar} />
            </View>
        );
    }

    return (
        <>
            <Stack
                screenOptions={{
                    headerShown: false,
                    animation: "fade",
                    contentStyle: { backgroundColor: colors.background },
                }}
            >
                <Stack.Protected guard={!pengguna}>
                    <Stack.Screen name="login" />
                    <Stack.Screen name="register" />
                </Stack.Protected>
                <Stack.Protected guard={responden}>
                    <Stack.Screen name="index" />
                    <Stack.Screen name="kuesioner" />
                    <Stack.Screen name="riwayat" />
                    <Stack.Screen name="info" />
                    <Stack.Screen name="hasil" />
                    <Stack.Screen name="profile" />
                </Stack.Protected>
                <Stack.Protected guard={admin}>
                    <Stack.Screen name="admin" />
                </Stack.Protected>
            </Stack>
            {responden && RUTE_DENGAN_NAV.includes(pathname) && <DetailNavigation />}
        </>
    );
}

export default function RootLayout() {
    const [splash, setSplash] = useState(true);

    return (
        <AuthProvider>
            <View style={{ flex: 1, backgroundColor: colors.background }}>
                <StatusBar style="dark" />
                <Navigasi />
                {splash && <SplashLoader onFinish={() => setSplash(false)} />}
            </View>
        </AuthProvider>
    );
}
