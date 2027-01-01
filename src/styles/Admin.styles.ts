import { colors, radius, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const adminStyles = StyleSheet.create({
    judul: {
        fontSize: typography.subtitle,
        fontWeight: typography.weight.bold,
        color: colors.text,
        marginBottom: spacing.md,
    },
    item: {
        backgroundColor: colors.surface,
        borderRadius: radius.md,
        padding: spacing.md,
        marginBottom: spacing.sm,
    },
    baris: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.md,
    },
    teks: {
        flex: 1,
        fontSize: typography.small,
        color: colors.text,
    },
    input: {
        width: 72,
        height: 44,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.divider,
        textAlign: "center",
        fontSize: typography.body,
        color: colors.text,
    },
    inputSalah: {
        borderColor: colors.danger,
    },
    error: {
        fontSize: typography.small,
        color: colors.danger,
        marginTop: spacing.xs,
        textAlign: "right",
    },
    pesan: {
        fontSize: typography.small,
        color: colors.danger,
        textAlign: "center",
        marginVertical: spacing.sm,
    },
    aksi: {
        flexDirection: "row",
        gap: spacing.md,
        marginTop: spacing.md,
        marginBottom: spacing.md,
    },
    tombol: { flex: 1 },
    isi: { paddingHorizontal: spacing.lg },
    heroAtas: {
        position: "absolute",
        left: spacing.lg,
        right: spacing.lg,
    },
    judulTengah: { textAlign: "center" },
});
