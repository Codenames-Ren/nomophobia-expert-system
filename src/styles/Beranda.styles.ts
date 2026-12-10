import { colors, radius, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const berandaStyles = StyleSheet.create({
    // ---- hero ----
    hero: {
        width: "100%",
        overflow: "hidden",
        isolation: "isolate",
    },
    blob: {
        position: "absolute",
        borderRadius: radius.pill,
        backgroundColor: colors.primarySoft,
    },
    blobAtas: { width: 170, height: 170, right: -50, top: -40, opacity: 0.7 },
    blobKiri: { width: 120, height: 120, left: -45, top: 190 },
    blobKanan: { width: 130, height: 130, right: -35, bottom: 70 },
    gambarWrap: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        mixBlendMode: "multiply",
    },
    gambar: { width: "100%", height: "100%" },
    fade: { position: "absolute", left: 0, right: 0, bottom: 0, height: 90 },
    judulRow: {
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: spacing.md,
    },
    judul: {
        fontSize: typography.title,
        fontWeight: typography.weight.heavy,
        color: colors.text,
    },
    subjudul: {
        fontSize: typography.bodyLarge,
        color: colors.textSecondary,
    },

    // ---- tombol utama ----
    ctaWrap: {
        marginTop: -30,
        paddingHorizontal: spacing.xxl,
        zIndex: 2,
    },

    // ---- riwayat terbaru ----
    section: { paddingHorizontal: spacing.lg, marginTop: spacing.xl },
    sectionHead: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: spacing.md,
    },
    sectionTitleRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: spacing.sm,
    },
    sectionTitle: {
        fontSize: typography.body,
        fontWeight: typography.weight.bold,
        color: colors.text,
    },
    lihat: { flexDirection: "row", alignItems: "center", gap: 2 },
    lihatText: {
        fontSize: typography.small,
        fontWeight: typography.weight.semibold,
        color: colors.primary,
    },
    info: {
        fontSize: typography.small,
        lineHeight: 20,
        color: colors.textSecondary,
    },
    daftar: { gap: spacing.md },
});
