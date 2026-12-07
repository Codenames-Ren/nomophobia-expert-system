import { colors, radius, shadows, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const questionCardStyles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.divider,
        padding: spacing.lg,
        ...shadows.card,
    },
    teks: {
        fontSize: typography.bodyLarge,
        lineHeight: 25,
        fontWeight: typography.weight.bold,
        color: colors.text,
        marginBottom: spacing.lg,
    },
    rows: { gap: spacing.sm },
    row: { flexDirection: "row", gap: spacing.sm },
    chip: {
        flex: 1,
        height: 54,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.divider,
        backgroundColor: colors.surface,
        alignItems: "center",
        justifyContent: "center",
    },
    chipActive: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
        ...shadows.button,
    },
    chipLabel: {
        fontSize: typography.subtitle,
        fontWeight: typography.weight.bold,
        color: colors.text,
    },
    chipLabelActive: { color: colors.textOnPrimary },
    anchors: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: spacing.md,
    },
    anchorText: { fontSize: typography.caption, color: colors.caption },
});
