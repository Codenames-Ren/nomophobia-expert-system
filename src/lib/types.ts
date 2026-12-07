export type KelasFuzzy = "Rendah" | "Sedang" | "Tinggi";

export interface Dimensi {
    id_dimensi: number;
    nama_dimensi: string;
    jumlah_item: number;
    skor_min: number;
    skor_maks: number;
    titik_tengah_rendah: number;
    titik_tengah_sedang: number;
    titik_tengah_tinggi: number;
}

export interface Item {
    id_item: number;
    id_dimensi: number;
    teks_inggris: string;
    teks_indonesia: string;
}

export interface BobotCf {
    id_item: number;
    cf_pakar: number;
}

export interface RuleSugeno {
    id_rule: number;
    kelas_informasi: KelasFuzzy;
    kelas_kenyamanan: KelasFuzzy;
    kelas_komunikasi: KelasFuzzy;
    kelas_keterhubungan: KelasFuzzy;
    z: number;
    level_bacaan: string;
}

export interface Responden {
    id_responden: number;
    nama: string | null;
    waktu_isi: string;
}

export interface Jawaban {
    id_jawaban: number;
    id_responden: number;
    id_item: number;
    nilai: number;
}

export interface Hasil {
    id_hasil: number;
    id_responden: number;
    skor_informasi: number;
    skor_kenyamanan: number;
    skor_komunikasi: number;
    skor_keterhubungan: number;
    skor_total: number;
    level_resmi: string;
    cf_informasi: number;
    cf_kenyamanan: number;
    cf_komunikasi: number;
    cf_keterhubungan: number;
    cf_akhir: number;
    persen_keyakinan: number;
    output_sugeno: number;
    level_sugeno: string;
    waktu_hitung: string;
}

// Join table dari table hasil sama Responden
export interface HasilLengkap extends Hasil {
    responden: Pick<Responden, "nama" | "waktu_isi">;
}

export interface Referensi {
    dimensi: Dimensi[];
    items: Item[];
    bobot: BobotCf[];
    rules: RuleSugeno[];
}

export interface JawabanInput {
    id_item: number;
    nilai: number;
}
