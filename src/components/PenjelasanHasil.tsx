import { buatPenjelasan, masukanDariHasil } from "@/lib/penjelasan";
import type { Dimensi, HasilLengkap } from "@/lib/types";
import { penjelasanHasilStyles as s } from "@/styles";
import { colors } from "@/theme";
import { Feather } from "@expo/vector-icons";
import { Text, View } from "react-native";

interface PenjelasanHasilProps {
    hasil: HasilLengkap;
    dimensi: Dimensi[];
}

export default function PenjelasanHasil({ hasil, dimensi }: PenjelasanHasilProps) {
    const p = buatPenjelasan(masukanDariHasil(hasil, dimensi));

    return (
        <View style={s.card}>
            <View style={s.kepala}>
                <Feather name="info" size={20} color={colors.primary} />
                <Text style={s.judul}>Keterangan Hasil Kuesioner</Text>
            </View>

            {[p.makna, p.angka, p.menonjol, p.saran].map(teks => (
                <Text key={teks} style={s.paragraf}>
                    {teks}
                </Text>
            ))}
        </View>
    );
}
