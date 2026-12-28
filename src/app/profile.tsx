import DateTimePicker from "@react-native-community/datetimepicker";
import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, Text, TextInput } from "react-native";

import PrimaryButton from "@/components/PrimaryButton";
import Screen from "@/components/Screen";
import ScreenHeader from "@/components/ScreenHeader";
import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase";
import type { Pengguna } from "@/lib/types";
import { authStyles as s } from "@/styles";
import { colors } from "@/theme";

// pakai waktu lokal supaya tanggal tidak bergeser
function keTanggalDb(d: Date): string {
    const bln = String(d.getMonth() + 1).padStart(2, "0");
    const tgl = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${bln}-${tgl}`;
}

function dariTanggalDb(t: string | null): Date | null {
    if (!t) return null;
    const [thn, bln, tgl] = t.split("-").map(Number);
    return new Date(thn, bln - 1, tgl);
}

function useTersimpan() {
    const [tersimpan, setTersimpan] = useState(false);

    useEffect(() => {
        if (!tersimpan) return;
        const t = setTimeout(() => setTersimpan(false), 2000);
        return () => clearTimeout(t);
    }, [tersimpan]);

    return [tersimpan, setTersimpan] as const;
}

export default function Profile() {
    const { pengguna, keluar, perbaruiPengguna } = useAuth();

    const [nama, setNama] = useState(pengguna?.nama_lengkap ?? "");
    const [lahir, setLahir] = useState(() => dariTanggalDb(pengguna?.tanggal_lahir ?? null));
    const [bukaTanggal, setBukaTanggal] = useState(false);
    const [prosesProfil, setProsesProfil] = useState(false);
    const [errorProfil, setErrorProfil] = useState<string | null>(null);
    const [profilTersimpan, setProfilTersimpan] = useTersimpan();

    const [sandi, setSandi] = useState("");
    const [konfirmasi, setKonfirmasi] = useState("");
    const [prosesSandi, setProsesSandi] = useState(false);
    const [errorSandi, setErrorSandi] = useState<string | null>(null);
    const [sandiTersimpan, setSandiTersimpan] = useTersimpan();

    const terlaluPendek = sandi.length > 0 && sandi.length < 6;
    const tidakCocok = konfirmasi.length > 0 && konfirmasi !== sandi;
    const sandiValid = sandi.length >= 6 && konfirmasi === sandi;

    async function simpanProfil() {
        if (!pengguna || prosesProfil || profilTersimpan) return;
        setProsesProfil(true);
        setErrorProfil(null);
        const { data, error } = await supabase
            .from("pengguna")
            .update({ nama_lengkap: nama.trim(), tanggal_lahir: lahir ? keTanggalDb(lahir) : null })
            .eq("id", pengguna.id)
            .select()
            .single();
        setProsesProfil(false);
        if (error) {
            setErrorProfil("Profil gagal disimpan. Coba lagi.");
            return;
        }
        perbaruiPengguna(data as Pengguna);
        setNama((data as Pengguna).nama_lengkap);
        setProfilTersimpan(true);
    }

    async function simpanSandi() {
        if (!sandiValid || prosesSandi) return;
        setProsesSandi(true);
        setErrorSandi(null);
        const { error } = await supabase.auth.updateUser({ password: sandi });
        setProsesSandi(false);
        if (error) {
            setErrorSandi(
                error.code === "same_password" ? "Password baru tidak boleh sama dengan yang lama." : error.message,
            );
            return;
        }
        setSandi("");
        setKonfirmasi("");
        setSandiTersimpan(true);
    }

    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
            <Screen>
                <ScreenHeader title="Profile" />

                <Text style={s.label}>Nama lengkap</Text>
                <TextInput style={s.input} value={nama} onChangeText={setNama} autoCapitalize="words" maxLength={100} />

                <Text style={s.label}>Email</Text>
                <TextInput style={[s.input, s.terkunci]} value={pengguna?.email ?? ""} editable={false} />

                <Text style={s.label}>Tanggal lahir</Text>
                <Pressable style={s.input} onPress={() => setBukaTanggal(true)}>
                    <Text style={lahir ? s.isian : s.placeholder}>
                        {lahir ? lahir.toLocaleDateString("id-ID") : "Pilih tanggal"}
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
                {errorProfil && <Text style={s.error}>{errorProfil}</Text>}
                <PrimaryButton
                    variant={profilTersimpan ? "success" : "primary"}
                    label={profilTersimpan ? "Tersimpan" : prosesProfil ? "Menyimpan…" : "Simpan"}
                    disabled={prosesProfil || (!profilTersimpan && !nama.trim())}
                    onPress={simpanProfil}
                />

                <Text style={s.bagian}>Ganti Password</Text>
                <TextInput
                    style={s.input}
                    value={sandi}
                    onChangeText={setSandi}
                    placeholder="Password baru"
                    placeholderTextColor={colors.caption}
                    secureTextEntry
                    autoCapitalize="none"
                />
                {terlaluPendek && <Text style={s.error}>Password minimal 6 karakter.</Text>}
                <TextInput
                    style={s.input}
                    value={konfirmasi}
                    onChangeText={setKonfirmasi}
                    placeholder="Konfirmasi password baru"
                    placeholderTextColor={colors.caption}
                    secureTextEntry
                    autoCapitalize="none"
                />
                {tidakCocok && <Text style={s.error}>Konfirmasi password tidak cocok.</Text>}
                {errorSandi && <Text style={s.error}>{errorSandi}</Text>}
                <PrimaryButton
                    variant={sandiTersimpan ? "success" : "primary"}
                    label={sandiTersimpan ? "Tersimpan" : prosesSandi ? "Menyimpan…" : "Ganti Password"}
                    disabled={prosesSandi || (!sandiTersimpan && !sandiValid)}
                    onPress={simpanSandi}
                />

                <PrimaryButton
                    variant="outline"
                    label="Logout"
                    icon="log-out"
                    onPress={keluar}
                    style={{ marginTop: 32 }}
                />
            </Screen>
        </KeyboardAvoidingView>
    );
}
