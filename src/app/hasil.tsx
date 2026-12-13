import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

import CatLoader from "@/components/CatLoader";
import CfCard from "@/components/CfCard";
import DimensionBar from "@/components/DimensionBar";
import HistoryRow from "@/components/HistoryRow";
import KesimpulanCard from "@/components/KesimpulanCard";
import PenjelasanHasil from "@/components/PenjelasanHasil";
import Screen from "@/components/Screen";
import ScreenHeader from "@/components/ScreenHeader";
import SugenoCard from "@/components/SugenoCard";
import { fetchHasil, fetchReferensi } from "@/lib/api";
import { levelHasil } from "@/lib/penjelasan";
import type { Dimensi, HasilLengkap } from "@/lib/types";
import { hasilStyles as s } from "@/styles";

export default function HasilScreen() {
    const { id } = useLocalSearchParams<{ id?: string }>();

    const [hasil, setHasil] = useState<HasilLengkap | null>(null);
    const [dimensi, setDimensi] = useState<Dimensi[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setLoading(true);
        setError(null);

        Promise.all([fetchHasil(id ? Number(id) : undefined), fetchReferensi()])
            .then(([h, ref]) => {
                setHasil(h);
                setDimensi([...ref.dimensi].sort((a, b) => a.id_dimensi - b.id_dimensi));
            })
            .catch(e => setError(e?.message ?? "Gagal memuat hasil"))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <CatLoader message="Memuat hasil…" />;

    if (error || !hasil) {
        return (
            <Screen>
                <ScreenHeader title="Hasil" />
                <Text style={s.kosong}>{error ?? "Belum ada hasil. Isi kuesioner terlebih dahulu."}</Text>
            </Screen>
        );
    }

    const skor = [hasil.skor_informasi, hasil.skor_kenyamanan, hasil.skor_komunikasi, hasil.skor_keterhubungan];
    const level = levelHasil(hasil);

    return (
        <Screen>
            <ScreenHeader title="Hasil" />

            <View style={s.identitas}>
                <HistoryRow data={hasil} />
            </View>

            <View style={s.tumpukan}>
                <KesimpulanCard level={level} />
                <CfCard persen={Number(hasil.persen_keyakinan)} />
                <SugenoCard nilai={Number(hasil.output_sugeno)} level={level} />
            </View>

            <Text style={s.judulBagian}>Skoring Berdasarkan Pengisian</Text>
            {dimensi.map((d, i) => (
                <DimensionBar key={d.id_dimensi} nama={d.nama_dimensi} skor={skor[i]} skorMaks={d.skor_maks} />
            ))}

            <View style={s.totalBox}>
                <Text style={s.totalLabel}>Pembanding</Text>
                <Text style={s.totalNilai}>
                    Skor resmi NMP-Q: {hasil.skor_total} — {hasil.level_resmi}
                </Text>
            </View>

            <View style={s.penjelasan}>
                <PenjelasanHasil hasil={hasil} dimensi={dimensi} />
            </View>
        </Screen>
    );
}
