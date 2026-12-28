import { colors, radius, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const dimensionBarStyles = StyleSheet.create({
    row: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm,
        paddingVertical: spacing.sm,
    },
    label: { width: 112, fontSize: typography.small, color: colors.text },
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
    valueWrap: { width: 52, alignItems: "flex-end" },
    persen: { fontSize: typography.small, color: colors.text },
    skor: { fontSize: typography.caption, color: colors.caption },
    detail: {
        backgroundColor: colors.surface,
        borderRadius: radius.md,
        padding: spacing.md,
        gap: spacing.sm,
        marginBottom: spacing.sm,
    },
    soal: { flexDirection: "row", gap: spacing.md },
    soalTeks: { flex: 1, fontSize: typography.small, color: colors.text },
    soalNilai: { fontSize: typography.small, fontWeight: typography.weight.bold, color: colors.primary },
});
