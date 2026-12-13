import { colors, radius, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const resultCardStyles = StyleSheet.create({
    card: {
        backgroundColor: colors.primarySoft,
        borderRadius: radius.lg,
        padding: spacing.lg,
        gap: spacing.xs,
    },
    pertanyaan: {
        fontSize: typography.small,
        fontWeight: typography.weight.semibold,
        color: colors.textSecondary,
    },
    keterangan: { fontSize: typography.caption, color: colors.textSecondary },

    // CfCard
    cfRow: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: spacing.md,
    },
    cfValue: {
        flex: 1,
        fontSize: typography.display,
        fontWeight: typography.weight.heavy,
        color: colors.text,
    },

    // SugenoCard
    levelBesar: {
        fontSize: typography.display,
        fontWeight: typography.weight.heavy,
        color: colors.text,
    },
    skala: { marginTop: spacing.md, justifyContent: "center" },
    pita: {
        flexDirection: "row",
        height: 28,
        borderRadius: radius.pill,
        overflow: "hidden",
    },
    bagian: { alignItems: "center", justifyContent: "center" },
    bagianRingan: { backgroundColor: colors.surface },
    bagianSedang: { backgroundColor: colors.primaryLight },
    bagianBerat: { backgroundColor: colors.primary },
    label: { fontSize: typography.caption, fontWeight: typography.weight.semibold },
    labelAktif: { fontWeight: typography.weight.heavy },
    labelRingan: { color: colors.primaryDark },
    labelPutih: { color: colors.textOnPrimary },
    penanda: {
        position: "absolute",
        top: -4,
        width: 4,
        height: 36,
        marginLeft: -2,
        borderRadius: 2,
        backgroundColor: colors.text,
        borderWidth: 1,
        borderColor: colors.surface,
    },
});
