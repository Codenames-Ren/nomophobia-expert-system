import AdminHero from "@/components/AdminHero";
import CatLoader from "@/components/CatLoader";
import Pagination from "@/components/Pagination";
import PrimaryButton from "@/components/PrimaryButton";
import Screen from "@/components/Screen";
import { BOBOT_DEFAULT } from "@/constants/bobotDefault";
import { useAuth } from "@/context/AuthContext";
import { fetchBobot, ubahBobot } from "@/lib/api";
import type { BobotPakar } from "@/lib/types";
import { adminStyles as a, authStyles as s, warnaDimensi } from "@/styles";
import { spacing } from "@/theme";
import { useCallback, useEffect, useRef, useState, type ComponentRef } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const PER_HALAMAN = 10;

type Aksi = { jenis: "reset" | "batal" | "simpan" } | null;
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
    if (t === "") return "Bobot pakar tidak boleh kosong.";
    if (!/^-?(\d+(\.\d*)?|\.\d+)$/.test(t)) return "Bobot pakar harus berupa angka.";
    const n = Number(t);
    if (n < 0 || n > 1) return "Bobot harus di antara 0 dan 1.";
    // kolom database decimal(4,2)
    if (!/^-?\d*(\.\d{0,2}0*)?$/.test(t)) return "Maksimal 2 angka di belakang koma.";
    return null;
}

export default function Admin() {
    const { pengguna, keluar } = useAuth();
    const insets = useSafeAreaInsets();
    const inisial = pengguna?.nama_lengkap.trim().charAt(0).toUpperCase() || "A";

    const [bobot, setBobot] = useState<BobotPakar[] | null>(null);
    const [isian, setIsian] = useState<Isian>({});
    const [salah, setSalah] = useState<Record<number, string>>({});
    const [errMuat, setErrMuat] = useState<string | null>(null);
    const [errSimpan, setErrSimpan] = useState<string | null>(null);
    const [menyimpan, setMenyimpan] = useState(false);
    const [aksi, setAksi] = useState<Aksi>(null);
    const [halaman, setHalaman] = useState(1);
    const [sasaran, setSasaran] = useState<{ id: number } | null>(null);
    const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
    const posisiDaftar = useRef(0);
    const posisiItem = useRef<Record<number, number>>({});

    const muat = useCallback(() => {
        setErrMuat(null);
        fetchBobot()
            .then(d => {
                setBobot(d);
                setIsian(keIsian(d));
            })
            .catch(e => setErrMuat(e?.message ?? "Gagal memuat bobot pakar"));
    }, []);

    useEffect(muat, [muat]);

    useEffect(() => {
        if (!aksi) return;
        const t = setTimeout(() => setAksi(null), 2000);
        return () => clearTimeout(t);
    }, [aksi]);

    useEffect(() => {
        if (!sasaran) return;
        const t = setTimeout(() => {
            const y = posisiDaftar.current + (posisiItem.current[sasaran.id] ?? 0);
            scroll.current?.scrollTo({ y: Math.max(0, y - 60), animated: true });
        }, 100);
        return () => clearTimeout(t);
    }, [sasaran]);

    function pindah(ke: number, id = 0) {
        setHalaman(ke);
        setSasaran({ id });
    }

    function isiFormulir(baru: Isian, jenis: "reset" | "batal") {
        setIsian(baru);
        setSalah({});
        setErrSimpan(null);
        setAksi({ jenis });
    }

    function reset() {
        if (!bobot) return;
        isiFormulir(Object.fromEntries(bobot.map(b => [b.id_item, keTeks(BOBOT_DEFAULT[b.id_item])])), "reset");
    }

    const adaPerubahan = !!bobot?.some(b => {
        const teks = (isian[b.id_item] ?? "").trim();
        return teks === "" || keAngka(teks) !== Number(b.cf_pakar);
    });

    async function simpan() {
        if (!bobot || menyimpan || !adaPerubahan) return;
        setErrSimpan(null);

        const temuan: Record<number, string> = {};
        for (const b of bobot) {
            const pesan = periksa(isian[b.id_item]);
            if (pesan) temuan[b.id_item] = pesan;
        }
        setSalah(temuan);
        if (Object.keys(temuan).length > 0) {
            setErrSimpan("Belum disimpan. Perbaiki bobot pakar yang ditandai.");
            const indeks = bobot.map((b, i) => (temuan[b.id_item] ? i : -1)).filter(i => i >= 0);
            const tujuan = indeks.find(i => Math.floor(i / PER_HALAMAN) + 1 === halaman) ?? indeks[0];
            pindah(Math.floor(tujuan / PER_HALAMAN) + 1, bobot[tujuan].id_item);
            return;
        }

        setMenyimpan(true);
        const berubah = bobot.filter(b => keAngka(isian[b.id_item]) !== Number(b.cf_pakar));
        const hasil = await Promise.allSettled(berubah.map(b => ubahBobot(b.id_bobot_cf, keAngka(isian[b.id_item]))));

        const masuk = new Set(berubah.filter((_, i) => hasil[i].status === "fulfilled").map(b => b.id_item));
        setBobot(bobot.map(b => (masuk.has(b.id_item) ? { ...b, cf_pakar: keAngka(isian[b.id_item]) } : b)));
        setMenyimpan(false);

        const gagal = berubah.length - masuk.size;
        if (gagal > 0) {
            setErrSimpan(`${gagal} bobot pakar gagal disimpan. Tekan Save untuk mencoba lagi.`);
            return;
        }
        setAksi({ jenis: "simpan" });
    }

    if (!bobot && !errMuat) return <CatLoader message="Memuat bobot pakar…" />;

    const totalHalaman = Math.max(1, Math.ceil((bobot?.length ?? 0) / PER_HALAMAN));
    const tampil = bobot?.slice((halaman - 1) * PER_HALAMAN, halaman * PER_HALAMAN) ?? [];
    const direset = aksi?.jenis === "reset";
    const dibatalkan = aksi?.jenis === "batal";
    const disimpan = aksi?.jenis === "simpan";

    return (
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
            <Screen withNav={false} contentStyle={s.layar} scrollRef={scroll}>
                <AdminHero inisial={inisial} onKeluar={keluar} />

                <Text style={[a.judul, a.judulTengah]}>Kelola Bobot Pakar</Text>

                {!bobot ? (
                    <View style={a.isi}>
                        <Text style={a.pesan}>Bobot pakar belum bisa dimuat: {errMuat}</Text>
                        <PrimaryButton label="Coba Lagi" onPress={muat} />
                    </View>
                ) : (
                    <>
                        <View
                            style={a.isi}
                            onLayout={e => {
                                posisiDaftar.current = e.nativeEvent.layout.y;
                            }}
                        >
                            {tampil.map(b => {
                                const warna = warnaDimensi[b.item.id_dimensi];
                                const nilai = keAngka(isian[b.id_item] ?? "");
                                // panjang bar mengikuti isi kolom, 0 kalau bukan angka
                                const lebar = Number.isFinite(nilai) ? Math.min(1, Math.max(0, nilai)) : 0;

                                return (
                                    <View
                                        key={b.id_item}
                                        style={a.item}
                                        onLayout={e => {
                                            posisiItem.current[b.id_item] = e.nativeEvent.layout.y;
                                        }}
                                    >
                                        <View style={a.kepala}>
                                            <View style={[a.bulat, { backgroundColor: warna?.latar }]}>
                                                <Text style={[a.nomor, { color: warna?.teks }]}>{b.id_item}</Text>
                                            </View>
                                            <View style={[a.chip, { backgroundColor: warna?.latar }]}>
                                                <Text style={[a.chipTeks, { color: warna?.teks }]}>
                                                    {b.item.dimensi.nama_dimensi}
                                                </Text>
                                            </View>
                                            <TextInput
                                                style={[a.input, !!salah[b.id_item] && a.inputSalah]}
                                                value={isian[b.id_item]}
                                                onChangeText={t => {
                                                    setIsian(v => ({ ...v, [b.id_item]: t }));
                                                    setAksi(null);
                                                }}
                                                editable={!menyimpan}
                                                keyboardType="decimal-pad"
                                                selectTextOnFocus
                                                accessibilityLabel={`Bobot item ${b.id_item}`}
                                            />
                                        </View>
                                        {salah[b.id_item] && <Text style={a.error}>{salah[b.id_item]}</Text>}
                                        <Text style={a.teks}>{b.item.teks_indonesia}</Text>
                                        <View style={a.jalur}>
                                            <View
                                                style={[
                                                    a.isiJalur,
                                                    { width: `${lebar * 100}%`, backgroundColor: warna?.teks },
                                                ]}
                                            />
                                        </View>
                                    </View>
                                );
                            })}
                        </View>

                        <View style={a.isi}>
                            <Pagination
                                halaman={halaman}
                                totalPages={totalHalaman}
                                onPrev={() => pindah(halaman - 1)}
                                onNext={() => pindah(halaman + 1)}
                            />
                        </View>
                    </>
                )}
            </Screen>

            {bobot && (
                <View style={[a.barBawah, { paddingBottom: insets.bottom + spacing.md }]}>
                    {errSimpan && <Text style={[a.pesan, { marginTop: 0 }]}>{errSimpan}</Text>}

                    <View style={a.aksi}>
                        <PrimaryButton
                            style={a.tombol}
                            variant={direset ? "success" : "outline"}
                            label={direset ? "Direset" : "Reset"}
                            disabled={menyimpan}
                            onPress={reset}
                        />
                        <PrimaryButton
                            style={a.tombol}
                            variant={dibatalkan ? "success" : "outline"}
                            label={dibatalkan ? "Dibatalkan" : "Cancel"}
                            disabled={menyimpan || (!adaPerubahan && !dibatalkan)}
                            onPress={() => adaPerubahan && isiFormulir(keIsian(bobot), "batal")}
                        />
                    </View>
                    <PrimaryButton
                        variant={disimpan ? "success" : "primary"}
                        label={disimpan ? "Tersimpan" : menyimpan ? "Menyimpan…" : "Save"}
                        disabled={menyimpan || (!adaPerubahan && !disimpan)}
                        onPress={simpan}
                    />
                </View>
            )}
        </KeyboardAvoidingView>
    );
}
