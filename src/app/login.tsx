import { Link } from "expo-router";
import { useState } from "react";
import { KeyboardAvoidingView, Platform, Text, TextInput, View } from "react-native";

import AuthHero from "@/components/AuthHero";
import PrimaryButton from "@/components/PrimaryButton";
import Screen from "@/components/Screen";
import { useAuth } from "@/context/AuthContext";
import { authStyles as s } from "@/styles";
import { colors } from "@/theme";

export default function Login() {
    const { masuk } = useAuth();
    const [email, setEmail] = useState("");
    const [sandi, setSandi] = useState("");
    const [proses, setProses] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function kirim() {
        setProses(true);
        setError(null);
        const gagal = await masuk(email.trim().toLowerCase(), sandi);
        if (gagal) {
            setError(gagal.code === "invalid_credentials" ? "Email atau password salah." : "Gagal masuk. Coba lagi.");
            setProses(false);
        }
    }

    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
            <Screen withNav={false} contentStyle={s.layar}>
                <AuthHero
                    sumber={require("@/assets/images/girl2.png")}
                    judul="Nomophobia"
                    subjudul="Self Assessment"
                    tinggi={400}
                />
                <View style={s.kartuForm}>
                    <Text style={s.judul}>Masuk</Text>
                    <TextInput
                        style={s.input}
                        value={email}
                        onChangeText={setEmail}
                        placeholder="Email"
                        placeholderTextColor={colors.caption}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                    />
                    <TextInput
                        style={s.input}
                        value={sandi}
                        onChangeText={setSandi}
                        placeholder="Password"
                        placeholderTextColor={colors.caption}
                        secureTextEntry
                        autoCapitalize="none"
                    />
                    {error && <Text style={s.error}>{error}</Text>}
                    <PrimaryButton
                        label={proses ? "Memproses…" : "Masuk"}
                        disabled={proses || !email.trim() || !sandi}
                        onPress={kirim}
                    />
                    <Link href="/register" style={s.link}>
                        Belum punya akun? Daftar
                    </Link>
                </View>
            </Screen>
        </KeyboardAvoidingView>
    );
}
