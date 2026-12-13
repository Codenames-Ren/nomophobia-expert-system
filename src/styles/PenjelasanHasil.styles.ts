import { colors, radius, shadows, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const penjelasanHasilStyles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.divider,
        padding: spacing.lg,
        gap: spacing.md,
        ...shadows.card,
    },
    kepala: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
    judul: {
        fontSize: typography.body,
        fontWeight: typography.weight.bold,
        color: colors.text,
    },
    paragraf: {
        fontSize: typography.small,
        lineHeight: 21,
        color: colors.textSecondary,
    },
});
