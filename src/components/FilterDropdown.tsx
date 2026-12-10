import { Feather } from "@expo/vector-icons";
import { useRef } from "react";
import { Animated, Keyboard, Pressable, Text, View } from "react-native";

import { ITEM_TINGGI, JARAK_JEJAK, filterDropdownStyles as s, THUMB_MIN, TINGGI_DAFTAR_MAKS } from "@/styles";
import { colors } from "@/theme";

function ukuranDaftar(jumlahItem: number) {
    const tinggiIsi = jumlahItem * ITEM_TINGGI;
    const tinggiDaftar = Math.min(tinggiIsi, TINGGI_DAFTAR_MAKS);
    const maxScroll = Math.max(0, tinggiIsi - tinggiDaftar);
    const pelacak = tinggiDaftar - 2 * JARAK_JEJAK;
    const tinggiThumb = maxScroll > 0 ? Math.max(THUMB_MIN, (pelacak * tinggiDaftar) / tinggiIsi) : 0;
    return {
        tinggiIsi,
        tinggiDaftar,
        maxScroll,
        tinggiThumb,
        rentangGeser: pelacak - tinggiThumb,
    };
}

interface DaftarPilihanProps {
    nilai: string;
    pilihan: string[];
    onPilih: (pilihan: string) => void;
}

function DaftarPilihan({ nilai, pilihan, onPilih }: DaftarPilihanProps) {
    const scrollY = useRef(new Animated.Value(0)).current;
    const u = ukuranDaftar(pilihan.length);

    const geser = scrollY.interpolate({
        inputRange: [0, Math.max(1, u.maxScroll)],
        outputRange: [0, u.rentangGeser],
        extrapolate: "clamp",
    });

    return (
        <View style={[s.daftar, { height: u.tinggiDaftar }]}>
            <View style={s.daftarIsi}>
                <Animated.ScrollView
                    nestedScrollEnabled
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                    overScrollMode="never"
                    scrollEventThrottle={16}
                    onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], {
                        useNativeDriver: true,
                    })}
                >
                    {pilihan.map(p => {
                        const aktif = p === nilai;
                        return (
                            <Pressable key={p} style={[s.item, aktif && s.itemAktif]} onPress={() => onPilih(p)}>
                                <Text style={[s.itemTeks, aktif && s.itemTeksAktif]}>{p}</Text>
                                {aktif && <Feather name="check" size={16} color={colors.primary} />}
                            </Pressable>
                        );
                    })}
                </Animated.ScrollView>
            </View>

            {u.maxScroll > 0 && (
                <Animated.View style={[s.thumb, { height: u.tinggiThumb, transform: [{ translateY: geser }] }]} />
            )}
        </View>
    );
}

interface FilterDropdownProps {
    label?: string;
    nilai: string;
    pilihan: string[];
    onPilih: (pilihan: string) => void;
    terbuka: boolean;
    onToggle: () => void;
}

export default function FilterDropdown({ label, nilai, pilihan, onPilih, terbuka, onToggle }: FilterDropdownProps) {
    return (
        <View style={[s.wrapper, terbuka && s.wrapperBuka]}>
            <Pressable
                style={[s.tombol, terbuka && s.tombolBuka]}
                onPress={() => {
                    Keyboard.dismiss();
                    onToggle();
                }}
                accessibilityRole="button"
                accessibilityState={{ expanded: terbuka }}
            >
                <Text style={s.teks} numberOfLines={1}>
                    {label ? `${label}: ${nilai}` : nilai}
                </Text>
                <Feather name={terbuka ? "chevron-up" : "chevron-down"} size={18} color={colors.primary} />
            </Pressable>

            {terbuka && <DaftarPilihan nilai={nilai} pilihan={pilihan} onPilih={onPilih} />}
        </View>
    );
}
