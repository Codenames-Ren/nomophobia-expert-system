import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, Text, TextInput, View } from "react-native";

import AuthHero from "@/components/AuthHero";
import PrimaryButton from "@/components/PrimaryButton";
import Screen from "@/components/Screen";
import SuksesModal from "@/components/SuksesModal";
import { useAuth } from "@/context/AuthContext";
import { authStyles as s } from "@/styles";
import { colors } from "@/theme";

// pakai waktu lokal, toISOString() bisa menggeser tanggal
function keTanggalDb(d: Date): string {
    const bln = String(d.getMonth() + 1).padStart(2, "0");
    const tgl = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${bln}-${tgl}`;
}

export default function Register() {
    const router = useRouter();
    const { daftar: buatAkun } = useAuth();
    const [berhasil, setBerhasil] = useState(false);
    const [nama, setNama] = useState("");
    const [email, setEmail] = useState("");
    const [sandi, setSandi] = useState("");
    const [lahir, setLahir] = useState<Date | null>(null);
    const [bukaTanggal, setBukaTanggal] = useState(false);
    const [proses, setProses] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const lengkap = nama.trim() && email.trim() && sandi.length >= 6 && lahir;

    // tampilkan notifikasi sebentar, lalu ke Login
    useEffect(() => {
        if (!berhasil) return;
        const t = setTimeout(() => router.dismissTo("/login"), 2000);
        return () => clearTimeout(t);
    }, [berhasil, router]);

    async function daftar() {
        if (!lahir) return;
        setProses(true);
        setError(null);
        try {
            const gagal = await buatAkun(email.trim().toLowerCase(), sandi, {
                nama_lengkap: nama.trim(),
                tanggal_lahir: keTanggalDb(lahir),
            });
            if (gagal) {
                setError(gagal.code === "user_already_exists" ? "Email sudah terdaftar." : gagal.message);
                setProses(false);
                return;
            }
            setBerhasil(true);
        } catch {
            setError("Gagal mendaftar. Coba lagi.");
            setProses(false);
        }
    }

    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
            <Screen withNav={false} contentStyle={s.layar}>
                <AuthHero
                    sumber={require("@/assets/images/info.png")}
                    judul="Daftar"
                    subjudul="Buat akun baru"
                    tinggi={400}
                    onKembali={() => router.dismissTo("/login")}
                />
                <View style={s.kartuForm}>
                    <TextInput
                        style={s.input}
                        value={nama}
                        onChangeText={setNama}
                        placeholder="Nama lengkap"
                        placeholderTextColor={colors.caption}
                        autoCapitalize="words"
                        maxLength={100}
                    />
                    <TextInput
                        style={s.input}
                        value={email}
                        onChangeText={setEmail}
                        placeholder="Email"
                        placeholderTextColor={colors.caption}
                        keyboardType="email-address"
                        autoCapitalize="none"
                        autoCorrect={false}
                        maxLength={150}
                    />
                    <TextInput
                        style={s.input}
                        value={sandi}
                        onChangeText={setSandi}
                        placeholder="Password (minimal 6 karakter)"
                        placeholderTextColor={colors.caption}
                        secureTextEntry
                        autoCapitalize="none"
                    />
                    <Pressable style={s.input} onPress={() => setBukaTanggal(true)}>
                        <Text style={lahir ? s.isian : s.placeholder}>
                            {lahir ? lahir.toLocaleDateString("id-ID") : "Tanggal lahir"}
                        </Text>
                    </Pressable>
                    {bukaTanggal && (
                        <DateTimePicker
                            value={lahir ?? new Date(2005, 0, 1)}
                            mode="date"
                            display={Platform.OS === "ios" ? "spinner" : "default"}
                            maximumDate={new Date()}
                            onValueChange={(_e, d) => {
                                if (Platform.OS !== "ios") setBukaTanggal(false);
                                setLahir(d);
                            }}
                            onDismiss={() => setBukaTanggal(false)}
                        />
                    )}
                    {bukaTanggal && Platform.OS === "ios" && (
                        <PrimaryButton
                            variant="outline"
                            label="Pilih tanggal ini"
                            onPress={() => {
                                setLahir(v => v ?? new Date(2005, 0, 1));
                                setBukaTanggal(false);
                            }}
                        />
                    )}
                    {error && <Text style={s.error}>{error}</Text>}
                    <PrimaryButton
                        label={proses ? "Memproses…" : "Daftar"}
                        disabled={proses || !lengkap}
                        onPress={daftar}
                    />
                    <SuksesModal tampil={berhasil} judul="Registrasi berhasil!" pesan="Silakan login" />
                </View>
            </Screen>
        </KeyboardAvoidingView>
    );
}
