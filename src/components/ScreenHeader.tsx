import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, Text, View } from "react-native";

import { screenHeaderStyles as s } from "@/styles";
import { colors } from "@/theme";

type IconName = React.ComponentProps<typeof Feather>["name"];

interface ScreenHeaderProps {
    title: string;
    showBack?: boolean;
    leftIcon?: IconName;
}

export default function ScreenHeader({ title, showBack = true, leftIcon }: ScreenHeaderProps) {
    const router = useRouter();

    function kembali() {
        if (router.canGoBack()) router.back();
        else router.replace("/");
    }

    return (
        <View style={s.row}>
            <View style={s.side}>
                {showBack ? (
                    <Pressable onPress={kembali} hitSlop={12} accessibilityLabel="Kembali">
                        <Feather name="chevron-left" size={26} color={colors.text} />
                    </Pressable>
                ) : leftIcon ? (
                    <Feather name={leftIcon} size={22} color={colors.primary} />
                ) : null}
            </View>
            <Text style={s.title}>{title}</Text>
            <View style={s.side} />
        </View>
    );
}
