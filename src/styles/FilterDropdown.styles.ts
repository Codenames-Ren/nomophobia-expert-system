import { colors, radius, shadows, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const TINGGI_TOMBOL = 44;
export const JARAK_DAFTAR = 4;
export const ITEM_TINGGI = 44;
export const TINGGI_DAFTAR_MAKS = 220;
export const RUANG_BUKA = JARAK_DAFTAR + TINGGI_DAFTAR_MAKS;
export const JARAK_JEJAK = 4;
export const THUMB_MIN = 24;

export const filterDropdownStyles = StyleSheet.create({
    wrapper: { flex: 1, position: "relative", zIndex: 1 },

    wrapperBuka: {
        zIndex: 20,
        height: TINGGI_TOMBOL + RUANG_BUKA,
        marginBottom: -RUANG_BUKA,
        pointerEvents: "box-none",
    },

    tombol: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: spacing.sm,
        height: TINGGI_TOMBOL,
        paddingHorizontal: spacing.md,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.divider,
        backgroundColor: colors.surface,
    },
    tombolBuka: { borderColor: colors.primary },
    teks: {
        flex: 1,
        fontSize: typography.small,
        fontWeight: typography.weight.semibold,
        color: colors.text,
    },

    daftar: {
        position: "absolute",
        top: TINGGI_TOMBOL + JARAK_DAFTAR,
        left: 0,
        right: 0,
        zIndex: 30,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.divider,
        backgroundColor: colors.surface,
        ...shadows.card,
        elevation: 12,
    },
    daftarIsi: {
        flex: 1,
        borderRadius: radius.md - 1,
        overflow: "hidden",
    },
    // scrollbar buatan sendiri supaya match sama tema
    thumb: {
        position: "absolute",
        top: JARAK_JEJAK,
        right: 3,
        width: 4,
        borderRadius: radius.pill,
        backgroundColor: colors.primary,
        pointerEvents: "none",
    },
    item: {
        height: ITEM_TINGGI,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingLeft: spacing.md,
        paddingRight: spacing.lg,
    },
    itemAktif: { backgroundColor: colors.primaryTint },
    itemTeks: { fontSize: typography.small, color: colors.textSecondary },
    itemTeksAktif: {
        color: colors.text,
        fontWeight: typography.weight.semibold,
    },
});
