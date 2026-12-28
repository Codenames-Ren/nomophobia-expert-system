import type { DetailJawaban } from "@/lib/types";
import { dimensionBarStyles as s } from "@/styles";
import { colors } from "@/theme";
import { Feather } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";

interface DimensionBarProps {
    nama: string;
    skor: number;
    skorMaks: number;
    jawaban: DetailJawaban[];
}

export default function DimensionBar({ nama, skor, skorMaks, jawaban }: DimensionBarProps) {
    const [terbuka, setTerbuka] = useState(false);
    const persen = Math.round((skor / skorMaks) * 100);

    return (
        <View>
            <Pressable
                style={s.row}
                onPress={() => setTerbuka(v => !v)}
                accessibilityRole="button"
                accessibilityState={{ expanded: terbuka }}
            >
                <Text style={s.label} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.85}>
                    {nama}
                </Text>
                <View style={s.track}>
                    <View style={[s.fill, { width: `${Math.min(100, persen)}%` }]} />
                </View>
                <View style={s.valueWrap}>
                    <Text style={s.skor}>
                        {skor}/{skorMaks}
                    </Text>
                </View>
                <Feather name={terbuka ? "chevron-up" : "chevron-down"} size={16} color={colors.caption} />
            </Pressable>

            {terbuka && (
                <View style={s.detail}>
                    {jawaban.map(j => (
                        <View key={j.id_item} style={s.soal}>
                            <Text style={s.soalTeks}>
                                {j.id_item}. {j.item.teks_indonesia}
                            </Text>
                            <Text style={s.soalNilai}>{j.nilai}/7</Text>
                        </View>
                    ))}
                </View>
            )}
        </View>
    );
}
