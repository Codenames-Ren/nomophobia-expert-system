import type { Dimensi, Item, JawabanInput, LevelNmpq } from "./types";

export interface KategoriNmpq {
    en: string;
    id: LevelNmpq;
    min: number;
    max: number;
}

export const KATEGORI_NMPQ: KategoriNmpq[] = [
    { en: "Absence", id: "Tidak ada", min: 20, max: 20 },
    { en: "Mild", id: "Ringan", min: 21, max: 59 },
    { en: "Moderate", id: "Sedang", min: 60, max: 99 },
    { en: "Severe", id: "Berat", min: 100, max: 140 },
];

export function kategoriNmpq(skor: number): KategoriNmpq {
    const s = Math.round(skor * 100) / 100;
    if (s <= 20) return KATEGORI_NMPQ[0];
    if (s < 60) return KATEGORI_NMPQ[1];
    if (s < 100) return KATEGORI_NMPQ[2];
    return KATEGORI_NMPQ[3];
}

export function formatKategori(k: KategoriNmpq): string {
    return `${k.en} (${k.id})`;
}

//Jumlah nilai jawaban per dimensi. Hasilnya array sesuai urutan dimensinya di kuesioner
export function skorPerDimensi(jawaban: JawabanInput[], items: Item[], dimensi: Dimensi[]): number[] {
    const nilai = new Map(jawaban.map(j => [j.id_item, j.nilai]));
    return dimensi.map(d =>
        items.filter(i => i.id_dimensi === d.id_dimensi).reduce((total, i) => total + (nilai.get(i.id_item) ?? 0), 0),
    );
}
