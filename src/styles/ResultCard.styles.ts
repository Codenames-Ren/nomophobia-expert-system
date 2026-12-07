import { colors, radius, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const resultCardStyles = StyleSheet.create({
    card: {
        flex: 1,
        backgroundColor: colors.primarySoft,
        borderRadius: radius.lg,
        padding: spacing.lg,
        gap: spacing.sm,
    },
    titleRow: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
    titleBar: {
        width: 4,
        height: 16,
        borderRadius: 2,
        backgroundColor: colors.primary,
    },
    title: {
        fontSize: typography.small,
        fontWeight: typography.weight.bold,
        color: colors.text,
    },
    bigValue: {
        fontSize: typography.title,
        fontWeight: typography.weight.heavy,
        color: colors.text,
    },
    caption: { fontSize: typography.caption, color: colors.textSecondary },
    pill: {
        alignSelf: "flex-start",
        backgroundColor: colors.surface,
        borderRadius: radius.pill,
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.xs,
    },
    pillText: {
        fontSize: typography.small,
        fontWeight: typography.weight.bold,
        color: colors.primaryDark,
    },

    cfRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: spacing.sm,
    },
    cfValue: {
        flex: 1,
        fontSize: typography.title,
        fontWeight: typography.weight.heavy,
        color: colors.text,
    },
});
