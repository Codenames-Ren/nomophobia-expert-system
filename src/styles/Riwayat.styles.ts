import { colors, radius, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";
import { RUANG_BUKA, TINGGI_TOMBOL } from "./FilterDropdown.styles";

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
    kosongFilter: {
        fontSize: typography.small,
        lineHeight: 20,
        color: colors.textSecondary,
        textAlign: "center",
        marginTop: spacing.xl,
    },

    cari: { marginBottom: spacing.md },

    filterRow: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: spacing.md,
        marginBottom: spacing.md,
    },
    filterRowBuka: {
        zIndex: 20,
        height: TINGGI_TOMBOL + RUANG_BUKA,
        marginBottom: spacing.md - RUANG_BUKA,
        pointerEvents: "box-none",
    },

    latar: {
        ...StyleSheet.absoluteFill,
        zIndex: 10,
    },

    reset: {
        flexDirection: "row",
        alignItems: "center",
        alignSelf: "flex-start",
        gap: spacing.xs,
        paddingVertical: spacing.xs,
        paddingHorizontal: spacing.md,
        borderRadius: radius.pill,
        backgroundColor: colors.primarySoft,
        marginBottom: spacing.md,
    },
    resetTeks: {
        fontSize: typography.caption,
        fontWeight: typography.weight.semibold,
        color: colors.primary,
    },
});
