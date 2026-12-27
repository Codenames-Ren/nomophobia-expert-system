import { kategoriNmpq } from "./nmpq";
import type { Dimensi, KelasFuzzy, LevelNmpq, RuleSugeno } from "./types";

export type Keanggotaan = Record<KelasFuzzy, number>;

//Curva yang dipakai Rendah: Linear Turun, Sedang: Segitiga, Tinggi: Linear Naik.
export function fuzzifikasi(x: number, a: number, b: number, c: number): Keanggotaan {
    const rendah = x <= a ? 1 : x < b ? (b - x) / (b - a) : 0;
    const sedang = x <= a || x >= c ? 0 : x <= b ? (x - a) / (b - a) : (c - x) / (c - b);
    const tinggi = x <= b ? 0 : x < c ? (x - b) / (c - b) : 1;

    return { Rendah: rendah, Sedang: sedang, Tinggi: tinggi };
}

export interface RuleAktif {
    id_rule: number;
    alpha: number;
    z: number;
}

export interface HasilSugeno {
    zStar: number;
    sigmaAlpha: number;
    sigmaAlphaZ: number;
    aktif: RuleAktif[];
    level: LevelNmpq;
}

export function hitungSugeno(skor: number[], dimensi: Dimensi[], rules: RuleSugeno[]): HasilSugeno {
    //Fuzzifikasi tiap dimensi
    const mu = dimensi.map((d, i) =>
        fuzzifikasi(skor[i], Number(d.skor_min), Number(d.skor_sedang), Number(d.skor_maks)),
    );

    //Tahap inferensi
    const aktif: RuleAktif[] = [];
    for (const r of rules) {
        const kelas = new Map(r.detail_rule_sugeno.map(x => [x.id_dimensi, x.himpunan_fuzzy]));
        const alpha = Math.min(
            ...dimensi.map((d, i) => {
                const k = kelas.get(d.id_dimensi);
                if (!k) throw new Error(`Rule ${r.id_rule} tidak lengkap`);
                return mu[i][k];
            }),
        );
        if (alpha > 0) aktif.push({ id_rule: r.id_rule, alpha, z: Number(r.nilai_z) });
    }

    //Tahap Deffuzifikasi dengan rumus rata-rata terbobot
    const sigmaAlpha = aktif.reduce((s, r) => s + r.alpha, 0);
    const sigmaAlphaZ = aktif.reduce((s, r) => s + r.alpha * r.z, 0);

    if (sigmaAlpha === 0) throw new Error("Tidak ada rule sugeno yang aktif");

    const zStar = sigmaAlphaZ / sigmaAlpha;

    //Hasil
    return {
        zStar,
        sigmaAlpha,
        sigmaAlphaZ,
        aktif,
        level: kategoriNmpq(zStar).id,
    };
}
