import CatLoader from "@/components/CatLoader";
import FilterDropdown from "@/components/FilterDropdown";
import HistoryRow from "@/components/HistoryRow";
import Pagination from "@/components/Pagination";
import Screen from "@/components/Screen";
import ScreenHeader from "@/components/ScreenHeader";
import SearchBar from "@/components/SearchBar";
import { useBackToHome } from "@/hooks/useBackToHome";
import { fetchRiwayat } from "@/lib/api";
import { formatWaktu } from "@/lib/format";
import type { HasilLengkap } from "@/lib/types";
import { riwayatStyles as s } from "@/styles";
import { colors } from "@/theme";
import { Feather } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, Text, View } from "react-native";

const PER_HALAMAN = 10;
const SEMUA_TANGGAL = "Semua tanggal";

const LEVEL = ["Tidak ada", "Ringan", "Sedang", "Berat"] as const;
type Level = (typeof LEVEL)[number];
type FilterLevel = "Semua" | Level;
const PILIHAN_LEVEL: FilterLevel[] = ["Semua", ...LEVEL];

interface Filter {
    cari: string;
    level: FilterLevel;
    tanggal: string; // label tanggal, atau SEMUA_TANGGAL
}
const FILTER_BAWAAN: Filter = { cari: "", level: "Semua", tanggal: SEMUA_TANGGAL };

type NamaDropdown = "level" | "tanggal";

function bukaTutup(sekarang: NamaDropdown | null, target: NamaDropdown): NamaDropdown | null {
    return sekarang === target ? null : target;
}

function filterAktif(f: Filter): boolean {
    return f.cari.trim() !== "" || f.level !== "Semua" || f.tanggal !== SEMUA_TANGGAL;
}

function cocokLevel(levelResmi: string, level: FilterLevel): boolean {
    return level === "Semua" || levelResmi.includes(`(${level})`);
}

function labelTanggal(iso: string): string {
    return formatWaktu(iso).split(" • ")[0];
}

function saring(data: HasilLengkap[], f: Filter): HasilLengkap[] {
    const kata = f.cari.trim().toLowerCase();
    return data.filter(
        h =>
            (kata === "" || (h.responden.nama ?? "").toLowerCase().includes(kata)) &&
            cocokLevel(h.level_resmi, f.level) &&
            (f.tanggal === SEMUA_TANGGAL || labelTanggal(h.responden.waktu_isi) === f.tanggal),
    );
}

function daftarTanggal(data: HasilLengkap[]): string[] {
    const terbaru = new Map<string, number>();
    for (const h of data) {
        const label = labelTanggal(h.responden.waktu_isi);
        const t = new Date(h.responden.waktu_isi).getTime();
        if (!terbaru.has(label) || t > (terbaru.get(label) as number)) terbaru.set(label, t);
    }
    const urut = [...terbaru.entries()].sort((a, b) => b[1] - a[1]).map(([l]) => l);
    return [SEMUA_TANGGAL, ...urut];
}

function hitungTampilan(data: HasilLengkap[], filter: Filter, page: number) {
    const hasilFilter = saring(data, filter);
    const totalPages = Math.max(1, Math.ceil(hasilFilter.length / PER_HALAMAN));
    const halamanAktif = Math.min(Math.max(1, page), totalPages);
    const baris = hasilFilter.slice((halamanAktif - 1) * PER_HALAMAN, halamanAktif * PER_HALAMAN);
    return { hasilFilter, totalPages, halamanAktif, baris };
}

export default function Riwayat() {
    useBackToHome();
    const router = useRouter();
    const [data, setData] = useState<HasilLengkap[] | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [filter, setFilter] = useState<Filter>(FILTER_BAWAAN);
    const [page, setPage] = useState(1);
    const [terbuka, setTerbuka] = useState<NamaDropdown | null>(null);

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

    if (!data && !error) return <CatLoader message="Memuat riwayat…" />;

    function ubahFilter(perubahan: Partial<Filter>) {
        setFilter(f => ({ ...f, ...perubahan }));
        setPage(1);
    }

    function resetFilter() {
        setFilter(FILTER_BAWAAN);
        setPage(1);
        setTerbuka(null);
    }

    const tampil = data ? hitungTampilan(data, filter, page) : null;
    const halamanAktif = tampil?.halamanAktif ?? 1;

    return (
        <Screen key={halamanAktif}>
            <ScreenHeader title="Riwayat" />

            {error && !data ? (
                <Text style={s.error}>Riwayat belum bisa dimuat: {error}. Periksa koneksi internet Anda.</Text>
            ) : data && data.length === 0 ? (
                <View style={s.kosong}>
                    <Feather name="inbox" size={36} color={colors.caption} />
                    <Text style={s.kosongTeks}>
                        Belum ada pengisian.{"\n"}Isi kuesioner dan hasilnya akan muncul di sini.
                    </Text>
                </View>
            ) : (
                <>
                    <SearchBar
                        style={s.cari}
                        value={filter.cari}
                        onChangeText={t => ubahFilter({ cari: t })}
                        placeholder="Cari nama responden"
                    />

                    {terbuka && (
                        <Pressable
                            style={s.latar}
                            onPress={() => setTerbuka(null)}
                            accessibilityLabel="Tutup pilihan"
                        />
                    )}

                    <View style={[s.filterRow, terbuka && s.filterRowBuka]}>
                        <FilterDropdown
                            label="Level"
                            nilai={filter.level}
                            pilihan={PILIHAN_LEVEL}
                            terbuka={terbuka === "level"}
                            onToggle={() => setTerbuka(t => bukaTutup(t, "level"))}
                            onPilih={p => {
                                ubahFilter({ level: p as FilterLevel });
                                setTerbuka(null);
                            }}
                        />
                        <FilterDropdown
                            nilai={filter.tanggal}
                            pilihan={daftarTanggal(data!)}
                            terbuka={terbuka === "tanggal"}
                            onToggle={() => setTerbuka(t => bukaTutup(t, "tanggal"))}
                            onPilih={p => {
                                ubahFilter({ tanggal: p });
                                setTerbuka(null);
                            }}
                        />
                    </View>

                    {filterAktif(filter) && (
                        <Pressable style={s.reset} onPress={resetFilter} accessibilityRole="button">
                            <Feather name="x" size={14} color={colors.primary} />
                            <Text style={s.resetTeks}>Reset filter</Text>
                        </Pressable>
                    )}

                    <Text style={s.jumlah}>{tampil!.hasilFilter.length} pengisian</Text>

                    {tampil!.hasilFilter.length === 0 ? (
                        <Text style={s.kosongFilter}>Tidak ada pengisian yang cocok dengan filter.</Text>
                    ) : (
                        <View style={s.daftar}>
                            {tampil!.baris.map(h => (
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
                    )}

                    <Pagination
                        halaman={halamanAktif}
                        totalPages={tampil!.totalPages}
                        onPrev={() => setPage(halamanAktif - 1)}
                        onNext={() => setPage(halamanAktif + 1)}
                    />
                </>
            )}
        </Screen>
    );
}
