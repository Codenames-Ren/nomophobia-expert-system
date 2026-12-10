import { paginationStyles as s } from "@/styles";
import { colors } from "@/theme";
import { Feather } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

interface paginationProps {
    halaman: number;
    totalPages: number;
    onPrev: () => void;
    onNext: () => void;
}

export default function Pagination({ halaman, totalPages, onPrev, onNext }: paginationProps) {
    if (totalPages <= 1) return null;

    const diAwal = halaman <= 1;
    const diAkhir = halaman >= totalPages;

    return (
        <View style={s.container}>
            <Pressable
                accessibilityRole="button"
                accessibilityLabel="Halaman sebelumnya"
                disabled={diAwal}
                style={[s.tombol, diAwal && s.tombolMati]}
                onPress={onPrev}
            >
                <Feather name="chevron-left" size={20} color={colors.primary} />
            </Pressable>

            <Text style={s.teks}>
                Halaman {halaman} dari {totalPages}
            </Text>

            <Pressable
                accessibilityRole="button"
                accessibilityLabel="Halaman berikutnya"
                disabled={diAkhir}
                style={[s.tombol, diAkhir && s.tombolMati]}
                onPress={onNext}
            >
                <Feather name="chevron-right" size={20} color={colors.primary} />
            </Pressable>
        </View>
    );
}
