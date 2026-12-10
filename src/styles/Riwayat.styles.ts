import { colors, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const riwayatStyles = StyleSheet.create({
    jumlah: {
        fontSize: typography.small,
        color: colors.textSecondary,
        marginBottom: spacing.md,
    },
    daftar: { gap: spacing.md },
    kosong: {
        alignItems: "center",
        gap: spacing.md,
        marginTop: spacing.xxxl,
        paddingHorizontal: spacing.xl,
    },
    kosongTeks: {
        fontSize: typography.small,
        lineHeight: 20,
        color: colors.textSecondary,
        textAlign: "center",
    },
    error: {
        fontSize: typography.small,
        lineHeight: 20,
        color: colors.danger,
    },
});
