import { colors, radius, shadows, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const infoCardStyles = StyleSheet.create({
    card: {
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.divider,
        padding: spacing.lg,
        ...shadows.card,
    },

    row: { flexDirection: "row", alignItems: "center", gap: spacing.md },
    icon: { alignSelf: "flex-start", marginTop: 2 },
    teks: { flex: 1 },
    title: {
        fontSize: typography.subtitle,
        fontWeight: typography.weight.bold,
        color: colors.text,
    },

    body: {
        marginTop: spacing.xs,
        fontSize: typography.small,
        lineHeight: 20,
        color: colors.textSecondary,
    },

    dropdown: { marginTop: spacing.md, gap: spacing.sm },
    kategoriRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: colors.primaryTint,
        borderRadius: radius.sm,
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
    },

    kategoriNama: {
        fontSize: typography.small,
        fontWeight: typography.weight.semibold,
        color: colors.text,
    },
    kategoriSkor: {
        fontSize: typography.small,
        color: colors.textSecondary,
    },
    catatan: {
        fontSize: typography.caption,
        lineHeight: 17,
        color: colors.caption,
        marginTop: spacing.xs,
    },
});
