import CatLoader from "@/components/CatLoader";
import PrimaryButton from "@/components/PrimaryButton";
import QuestionCard from "@/components/QuestionCard";
import Screen from "@/components/Screen";
import ScreenHeader from "@/components/ScreenHeader";
import { useBackToHome } from "@/hooks/useBackToHome";
import { fetchReferensi, simpanPengisian } from "@/lib/api";
import type { Item } from "@/lib/types";
import { kuesionerStyles as s } from "@/styles";
import { colors } from "@/theme";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, Text, TextInput, View } from "react-native";

const LANGKAH_NAMA = -1;

export default function Kuesioner() {
    useBackToHome();
    const router = useRouter();

    const [items, setItems] = useState<Item[] | null>(null);
    const [errMuat, setErrMuat] = useState<string | null>(null);
    const [nama, setNama] = useState("");
    const [step, setStep] = useState(LANGKAH_NAMA);
    const [jawaban, setJawaban] = useState<Record<number, number>>({});
    const [menyimpan, setMenyimpan] = useState(false);
    const [errSimpan, setErrSimpan] = useState<string | null>(null);

    useEffect(() => {
        fetchReferensi()
            .then(ref => setItems(ref.items))
            .catch(e => setErrMuat(e?.message ?? "Gagal memuat pertanyaan"));
    }, []);

    if (errMuat) {
        return (
            <Screen>
                <ScreenHeader title="Kuesioner" />
                <Text style={s.error}>
                    Pertanyaan belum bisa dimuat: {errMuat}. Periksa koneksi internet, lalu buka ulang layar ini.
                </Text>
            </Screen>
        );
    }

    if (!items || menyimpan) {
        return <CatLoader message={menyimpan ? "Menghitung hasil…" : "Memuat pertanyaan…"} />;
    }

    if (step === LANGKAH_NAMA) {
        return (
            <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
                <Screen>
                    <ScreenHeader title="Kuesioner" />
                    <Text style={s.namaTitle}>Sebelum mulai</Text>
                    <Text style={s.namaDesc}>
                        Tuliskan nama Anda agar pengisian ini bisa dikenali di Riwayat. Nama hanya diisi sekali.
                    </Text>
                    <TextInput
                        style={s.input}
                        value={nama}
                        onChangeText={setNama}
                        placeholder="Nama Anda"
                        placeholderTextColor={colors.caption}
                        autoCapitalize="words"
                        maxLength={100}
                    />
                    <View style={s.actions}>
                        <PrimaryButton
                            style={s.action}
                            label="Mulai"
                            icon="arrow-right"
                            disabled={nama.trim().length === 0}
                            onPress={() => setStep(0)}
                        />
                    </View>
                </Screen>
            </KeyboardAvoidingView>
        );
    }

    const total = items.length;
    const item = items[step];
    const nilai = jawaban[item.id_item] ?? null;
    const terakhir = step === total - 1;

    async function kirim() {
        setMenyimpan(true);
        setErrSimpan(null);
        try {
            const id = await simpanPengisian(nama, jawaban);
            // reset supaya pengisian berikutnya mulai bersih
            setNama("");
            setJawaban({});
            setStep(LANGKAH_NAMA);
            setMenyimpan(false);
            router.replace({ pathname: "/hasil", params: { id: String(id) } });
        } catch (e: any) {
            setMenyimpan(false);
            setErrSimpan(e?.message ?? "Gagal menyimpan. Coba lagi.");
        }
    }

    return (
        <Screen>
            <ScreenHeader title="Kuesioner" />

            <View style={s.progressRow}>
                <View style={s.track}>
                    <View style={[s.fill, { width: `${((step + 1) / total) * 100}%` }]} />
                </View>
                <Text style={s.counter}>
                    {step + 1} / {total}
                </Text>
            </View>

            <QuestionCard
                teks={item.teks_indonesia}
                nilai={nilai}
                onSelect={n => setJawaban(j => ({ ...j, [item.id_item]: n }))}
            />

            <View style={s.hint}>
                <Feather name="info" size={20} color={colors.primary} />
                <Text style={s.hintText}>Pilih angka 1–7 sesuai dengan tingkat persetujuan Anda.</Text>
            </View>

            {errSimpan && <Text style={s.error}>{errSimpan}</Text>}

            <View style={s.actions}>
                <PrimaryButton
                    style={s.action}
                    variant="outline"
                    label="Kembali"
                    icon="arrow-left"
                    iconPosition="left"
                    onPress={() => setStep(v => v - 1)}
                />
                <PrimaryButton
                    style={s.action}
                    label={terakhir ? "Selesai" : "Lanjut"}
                    icon={terakhir ? "check" : "arrow-right"}
                    disabled={nilai === null}
                    onPress={terakhir ? kirim : () => setStep(v => v + 1)}
                />
            </View>
        </Screen>
    );
}
