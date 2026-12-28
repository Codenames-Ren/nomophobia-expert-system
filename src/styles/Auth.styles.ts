import { colors, radius, shadows, spacing, typography } from "@/theme";
import { StyleSheet } from "react-native";

export const authStyles = StyleSheet.create({
    layar: {
        paddingHorizontal: 0,
        paddingTop: 0,
    },
    hero: {
        width: "100%",
        overflow: "hidden",
    },
    latarHero: {
        position: "absolute",
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
    },
    blob: {
        position: "absolute",
        borderRadius: radius.pill,
        backgroundColor: colors.primarySoft,
    },
    blobAtas: {
        width: 170,
        height: 170,
        right: -50,
        top: -40,
        opacity: 0.7,
    },
    blobKiri: {
        width: 120,
        height: 120,
        left: -45,
        top: 150,
    },
    blobKanan: {
        width: 130,
        height: 130,
        right: -35,
        bottom: 50,
    },
    heroGambarWrap: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
    },
    heroGambar: {
        width: "100%",
        height: "100%",
    },
    fade: {
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 90,
    },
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
    judulHero: {
        fontSize: typography.title,
        fontWeight: typography.weight.heavy,
        color: colors.text,
    },
    subHero: {
        fontSize: typography.body,
        color: colors.textSecondary,
    },
    kembali: {
        position: "absolute",
        left: spacing.lg,
    },

    // ---- form ----
    kartuForm: {
        marginTop: -30,
        marginHorizontal: spacing.lg,
        padding: spacing.xl,
        borderRadius: radius.xl,
        backgroundColor: colors.surface,
        ...shadows.card,
    },
    judul: {
        fontSize: typography.subtitle,
        fontWeight: typography.weight.bold,
        color: colors.text,
        marginBottom: spacing.lg,
    },
    input: {
        height: 54,
        borderRadius: radius.md,
        borderWidth: 1,
        borderColor: colors.divider,
        backgroundColor: colors.surface,
        paddingHorizontal: spacing.lg,
        fontSize: typography.body,
        color: colors.text,
        marginBottom: spacing.md,
        justifyContent: "center",
    },
    isian: {
        fontSize: typography.body,
        color: colors.text,
    },
    placeholder: {
        fontSize: typography.body,
        color: colors.caption,
    },
    error: {
        color: colors.danger,
        fontSize: typography.small,
        marginBottom: spacing.md,
        textAlign: "center",
    },
    link: {
        color: colors.primary,
        textAlign: "center",
        marginTop: spacing.xl,
    },

    // ---- notifikasi sukses ----
    latarModal: { flex: 1, justifyContent: "center", padding: spacing.xxl, backgroundColor: "rgba(30, 22, 70, 0.45)" },
    kartuSukses: {
        alignItems: "center",
        gap: spacing.sm,
        padding: spacing.xxl,
        borderRadius: radius.xl,
        backgroundColor: colors.surface,
    },
    ikonSukses: {
        width: 64,
        height: 64,
        borderRadius: radius.pill,
        backgroundColor: colors.success,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: spacing.sm,
    },
    judulSukses: {
        fontSize: typography.subtitle,
        fontWeight: typography.weight.bold,
        color: colors.text,
        textAlign: "center",
    },
    pesanSukses: { fontSize: typography.body, color: colors.textSecondary },

    // ---- profile & admin ----
    label: { fontSize: typography.small, color: colors.textSecondary, marginBottom: spacing.xs },
    terkunci: { backgroundColor: colors.primaryTint, color: colors.caption },
    bagian: {
        fontSize: typography.bodyLarge,
        fontWeight: typography.weight.bold,
        color: colors.text,
        marginTop: spacing.xl,
        marginBottom: spacing.md,
    },
    headerAdmin: { flexDirection: "row", alignItems: "center", gap: spacing.md, marginBottom: spacing.xl },
    avatar: {
        width: 44,
        height: 44,
        borderRadius: radius.pill,
        backgroundColor: colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },
    inisial: { color: colors.textOnPrimary, fontSize: typography.bodyLarge, fontWeight: typography.weight.bold },
    sapaan: { flex: 1, fontSize: typography.bodyLarge, fontWeight: typography.weight.semibold, color: colors.text },
    gagal: { flex: 1, justifyContent: "center", padding: spacing.xl },
});
