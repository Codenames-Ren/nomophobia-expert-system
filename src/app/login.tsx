import { Link } from "expo-router";
import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, Text, TextInput } from "react-native";

import PrimaryButton from "@/components/PrimaryButton";
import Screen from "@/components/Screen";
import { supabase } from "@/lib/supabase";
import { authStyles as s } from "@/styles";
import { colors } from "@/theme";

export default function Login() {
    const [email, setEmail] = useState("");
    const [sandi, setSandi] = useState("");
    const [proses, setProses] = useState(false);
    const [error, setError] = useState<string | null>(null);

    async function masuk() {
        setProses(true);
        setError(null);
        const { error } = await supabase.auth.signInWithPassword({
            email: email.trim().toLowerCase(),
            password: sandi,
        });
        if (error) {
            setError(error.code === "invalid_credentials" ? "Email atau password salah." : "Gagal masuk. Coba lagi.");
            setProses(false);
            return;
        }
        // pindah halaman diurus route guard
        Alert.alert("Berhasil", "Login berhasil.");
    }

    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
            <Screen withNav={false}>
                <Text style={s.judul}>Masuk</Text>
                <Text style={s.sub}>Nomophobia Self Assessment</Text>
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
                    onPress={masuk}
                />
                <Link href="/register" style={s.link}>
                    Belum punya akun? Daftar
                </Link>
            </Screen>
        </KeyboardAvoidingView>
    );
}
