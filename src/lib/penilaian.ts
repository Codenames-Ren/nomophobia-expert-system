import { hitungCf } from "./cf";
import { formatKategori, kategoriNmpq, skorPerDimensi } from "./nmpq";
import { hitungSugeno } from "./sugeno";
import type { Hasil, JawabanInput, Referensi } from "./types";

export type HasilRow = Omit<Hasil, "id_hasil" | "id_responden" | "waktu_hitung">;

//pembulatan hasil
export function bulatkan(n: number, desimal: number): number {
    const geser = Number(`${n}e${desimal}`);
    return Number(`${Math.round(geser)}e-${desimal}`);
}

export function hitungPenilaian(jawaban: JawabanInput[], ref: Referensi): HasilRow {
    const dimensi = [...ref.dimensi].sort((a, b) => a.id_dimensi - b.id_dimensi);

    const skor = skorPerDimensi(jawaban, ref.items, dimensi);
    const total = skor.reduce((s, v) => s + v, 0);

    //Perhitungan CF dan Fuzzy Secara Parallel
    const cf = hitungCf(jawaban, ref.items, ref.bobot, dimensi);
    const sg = hitungSugeno(skor, dimensi, ref.rules);

    return {
        skor_informasi: skor[0],
        skor_kenyamanan: skor[1],
        skor_komunikasi: skor[2],
        skor_keterhubungan: skor[3],
        skor_total: total,
        level_resmi: formatKategori(kategoriNmpq(total)),

        cf_informasi: bulatkan(cf.perDimensi[0], 3),
        cf_kenyamanan: bulatkan(cf.perDimensi[1], 3),
        cf_komunikasi: bulatkan(cf.perDimensi[2], 3),
        cf_keterhubungan: bulatkan(cf.perDimensi[3], 3),
        cf_akhir: bulatkan(cf.cfAkhir, 3),

        persen_keyakinan: bulatkan(cf.persen, 2),

        output_sugeno: bulatkan(sg.zStar, 2),
        level_sugeno: sg.level,
    };
}
