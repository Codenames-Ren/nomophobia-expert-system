import AppLogo from "@/components/AppLogo";
import HistoryRow from "@/components/HistoryRow";
import PrimaryButton from "@/components/PrimaryButton";
import { useDoubleBackExit } from "@/hooks/useDoubleBackExit";
import { fetchRiwayat } from "@/lib/api";
import type { HasilLengkap } from "@/lib/types";
import { berandaStyles as s } from "@/styles";
import { colors, spacing } from "@/theme";
import { Feather, Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TINGGI_HERO = 410;
const TINGGI_JUDUL = 96;

export default function Beranda() {
    useDoubleBackExit();
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const [terbaru, setTerbaru] = useState<HasilLengkap[]>([]);
    const [status, setStatus] = useState<"loading" | "ok" | "error">("loading");

    useFocusEffect(
        useCallback(() => {
            let aktif = true;
            fetchRiwayat(3)
                .then(d => {
                    if (!aktif) return;
                    setTerbaru(d);
                    setStatus("ok");
                })
                .catch(() => aktif && setStatus("error"));
            return () => {
                aktif = false;
            };
        }, []),
    );

    return (
        <ScrollView
            style={{ flex: 1, backgroundColor: colors.background }}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: spacing.navClearance }}
        >
            {/* Hero section (gambar)*/}
            <View style={[s.hero, { height: insets.top + TINGGI_HERO }]}>
                <LinearGradient
                    colors={[colors.primarySoft, colors.background]}
                    style={{ position: "absolute", top: 0, bottom: 0, left: 0, right: 0 }}
                />

                <View style={[s.blob, s.blobAtas]} />
                <View style={[s.blob, s.blobKiri]} />
                <View style={[s.blob, s.blobKanan]} />

                <View style={[s.gambarWrap, { top: insets.top + TINGGI_JUDUL }]}>
                    <Image
                        source={require("@/assets/images/girl.png")}
                        style={s.gambar}
                        contentFit="cover"
                        contentPosition={{ top: 0, left: "78%" }}
                    />
                </View>

                <LinearGradient
                    pointerEvents="none"
                    colors={["rgba(245, 242, 255, 0)", colors.background]}
                    style={s.fade}
                />

                <View style={[s.judulRow, { paddingTop: insets.top + spacing.md }]}>
                    <AppLogo size={88} />
                    <View>
                        <Text style={s.judul}>Nomophobia</Text>
                        <Text style={s.subjudul}>Self Assessment</Text>
                    </View>
                </View>
            </View>

            {/* Primary Button*/}
            <View style={s.ctaWrap}>
                <PrimaryButton
                    label="Mulai Kuesioner"
                    icon="chevron-right"
                    leftAdornment={<Ionicons name="play" size={18} color={colors.textOnPrimary} />}
                    onPress={() => router.push("/kuesioner")}
                />
            </View>

            {/* History pengisian */}
            <View style={s.section}>
                <View style={s.sectionHead}>
                    <View style={s.sectionTitleRow}>
                        <Feather name="clock" size={18} color={colors.primary} />
                        <Text style={s.sectionTitle}>Riwayat Pengisian Terbaru</Text>
                    </View>
                    <Pressable style={s.lihat} hitSlop={8} onPress={() => router.push("/riwayat")}>
                        <Text style={s.lihatText}>Lihat Semua</Text>
                        <Feather name="chevron-right" size={14} color={colors.primary} />
                    </Pressable>
                </View>

                {status === "ok" && terbaru.length > 0 ? (
                    <View style={s.daftar}>
                        {terbaru.map(h => (
                            <HistoryRow
                                key={h.id_hasil}
                                data={h}
                                waktuDulu
                                onPress={() =>
                                    router.push({
                                        pathname: "/hasil",
                                        params: { id: String(h.id_responden) },
                                    })
                                }
                            />
                        ))}
                    </View>
                ) : (
                    <Text style={s.info}>
                        {status === "loading"
                            ? "Memuat riwayat…"
                            : status === "error"
                              ? "Riwayat belum bisa dimuat. Periksa koneksi internet Anda."
                              : "Belum ada pengisian. Tekan Mulai Kuesioner untuk memulai."}
                    </Text>
                )}
            </View>
        </ScrollView>
    );
}
