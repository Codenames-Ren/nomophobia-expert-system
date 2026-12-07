import { Pressable, Text, View } from "react-native";

import { questionCardStyles as s } from "@/styles/";

const BARIS = [
    [1, 2, 3, 4],
    [5, 6, 7],
];

interface QuestionCardProps {
    teks: string;
    nilai: number | null;
    onSelect: (nilai: number) => void;
}

export default function QuestionCard({ teks, nilai, onSelect }: QuestionCardProps) {
    return (
        <View style={s.card}>
            <Text style={s.teks}>{teks}</Text>

            <View style={s.rows}>
                {BARIS.map((baris, idx) => (
                    <View key={idx} style={s.row}>
                        {baris.map(n => {
                            const aktif = nilai === n;
                            return (
                                <Pressable
                                    key={n}
                                    onPress={() => onSelect(n)}
                                    accessibilityRole="button"
                                    accessibilityState={{ selected: aktif }}
                                    style={[s.chip, aktif && s.chipActive]}
                                >
                                    <Text style={[s.chipLabel, aktif && s.chipLabelActive]}>{n}</Text>
                                </Pressable>
                            );
                        })}
                    </View>
                ))}
            </View>

            <View style={s.anchors}>
                <Text style={s.anchorText}>1 = Sangat tidak setuju</Text>
                <Text style={s.anchorText}>7 = Sangat setuju</Text>
            </View>
        </View>
    );
}
