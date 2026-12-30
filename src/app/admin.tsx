import { Feather } from "@expo/vector-icons";
import { useCallback, useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, Text, TextInput, View } from "react-native";

import CatLoader from "@/components/CatLoader";
import PrimaryButton from "@/components/PrimaryButton";
import Screen from "@/components/Screen";
import { BOBOT_DEFAULT } from "@/constants/bobotDefault";
import { useAuth } from "@/context/AuthContext";
import { fetchBobot, ubahBobot } from "@/lib/api";
import type { BobotPakar } from "@/lib/types";
import { adminStyles as a, authStyles as s } from "@/styles";
import { colors } from "@/theme";

type Isian = Record<number, string>;

function keTeks(n: number): string {
    return Number(n).toFixed(2).replace(".", ",");
}

function keIsian(data: BobotPakar[]): Isian {
    return Object.fromEntries(data.map(b => [b.id_item, keTeks(b.cf_pakar)]));
}

function keAngka(teks: string): number {
    return Number(teks.trim().replace(",", "."));
}

function periksa(teks: string): string | null {
    const t = teks.trim().replace(",", ".");
    if (t === "") return "Bobot tidak boleh kosong.";
    if (!/^-?(\d+(\.\d*)?|\.\d+)$/.test(t)) return "Bobot harus berupa angka.";
    const n = Number(t);
    if (n < 0 || n > 1) return "Bobot harus di antara 0 dan 1.";
    if (!/^-?\d*(\.\d{0,2}0*)?$/.test(t)) return "Maksimal 2 angka di belakang koma.";
    return null;
}

export default function Admin() {
    const { pengguna, keluar } = useAuth();
    const inisial = pengguna?.nama_lengkap.trim().charAt(0).toUpperCase() || "A";

    const [bobot, setBobot] = useState<BobotPakar[] | null>(null);
    const [isian, setIsian] = useState<Isian>({});
    const [salah, setSalah] = useState<Record<number, string>>({});
    const [errMuat, setErrMuat] = useState<string | null>(null);
    const [errSimpan, setErrSimpan] = useState<string | null>(null);
    const [menyimpan, setMenyimpan] = useState(false);
    const [tersimpan, setTersimpan] = useState(false);

    const muat = useCallback(() => {
        setErrMuat(null);
        fetchBobot()
            .then(d => {
                setBobot(d);
                setIsian(keIsian(d));
            })
            .catch(e => setErrMuat(e?.message ?? "Gagal memuat bobot"));
    }, []);

    useEffect(muat, [muat]);

    useEffect(() => {
        if (!tersimpan) return;
        const t = setTimeout(() => setTersimpan(false), 2000);
        return () => clearTimeout(t);
    }, [tersimpan]);

    // dipakai Reset dan Cancel: hanya mengubah formulir
    function isiFormulir(baru: Isian) {
        setIsian(baru);
        setSalah({});
        setErrSimpan(null);
        setTersimpan(false);
    }

    function reset() {
        if (!bobot) return;
        isiFormulir(Object.fromEntries(bobot.map(b => [b.id_item, keTeks(BOBOT_DEFAULT[b.id_item])])));
    }

    async function simpan() {
        if (!bobot || menyimpan || tersimpan) return;
        setErrSimpan(null);

        const temuan: Record<number, string> = {};
        for (const b of bobot) {
            const pesan = periksa(isian[b.id_item]);
            if (pesan) temuan[b.id_item] = pesan;
        }
        setSalah(temuan);
        if (Object.keys(temuan).length > 0) {
            setErrSimpan("Belum disimpan. Perbaiki bobot pakar yang ditandai.");
            return;
        }

        setMenyimpan(true);
        const berubah = bobot.filter(b => keAngka(isian[b.id_item]) !== Number(b.cf_pakar));
        const hasil = await Promise.allSettled(berubah.map(b => ubahBobot(b.id_bobot_cf, keAngka(isian[b.id_item]))));

        // yang berhasil masuk database jadi patokan Cancel yang baru
        const masuk = new Set(berubah.filter((_, i) => hasil[i].status === "fulfilled").map(b => b.id_item));
        setBobot(bobot.map(b => (masuk.has(b.id_item) ? { ...b, cf_pakar: keAngka(isian[b.id_item]) } : b)));
        setMenyimpan(false);

        const gagal = berubah.length - masuk.size;
        if (gagal > 0) {
            setErrSimpan(`${gagal} bobot pakar gagal disimpan. Tekan Save untuk mencoba lagi.`);
            return;
        }
        setTersimpan(true);
    }

    if (!bobot && !errMuat) return <CatLoader message="Memuat bobot…" />;

    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
            <Screen withNav={false}>
                <View style={s.headerAdmin}>
                    <View style={s.avatar}>
                        <Text style={s.inisial}>{inisial}</Text>
                    </View>
                    <Text style={s.sapaan}>Selamat datang Admin</Text>
                    <Pressable onPress={keluar} hitSlop={12} accessibilityLabel="Logout">
                        <Feather name="log-out" size={24} color={colors.primary} />
                    </Pressable>
                </View>

                <Text style={a.judul}>Kelola Bobot Pakar</Text>

                {!bobot ? (
                    <>
                        <Text style={a.pesan}>Bobot belum bisa dimuat: {errMuat}</Text>
                        <PrimaryButton label="Coba Lagi" onPress={muat} />
                    </>
                ) : (
                    <>
                        {bobot.map(b => (
                            <View key={b.id_item} style={a.item}>
                                <View style={a.baris}>
                                    <Text style={a.teks}>
                                        {b.id_item}. {b.item.teks_indonesia}
                                    </Text>
                                    <TextInput
                                        style={[a.input, !!salah[b.id_item] && a.inputSalah]}
                                        value={isian[b.id_item]}
                                        onChangeText={t => {
                                            setIsian(v => ({ ...v, [b.id_item]: t }));
                                            setTersimpan(false);
                                        }}
                                        editable={!menyimpan}
                                        keyboardType="decimal-pad"
                                        selectTextOnFocus
                                        accessibilityLabel={`Bobot item ${b.id_item}`}
                                    />
                                </View>
                                {salah[b.id_item] && <Text style={a.error}>{salah[b.id_item]}</Text>}
                            </View>
                        ))}

                        {errSimpan && <Text style={a.pesan}>{errSimpan}</Text>}

                        <View style={a.aksi}>
                            <PrimaryButton
                                style={a.tombol}
                                variant="outline"
                                label="Reset"
                                disabled={menyimpan}
                                onPress={reset}
                            />
                            <PrimaryButton
                                style={a.tombol}
                                variant="outline"
                                label="Cancel"
                                disabled={menyimpan}
                                onPress={() => isiFormulir(keIsian(bobot))}
                            />
                        </View>
                        <PrimaryButton
                            variant={tersimpan ? "success" : "primary"}
                            label={tersimpan ? "Tersimpan" : menyimpan ? "Menyimpan…" : "Save"}
                            disabled={menyimpan}
                            onPress={simpan}
                        />
                    </>
                )}
            </Screen>
        </KeyboardAvoidingView>
    );
}
