import { colors, radius, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const kuesionerStyles = StyleSheet.create({
    // progres
    progressRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        marginBottom: spacing.lg,
    },
    track: {
        flex: 1,
        height: 8,
        borderRadius: radius.pill,
        backgroundColor: colors.primarySoft,
        overflow: "hidden",
    },
    fill: {
        height: "100%",
        borderRadius: radius.pill,
        backgroundColor: colors.primary,
    },
    counter: { fontSize: typography.small, color: colors.textSecondary },

    // petunjuk
    hint: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        backgroundColor: colors.primarySoft,
        borderRadius: radius.md,
        padding: spacing.md,
        marginTop: spacing.lg,
    },
    hintText: {
        flex: 1,
        fontSize: typography.small,
        lineHeight: 19,
        color: colors.text,
    },

    // button
    actions: { flexDirection: "row", gap: spacing.md, marginTop: spacing.xl },
    action: { flex: 1 },

    namaTitle: {
        fontSize: typography.subtitle,
        fontWeight: typography.weight.bold,
        color: colors.text,
    },
    namaDesc: {
        fontSize: typography.small,
        lineHeight: 20,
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
    },

    error: {
        color: colors.danger,
        fontSize: typography.small,
        marginTop: spacing.md,
    },
});
