import AppLogo from "@/components/AppLogo";
import { authStyles as s } from "@/styles";
import { colors, spacing } from "@/theme";
import { Feather } from "@expo/vector-icons";
import { Image, type ImageSource } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TINGGI_JUDUL = 90;

interface AuthHeroProps {
    sumber: ImageSource | number;
    judul: string;
    subjudul: string;
    tinggi: number;
    onKembali?: () => void;
}

export default function AuthHero({ sumber, judul, subjudul, tinggi, onKembali }: AuthHeroProps) {
    const insets = useSafeAreaInsets();

    return (
        <View style={[s.hero, { height: insets.top + tinggi }]}>
            <LinearGradient colors={[colors.primarySoft, colors.background]} style={s.latarHero} />
            <View style={[s.blob, s.blobAtas]} />
            <View style={[s.blob, s.blobKiri]} />
            <View style={[s.blob, s.blobKanan]} />

            {/* gambar menempel di bawah, potongan badannya ditutup gradasi */}
            <View style={[s.heroGambarWrap, { top: insets.top + TINGGI_JUDUL }]}>
                <Image source={sumber} style={s.heroGambar} contentFit="contain" contentPosition="bottom" />
            </View>
            <LinearGradient
                pointerEvents="none"
                colors={["rgba(245, 242, 255, 0)", colors.background]}
                style={s.fade}
            />

            <View style={[s.judulRow, { paddingTop: insets.top + spacing.md }]}>
                <AppLogo size={64} />
                <View>
                    <Text style={s.judulHero}>{judul}</Text>
                    <Text style={s.subHero}>{subjudul}</Text>
                </View>
            </View>

            {onKembali && (
                <Pressable
                    style={[s.kembali, { top: insets.top + spacing.sm }]}
                    onPress={onKembali}
                    hitSlop={12}
                    accessibilityLabel="Kembali"
                >
                    <Feather name="chevron-left" size={26} color={colors.text} />
                </Pressable>
            )}
        </View>
    );
}
