import { hitungCf } from "./cf";
import { kategoriNmpq, skorPerDimensi } from "./nmpq";
import { hitungSugeno } from "./sugeno";
import type { HasilCf, HasilSugeno, JawabanInput, Referensi } from "./types";

export interface HasilPenilaian {
    cf: Omit<HasilCf, "id_hasil_cf" | "id_riwayat">;
    sugeno: Omit<HasilSugeno, "id_hasil_sugeno" | "id_riwayat">;
}

//pembulatan hasil
export function bulatkan(n: number, desimal: number): number {
    const geser = Number(`${n}e${desimal}`);
    return Number(`${Math.round(geser)}e-${desimal}`);
}

export function hitungPenilaian(jawaban: JawabanInput[], ref: Referensi): HasilPenilaian {
    const dimensi = [...ref.dimensi].sort((a, b) => a.id_dimensi - b.id_dimensi);

    const skor = skorPerDimensi(jawaban, ref.items, dimensi);
    const total = skor.reduce((s, v) => s + v, 0);

    //Perhitungan CF dan Fuzzy Secara Parallel
    const cf = hitungCf(jawaban, ref.items, ref.bobot, dimensi);
    const sg = hitungSugeno(skor, dimensi, ref.rules);

    return {
        cf: {
            cf_informasi: bulatkan(cf.perDimensi[0], 6),
            cf_kenyamanan: bulatkan(cf.perDimensi[1], 6),
            cf_komunikasi: bulatkan(cf.perDimensi[2], 6),
            cf_keterhubungan: bulatkan(cf.perDimensi[3], 6),
            cf_akhir: bulatkan(cf.cfAkhir, 6),
            persen_keyakinan: bulatkan(cf.persen, 2),
        },
        sugeno: {
            skor_informasi: skor[0],
            skor_kenyamanan: skor[1],
            skor_komunikasi: skor[2],
            skor_keterhubungan: skor[3],
            skor_total: total,
            level_resmi: kategoriNmpq(total).id,
            output_sugeno: bulatkan(sg.zStar, 2),
            level_sugeno: sg.level,
        },
    };
}
