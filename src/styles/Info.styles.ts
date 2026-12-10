import { colors, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const infoStyles = StyleSheet.create({
    banner: {
        width: "100%",
        overflow: "hidden",
        isolation: "isolate",
        backgroundColor: colors.background,
        marginBottom: spacing.md,
    },
    bannerBlend: {
        mixBlendMode: "multiply",
    },
    tumpukan: { gap: spacing.md },

    grup: { marginTop: spacing.md, gap: spacing.xs },
    grupJudul: {
        fontSize: typography.small,
        fontWeight: typography.weight.bold,
        color: colors.primary,
        marginBottom: spacing.xs,
    },

    refItem: { flexDirection: "row", gap: spacing.sm },
    refBullet: {
        fontSize: typography.small,
        lineHeight: 20,
        color: colors.caption,
    },
    refTeks: {
        flex: 1,
        fontSize: typography.small,
        lineHeight: 20,
        color: colors.textSecondary,
    },
    refSitasi: {
        fontWeight: typography.weight.semibold,
        color: colors.text,
    },

    footer: {
        alignItems: "center",
        gap: spacing.xs,
        marginTop: spacing.xxl,
    },
    footerNama: {
        fontSize: typography.small,
        fontWeight: typography.weight.semibold,
        color: colors.primary,
    },
    footerVersi: {
        fontSize: typography.caption,
        color: colors.text,
    },
});
