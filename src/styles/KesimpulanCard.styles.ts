import { colors, radius, shadows, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const kesimpulanCardStyles = StyleSheet.create({
    card: {
        backgroundColor: colors.primary,
        borderRadius: radius.lg,
        padding: spacing.xl,
        gap: spacing.sm,
        ...shadows.button,
    },

    judul: {
        fontSize: typography.subtitle,
        fontWeight: typography.weight.semibold,
        color: colors.textOnPrimary,
    },

    level: {
        fontSize: typography.subtitle,
        fontWeight: typography.weight.heavy,
        color: colors.textOnPrimary,
    },
    makna: {
        fontSize: typography.body,
        lineHeight: 22,
        color: colors.textOnPrimary,
    },
});
