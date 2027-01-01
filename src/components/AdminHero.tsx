import { adminStyles as a, authStyles as s } from "@/styles";
import { colors, spacing } from "@/theme";
import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface AdminHeroProps {
    inisial: string;
    onKeluar: () => void;
}

export default function AdminHero({ inisial, onKeluar }: AdminHeroProps) {
    const insets = useSafeAreaInsets();

    return (
        <View style={[s.hero, { height: insets.top + 320 }]}>
            <LinearGradient colors={[colors.primarySoft, colors.background]} style={s.latarHero} />
            <View style={[s.blob, s.blobAtas]} />
            <View style={[s.blob, s.blobKiri]} />
            <View style={[s.blob, s.blobKanan]} />

            <View style={[s.heroGambarWrap, { top: insets.top + 76 }]}>
                <Image
                    source={require("@/assets/images/info.png")}
                    style={s.heroGambar}
                    contentFit="contain"
                    contentPosition="bottom"
                />
            </View>
            <LinearGradient
                pointerEvents="none"
                colors={["rgba(245, 242, 255, 0)", colors.background]}
                style={s.fade}
            />

            <View style={[s.headerAdmin, a.heroAtas, { top: insets.top + spacing.md }]}>
                <View style={s.avatar}>
                    <Text style={s.inisial}>{inisial}</Text>
                </View>
                <Text style={s.sapaan}>Selamat datang Admin</Text>
                <Pressable onPress={onKeluar} hitSlop={12} accessibilityLabel="Logout">
                    <Feather name="log-out" size={24} color={colors.primary} />
                </Pressable>
            </View>
        </View>
    );
}
