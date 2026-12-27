import { kategoriNmpq } from "./nmpq";
import type { Dimensi, HasilLengkap, HasilSugeno, LevelNmpq } from "./types";

export type LevelHasil = LevelNmpq;

const DAFTAR_LEVEL: LevelHasil[] = ["Tidak ada", "Ringan", "Sedang", "Berat"];

const MAKNA: Record<LevelHasil, string> = {
    "Tidak ada": "Hasil skriningmu tidak menunjukkan indikasi nomophobia.",
    Ringan: "Hasil skriningmu menunjukkan indikasi nomophobia tingkat ringan — rasa tidak nyaman saat jauh dari smartphone masih sesekali terasa.",
    Sedang: "Hasil skriningmu menunjukkan indikasi nomophobia tingkat sedang — kecemasan saat jauh dari smartphone cukup terasa.",
    Berat: "Hasil skriningmu menunjukkan indikasi nomophobia tingkat berat — kecemasan saat jauh dari smartphone terasa kuat.",
};

const SARAN: Record<LevelHasil, string> = {
    "Tidak ada": "Pertahankan kebiasaan penggunaan smartphone yang seimbang.",
    Ringan: "Sesekali letakkan smartphone saat berkumpul dengan teman dan keluarga atau beristirahat agar tidak semakin ketergantungan gadget.",
    Sedang: "Coba batasi notifikasi yang tidak penting dan tentukan waktu bebas smartphone setiap hari.",
    Berat: "Pertimbangkan mengurangi penggunaan smartphone secara bertahap. Bila kecemasan saat jauh dari smartphone mengganggu aktivitasmu, konsultasikanlah ke psikolog.",
};

const KLAUSE_DIMENSI: Record<string, string> = {
    Informasi: "tidak bisa mengakses informasi",
    Kenyamanan: "kehilangan kemudahan yang diberikan smartphone",
    Komunikasi: "tidak bisa berkomunikasi dengan orang lain",
    Keterhubungan: "terputus dari koneksi dan identitas onlinemu",
};

const TANPA_DIMENSI_MENONJOL = "Keempat dimensimu berada di titik terendah, jadi tidak ada dimensi yang menonjol";

export interface DimensiSkor {
    nama: string;
    skor: number;
    min: number;
    maks: number;
}

export interface MasukanPenjelasan {
    level: LevelHasil;
    persenCf: number;
    zStar: number;
    skorTotal: number;
    dimensi: DimensiSkor[];
}

export interface Penjelasan {
    makna: string;
    angka: string;
    menonjol: string;
    saran: string;
}

export function levelHasil(h: Pick<HasilSugeno, "level_sugeno" | "output_sugeno">): LevelHasil {
    if (DAFTAR_LEVEL.includes(h.level_sugeno)) return h.level_sugeno;
    return kategoriNmpq(Number(h.output_sugeno)).id;
}

export function maknaLevel(level: LevelHasil): string {
    return MAKNA[level];
}

export function dimensiTertinggi(dimensi: DimensiSkor[]) {
    const relatif = dimensi.map(d => (d.skor - d.min) / (d.maks - d.min));
    const tertinggi = Math.max(...relatif);
    return {
        nama: dimensi.filter((_, i) => relatif[i] === tertinggi).map(d => d.nama),
        tertinggi,
    };
}

function gabungNama(nama: string[]): string {
    if (nama.length <= 2) return nama.join(" dan ");
    return `${nama.slice(0, -1).join(", ")}, dan ${nama[nama.length - 1]}`;
}

function gabungKlausa(nama: string[]): string {
    const k = nama.map(n => `saat ${KLAUSE_DIMENSI[n] ?? `pada dimensi ${n}`}`);
    if (k.length <= 2) return k.join(" dan ");
    return `${k.slice(0, -1).join(", ")}, dan ${k[k.length - 1]}`;
}

export function masukanDariHasil(h: HasilLengkap, dimensi: Dimensi[]): MasukanPenjelasan {
    const urut = [...dimensi].sort((a, b) => a.id_dimensi - b.id_dimensi);
    const sg = h.hasil_sugeno;
    const skor = [sg.skor_informasi, sg.skor_kenyamanan, sg.skor_komunikasi, sg.skor_keterhubungan];
    return {
        level: levelHasil(sg),
        persenCf: Number(h.hasil_cf.persen_keyakinan),
        zStar: Number(sg.output_sugeno),
        skorTotal: Number(sg.skor_total),
        dimensi: urut.map((d, i) => ({
            nama: d.nama_dimensi,
            skor: Number(skor[i]),
            min: Number(d.skor_min),
            maks: Number(d.skor_maks),
        })),
    };
}

export function buatPenjelasan(m: MasukanPenjelasan): Penjelasan {
    const cf = m.persenCf.toFixed(2);
    const z = m.zStar.toFixed(2);

    const kalimatCf =
        m.persenCf === 0
            ? `Sistem tidak menemukan indikasi yang meyakinkan (${cf}%).`
            : `Sistem meyakini indikasi ini sebesar (${cf}%).`;

    const angka = `${kalimatCf} Skor keparahanmu ${z} poin. Angka ini merupakan nilai yang dibaca dari profil jawaban kuesionermu untuk mengukur level keparahan nomophobiamu, jadi angkanya bisa berbeda dari skor total resmi diatas.`;

    const { nama, tertinggi } = dimensiTertinggi(m.dimensi);
    const menonjol =
        tertinggi === 0
            ? TANPA_DIMENSI_MENONJOL
            : `Dimensi yang paling menonjol adalah ${gabungNama(nama)} — kecemasanmu paling terasa ${gabungKlausa(nama)}.`;

    return { makna: MAKNA[m.level], angka, menonjol, saran: SARAN[m.level] };
}
