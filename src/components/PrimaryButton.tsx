import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import type { ReactNode } from "react";
import { Pressable, Text, View, type StyleProp, type ViewStyle } from "react-native";

import { primaryButtonStyles as s } from "@/styles";
import { colors } from "@/theme";

type IconName = React.ComponentProps<typeof Feather>["name"];

interface PrimaryButtonProps {
    label: string;
    onPress: () => void;
    variant?: "primary" | "outline" | "success";
    icon?: IconName;
    iconPosition?: "left" | "right";
    leftAdornment?: ReactNode;
    disabled?: boolean;
    style?: StyleProp<ViewStyle>;
}

export default function PrimaryButton({
    label,
    onPress,
    variant = "primary",
    icon,
    iconPosition = "right",
    leftAdornment,
    disabled,
    style,
}: PrimaryButtonProps) {
    const outline = variant === "outline";
    const tint = outline ? colors.primary : colors.textOnPrimary;

    const isi = (
        <>
            {leftAdornment}
            {icon && iconPosition === "left" && <Feather name={icon} size={19} color={tint} />}
            <Text style={[s.label, outline && s.labelOutline]}>{label}</Text>
            {icon && iconPosition === "right" && <Feather name={icon} size={19} color={tint} />}
        </>
    );

    return (
        <Pressable
            onPress={onPress}
            disabled={disabled}
            accessibilityRole="button"
            style={[s.base, outline ? s.outline : s.shadow, disabled && s.disabled, style]}
        >
            {outline ? (
                <View style={s.content}>{isi}</View>
            ) : (
                <LinearGradient
                    colors={
                        variant === "success"
                            ? [colors.success, colors.success]
                            : [colors.gradientStart, colors.gradientEnd]
                    }
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={s.content}
                >
                    {isi}
                </LinearGradient>
            )}
        </Pressable>
    );
}
