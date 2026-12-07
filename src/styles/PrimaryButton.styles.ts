import { colors, radius, shadows, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const primaryButtonStyles = StyleSheet.create({
    base: {
        height: 54,
        borderRadius: radius.pill,
    },
    shadow: shadows.button,
    outline: {
        borderWidth: 1.5,
        borderColor: colors.primary,
        backgroundColor: colors.surface,
    },
    content: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.sm,
        paddingHorizontal: spacing.xl,
        borderRadius: radius.pill,
        overflow: "hidden",
    },
    label: {
        fontSize: typography.body,
        fontWeight: typography.weight.bold,
        color: colors.textOnPrimary,
    },
    labelOutline: { color: colors.primary },
    disabled: { opacity: 0.45 },
});
