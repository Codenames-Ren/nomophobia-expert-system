import type { BobotCf, Dimensi, Item, JawabanInput } from "./types";

export interface HasilCf {
    perDimensi: number[];
    cfAkhir: number;
    persen: number;
}

//Rumus konversi likert 1-7 (jawaban - 1 / 6)
export const cfUser = (jawaban: number): number => (jawaban - 1) / 6;

//Rumus CF gabungan : CF1 + CF2 x (1 - CF1)
export function gabungCf(daftar: number[]): number {
    return daftar.reduce((acc, cf) => acc + cf * (1 - acc), 0);
}

export function hitungCf(jawaban: JawabanInput[], items: Item[], bobot: BobotCf[], dimensi: Dimensi[]): HasilCf {
    const pakar = new Map(bobot.map(b => [b.id_item, Number(b.cf_pakar)]));
    const nilai = new Map(jawaban.map(j => [j.id_item, j.nilai]));

    const perDimensi = dimensi.map(d => {
        const cfItem = items
            .filter(i => i.id_dimensi === d.id_dimensi)
            .sort((a, b) => a.id_item - b.id_item)
            .map(i => {
                const p = pakar.get(i.id_item);
                const n = nilai.get(i.id_item);
                if (p === undefined || n === undefined) {
                    throw new Error(`Data item ${i.id_item} tidak lengkap`);
                }

                return p * cfUser(n);
            });

        return gabungCf(cfItem);
    });

    //Setelah dapat 4 CF gabungan perdimensi, kemudian dirata-ratakan
    const cfAkhir = perDimensi.reduce((s, v) => s + v, 0) / perDimensi.length;
    return { perDimensi, cfAkhir, persen: cfAkhir * 100 };
}
