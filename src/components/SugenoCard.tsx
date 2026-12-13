import { KATEGORI_NMPQ } from "@/lib/nmpq";
import { resultCardStyles as s } from "@/styles";
import { Text, View } from "react-native";

const SKALA_MIN = KATEGORI_NMPQ[0].min;
const SKALA_MAKS = KATEGORI_NMPQ[KATEGORI_NMPQ.length - 1].max;

const BAGIAN = KATEGORI_NMPQ.slice(1).map((k, i, semua) => ({
    nama: k.id,
    lebar: (i === semua.length - 1 ? SKALA_MAKS : semua[i + 1].min - 0.5) - (i === 0 ? SKALA_MIN : k.min - 0.5),
}));

function posisiPenanda(z: number): number {
    const persen = ((z - SKALA_MIN) / (SKALA_MAKS - SKALA_MIN)) * 100;
    return Math.max(0, Math.min(100, persen));
}

interface SugenoCardProps {
    nilai: number;

    level: string;
}

export default function SugenoCard({ nilai, level }: SugenoCardProps) {
    const gayaBagian = {
        Ringan: s.bagianRingan,
        Sedang: s.bagianSedang,
        Berat: s.bagianBerat,
    } as Record<string, object>;
    const gayaLabel = {
        Ringan: s.labelRingan,
        Sedang: s.labelPutih,
        Berat: s.labelPutih,
    } as Record<string, object>;

    return (
        <View style={s.card}>
            <Text style={s.pertanyaan}>Seberapa parah?</Text>
            <Text style={s.levelBesar}>{level}</Text>
            <Text style={s.keterangan}>skor keparahan {nilai.toFixed(2)} poin</Text>

            <View style={s.skala}>
                <View style={s.pita}>
                    {BAGIAN.map(b => (
                        <View key={b.nama} style={[s.bagian, { flex: b.lebar }, gayaBagian[b.nama]]}>
                            <Text style={[s.label, gayaLabel[b.nama], b.nama === level && s.labelAktif]}>{b.nama}</Text>
                        </View>
                    ))}
                </View>
                <View style={[s.penanda, { left: `${posisiPenanda(nilai)}%` }]} />
            </View>
        </View>
    );
}
