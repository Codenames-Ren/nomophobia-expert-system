import { formatWaktu } from "@/lib/format";
import type { HasilLengkap } from "@/lib/types";
import { historyRowStyles as s } from "@/styles";
import { colors } from "@/theme";
import { Feather } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

interface HistoryRowProps {
    data: HasilLengkap;
    onPress?: () => void;
    ringkas?: boolean;
}

export default function HistoryRow({ data, onPress, ringkas = false }: HistoryRowProps) {
    const konten = (
        <>
            <View style={s.iconBox}>
                <Feather name="file-text" size={22} color={colors.primary} />
            </View>

            <View style={s.body}>
                <Text style={s.nama}>{data.responden.nama ?? "Tanpa nama"}</Text>
                <Text style={s.waktu}>{formatWaktu(data.responden.waktu_isi)}</Text>

                {ringkas && (
                    <View style={s.badges}>
                        <View style={s.badge}>
                            <Text style={s.badgeText}>CF {Number(data.persen_keyakinan).toFixed(2)}%</Text>
                        </View>
                        <View style={s.badge}>
                            <Text style={s.badgeText}>Sugeno {data.level_sugeno}</Text>
                        </View>
                    </View>
                )}
            </View>

            {onPress && <Feather name="chevron-right" size={20} color={colors.caption} />}
        </>
    );

    if (!onPress) return <View style={s.card}>{konten}</View>;

    return (
        <Pressable onPress={onPress} accessibilityRole="button" style={s.card}>
            {konten}
        </Pressable>
    );
}
