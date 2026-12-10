import { Feather } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Text, View } from "react-native";

import CatLoader from "@/components/CatLoader";
import HistoryRow from "@/components/HistoryRow";
import Screen from "@/components/Screen";
import ScreenHeader from "@/components/ScreenHeader";
import { fetchRiwayat } from "@/lib/api";
import type { HasilLengkap } from "@/lib/types";
import { riwayatStyles as s } from "@/styles";
import { colors } from "@/theme";

export default function Riwayat() {
    const router = useRouter();
    const [data, setData] = useState<HasilLengkap[] | null>(null);
    const [error, setError] = useState<string | null>(null);

    useFocusEffect(
        useCallback(() => {
            let aktif = true;
            fetchRiwayat()
                .then(d => {
                    if (!aktif) return;
                    setData(d);
                    setError(null);
                })
                .catch(e => {
                    if (aktif) setError(e?.message ?? "Gagal memuat riwayat");
                });
            return () => {
                aktif = false;
            };
        }, []),
    );

    if (!data && !error) return <CatLoader message="Memuat riwayat..." />;

    return (
        <Screen>
            <ScreenHeader title="Riwayat" />

            {error && !data ? (
                <Text style={s.error}>Riwayat belum bisa dimuat: {error}. Periksa koneksi internet Anda.</Text>
            ) : data && data.length === 0 ? (
                <View style={s.kosong}>
                    <Feather name="inbox" size={36} color={colors.caption} />
                    <Text style={s.kosongTeks}>
                        Belum ada pengisian. {"\n"}Isi kuesioner dan hasilnya akan muncul disini.
                    </Text>
                </View>
            ) : (
                <>
                    <Text style={s.jumlah}>{data!.length} pengisian</Text>
                    <View style={s.daftar}>
                        {data!.map(h => (
                            <HistoryRow
                                key={h.id_hasil}
                                data={h}
                                ringkas
                                onPress={() =>
                                    router.push({
                                        pathname: "/hasil",
                                        params: { id: String(h.id_responden) },
                                    })
                                }
                            />
                        ))}
                    </View>
                </>
            )}
        </Screen>
    );
}
