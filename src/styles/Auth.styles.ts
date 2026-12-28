import { colors, radius, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const authStyles = StyleSheet.create({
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
