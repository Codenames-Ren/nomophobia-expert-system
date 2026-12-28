import { Feather } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

import { formatWaktu } from "@/lib/format";
import type { HasilLengkap } from "@/lib/types";
import { historyRowStyles as s } from "@/styles";
import { colors } from "@/theme";

interface HistoryRowProps {
    data: HasilLengkap;
    onPress?: () => void;
    ringkas?: boolean;
    waktuDulu?: boolean;
}

export default function HistoryRow({ data, onPress, ringkas = false, waktuDulu = false }: HistoryRowProps) {
    const nama = data.pengguna.nama_lengkap;
    const waktu = formatWaktu(data.waktu_pengisian);

    const konten = (
        <>
            <View style={s.iconBox}>
                <Feather name="file-text" size={22} color={colors.primary} />
            </View>

            <View style={s.body}>
                <Text style={s.nama}>{waktuDulu ? waktu : nama}</Text>
                <Text style={s.waktu}>{waktuDulu ? nama : waktu}</Text>

                {ringkas && (
                    <View style={s.badges}>
                        <View style={s.badge}>
                            <Text style={s.badgeText}>
                                Terindikasi {Number(data.hasil_cf.persen_keyakinan).toFixed(2)}%
                            </Text>
                        </View>
                        <View style={s.badge}>
                            <Text style={s.badgeText}>Tingkat Keparahan {data.hasil_sugeno.level_sugeno}</Text>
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
