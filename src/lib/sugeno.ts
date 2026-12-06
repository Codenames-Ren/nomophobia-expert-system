import { kategoriNmpq } from "./nmpq";
import type { Dimensi, KelasFuzzy, RuleSugeno } from "./types";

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
    level: string;
}

export function hitungSugeno(skor: number[], dimensi: Dimensi[], rules: RuleSugeno[]): HasilSugeno {
    //Fuzzifikasi tiap dimensi
    const mu = dimensi.map((d, i) =>
        fuzzifikasi(
            skor[i],
            Number(d.titik_tengah_rendah),
            Number(d.titik_tengah_sedang),
            Number(d.titik_tengah_tinggi),
        ),
    );

    //Tahap inferensi
    const aktif: RuleAktif[] = [];
    for (const r of rules) {
        const alpha = Math.min(
            mu[0][r.kelas_informasi],
            mu[1][r.kelas_kenyamanan],
            mu[2][r.kelas_komunikasi],
            mu[3][r.kelas_keterhubungan],
        );
        if (alpha > 0) aktif.push({ id_rule: r.id_rule, alpha, z: Number(r.z) });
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
