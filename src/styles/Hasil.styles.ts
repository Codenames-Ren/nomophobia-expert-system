import { colors, radius, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const hasilStyles = StyleSheet.create({
    identitas: { marginBottom: spacing.md },
    duaKolom: { flexDirection: "row", gap: spacing.md },
    judulBagian: {
        fontSize: typography.body,
        fontWeight: typography.weight.bold,
        color: colors.text,
        marginTop: spacing.xl,
        marginBottom: spacing.xs,
    },
    totalBox: {
        marginTop: spacing.xl,
        backgroundColor: colors.primarySoft,
        borderRadius: radius.lg,
        padding: spacing.lg,
        alignItems: "center",
        gap: spacing.xs,
    },
    totalLabel: { fontSize: typography.small, color: colors.textSecondary },
    totalNilai: {
        fontSize: typography.bodyLarge,
        fontWeight: typography.weight.bold,
        color: colors.text,
    },
    kosong: {
        fontSize: typography.small,
        lineHeight: 20,
        color: colors.textSecondary,
    },
});
