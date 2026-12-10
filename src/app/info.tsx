import InfoCard from "@/components/InfoCard";
import Screen from "@/components/Screen";
import ScreenHeader from "@/components/ScreenHeader";
import { REFERENSI } from "@/constants/referensi";
import { useBackToHome } from "@/hooks/useBackToHome";
import { formatKategori, KATEGORI_NMPQ } from "@/lib/nmpq";
import { infoCardStyles as c, infoStyles as s } from "@/styles";
import { colors, spacing } from "@/theme";
import { Ionicons } from "@expo/vector-icons";
import Constants from "expo-constants";
import { Image } from "expo-image";
import { Text, useWindowDimensions, View } from "react-native";

const RASIO_GAMBAR = 1400 / 1140;
const POTONG_ATAS = 0.235;
const TINGGI_TAMPIL = 0.55;
const VERSI = Constants.expoConfig?.version ?? "1.0,0";

export default function Info() {
    useBackToHome();
    const { width } = useWindowDimensions();
    const lebar = width - spacing.lg * 2;
    const tinggiGambar = lebar * RASIO_GAMBAR;

    return (
        <Screen>
            <ScreenHeader title="Informasi" showBack={false} leftIcon="info" />

            <View style={[s.banner, { height: tinggiGambar * TINGGI_TAMPIL }]}>
                <View style={s.bannerBlend}>
                    <Image
                        source={require("@/assets/images/banner-info.png")}
                        style={{
                            width: lebar,
                            height: tinggiGambar,
                            marginTop: -tinggiGambar * POTONG_ATAS,
                        }}
                        contentFit="cover"
                    />
                </View>
            </View>

            <View style={s.tumpukan}>
                <InfoCard
                    title="Tentang Nomophobia"
                    body="Nomophobia adalah kondisi psikologis berupa kecemasan berlebih saat tidak dapat mengakses ponsel atau jaringan komunikasi. Kondisi ini dapat berdampak pada kesehatan mental, produktivitas, dan kualitas hidup."
                />

                <InfoCard
                    title="Tujuan Aplikasi"
                    icon={<Ionicons name="shield-checkmark-sharp" size={30} color={colors.primary} />}
                    body="Aplikasi ini bertujuan untuk membantu Anda mengetahui tingkat kecenderungan Nomophobia melalui kuesioner yang telah tersandar."
                />

                <InfoCard
                    title="Kategori Resmi NMP-Q"
                    icon={<Ionicons name="shield-checkmark-sharp" size={26} color={colors.primary} />}
                    dropdown={
                        <>
                            {KATEGORI_NMPQ.map(k => (
                                <View key={k.en} style={c.kategoriRow}>
                                    <Text style={c.kategoriNama}>{formatKategori(k)}</Text>
                                    <Text style={c.kategoriSkor}>{k.min === k.max ? k.min : `${k.min}-${k.max}`}</Text>
                                </View>
                            ))}

                            <Text style={c.catatan}>
                                Skor total NMP-Q adalah jumlah dari 20 jawaban (rentang 20-140)
                            </Text>
                        </>
                    }
                />

                <View style={c.card}>
                    <Text style={c.title}>Referensi</Text>
                    {REFERENSI.map(kelompok => (
                        <View key={kelompok.judul} style={s.grup}>
                            <Text style={s.grupJudul}>{kelompok.judul}</Text>
                            {kelompok.daftar.map(r => (
                                <View key={r.sitasi} style={s.refItem}>
                                    <Text style={s.refBullet}>•</Text>
                                    <Text style={s.refTeks}>
                                        <Text style={s.refSitasi}>{r.sitasi}</Text>
                                        {r.keterangan ? ` — ${r.keterangan}` : ""}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    ))}
                </View>
            </View>

            <View style={s.footer}>
                <Text style={s.footerNama}>Nomophobia — Self Assessment</Text>
                <Text style={s.footerVersi}>Versi {VERSI}</Text>
            </View>
        </Screen>
    );
}
