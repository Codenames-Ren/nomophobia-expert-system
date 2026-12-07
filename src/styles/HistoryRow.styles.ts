import { colors, radius, shadows, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const historyRowStyles = StyleSheet.create({
    card: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
        backgroundColor: colors.surface,
        borderRadius: radius.lg,
        borderWidth: 1,
        borderColor: colors.divider,
        padding: spacing.md,
        ...shadows.card,
    },
    iconBox: {
        width: 44,
        height: 44,
        borderRadius: radius.md,
        backgroundColor: colors.primarySoft,
        alignItems: "center",
        justifyContent: "center",
    },
    body: { flex: 1, gap: 2 },
    nama: {
        fontSize: typography.body,
        fontWeight: typography.weight.bold,
        color: colors.text,
    },
    waktu: { fontSize: typography.small, color: colors.textSecondary },
    badges: { flexDirection: "row", gap: spacing.sm, marginTop: spacing.xs },
    badge: {
        backgroundColor: colors.primaryTint,
        borderRadius: radius.pill,
        paddingHorizontal: spacing.sm,
        paddingVertical: 2,
    },
    badgeText: {
        fontSize: typography.caption,
        fontWeight: typography.weight.semibold,
        color: colors.primaryDark,
    },
});
