import { colors, radius, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const authStyles = StyleSheet.create({
    headerAdmin: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        marginBottom: spacing.xl,
    },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: radius.pill,
        backgroundColor: colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },
    label: { fontSize: typography.small, color: colors.textSecondary, marginBottom: spacing.xs },
    terkunci: { backgroundColor: colors.primaryTint, color: colors.caption },
    bagian: {
        fontSize: typography.bodyLarge,
        fontWeight: typography.weight.bold,
        color: colors.text,
        marginTop: spacing.xl,
        marginBottom: spacing.md,
    },
    inisial: {
        color: colors.textOnPrimary,
        fontSize: typography.bodyLarge,
        fontWeight: typography.weight.bold,
    },
    sapaan: {
        flex: 1,
        fontSize: typography.bodyLarge,
        fontWeight: typography.weight.semibold,
        color: colors.text,
    },
    judul: {
        fontSize: typography.title,
        fontWeight: typography.weight.bold,
        color: colors.text,
        marginTop: spacing.xxxl,
    },
    sub: {
        fontSize: typography.body,
        color: colors.textSecondary,
        marginTop: spacing.xs,
        marginBottom: spacing.lg,
    },

    input: {
        height: 54,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.divider,
        backgroundColor: colors.surface,
        paddingHorizontal: spacing.lg,
        fontSize: typography.body,
        color: colors.text,
        marginBottom: spacing.md,
        justifyContent: "center",
    },

    isian: {
        fontSize: typography.body,
        color: colors.text,
    },

    placeholder: {
        fontSize: typography.body,
        color: colors.caption,
    },
    error: {
        color: colors.danger,
        fontSize: typography.small,
        marginBottom: spacing.md,
        textAlign: "center",
    },
    link: {
        color: colors.primary,
        textAlign: "center",
        marginTop: spacing.xl,
    },
    gagal: {
        flex: 1,
        justifyContent: "center",
        padding: spacing.xl,
    },
});
