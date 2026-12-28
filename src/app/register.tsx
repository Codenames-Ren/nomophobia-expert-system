import DateTimePicker from "@react-native-community/datetimepicker";
import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, Pressable, Text, TextInput } from "react-native";

import PrimaryButton from "@/components/PrimaryButton";
import Screen from "@/components/Screen";
import ScreenHeader from "@/components/ScreenHeader";
import { supabase } from "@/lib/supabase";
import { authStyles as s } from "@/styles";
import { colors } from "@/theme";

// pakai waktu lokal
function keTanggalDb(d: Date): string {
    const bln = String(d.getMonth() + 1).padStart(2, "0");
    const tgl = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${bln}-${tgl}`;
}

export default function Register() {
    const [nama, setNama] = useState("");
    const [email, setEmail] = useState("");
    const [sandi, setSandi] = useState("");
    const [lahir, setLahir] = useState<Date | null>(null);
    const [bukaTanggal, setBukaTanggal] = useState(false);
    const [proses, setProses] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const lengkap = nama.trim() && email.trim() && sandi.length >= 6 && lahir;

    async function daftar() {
        if (!lahir) return;
        setProses(true);
        setError(null);
        const { error } = await supabase.auth.signUp({
            email: email.trim().toLowerCase(),
            password: sandi,
            options: { data: { nama_lengkap: nama.trim(), tanggal_lahir: keTanggalDb(lahir) } },
        });
        if (error) {
            setError(error.code === "user_already_exists" ? "Email sudah terdaftar." : error.message);
            setProses(false);
            return;
        }
        Alert.alert("Berhasil", "Akun berhasil dibuat.");
    }

    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
            <Screen withNav={false}>
                <ScreenHeader title="Daftar" />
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
            </Screen>
        </KeyboardAvoidingView>
    );
}
