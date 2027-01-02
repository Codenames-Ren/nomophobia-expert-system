import { colors, radius, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const adminStyles = StyleSheet.create({
    isi: { paddingHorizontal: spacing.lg },
    heroAtas: { position: "absolute", left: spacing.lg, right: spacing.lg },
    judulTengah: { textAlign: "center" },
    judul: {
        fontSize: typography.subtitle,
        fontWeight: typography.weight.bold,
        color: colors.text,
        marginBottom: spacing.md,
    },
    item: { backgroundColor: colors.surface, borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.md },
    kepala: { flexDirection: "row", alignItems: "center", gap: spacing.sm, marginBottom: spacing.md },
    bulat: { width: 28, height: 28, borderRadius: radius.pill, alignItems: "center", justifyContent: "center" },
    nomor: { fontSize: typography.small, fontWeight: typography.weight.bold },
    chip: { paddingHorizontal: spacing.sm, paddingVertical: 3, borderRadius: radius.pill },
    chipTeks: { fontSize: typography.small, fontWeight: typography.weight.semibold },
    input: {
        marginLeft: "auto",
        width: 72,
        height: 40,
        paddingVertical: 0,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.divider,
        textAlign: "center",
        fontSize: typography.body,
        color: colors.text,
    },
    inputSalah: { borderColor: colors.danger },
    teks: { fontSize: typography.body, lineHeight: 22, color: colors.text },
    jalur: {
        height: 6,
        borderRadius: radius.pill,
        backgroundColor: colors.divider,
        marginTop: spacing.md,
        overflow: "hidden",
    },
    isiJalur: { height: "100%", borderRadius: radius.pill },
    error: {
        fontSize: typography.small,
        color: colors.danger,
        marginTop: -spacing.sm,
        marginBottom: spacing.sm,
        textAlign: "right",
    },
    pesan: { fontSize: typography.small, color: colors.danger, textAlign: "center", marginVertical: spacing.sm },
    aksi: { flexDirection: "row", gap: spacing.md, marginBottom: spacing.md },
    barBawah: {
        paddingHorizontal: spacing.lg,
        paddingTop: spacing.md,
        backgroundColor: colors.surface,
        borderTopWidth: 1,
        borderTopColor: colors.divider,
    },
    tombol: { flex: 1 },
});

// warna chip per id_dimensi
export const warnaDimensi: Record<number, { latar: string; teks: string }> = {
    1: { latar: "#E3EDFF", teks: "#2456B8" },
    2: { latar: "#DDF5E8", teks: "#1B7A4B" },
    3: { latar: "#FFEFD6", teks: "#9A5B00" },
    4: { latar: "#FCE4F1", teks: colors.primary },
};
