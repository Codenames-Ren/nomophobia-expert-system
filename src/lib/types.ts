export type KelasFuzzy = "Rendah" | "Sedang" | "Tinggi";

export type Role = "responden" | "admin";
export type LevelNmpq = "Tidak ada" | "Ringan" | "Sedang" | "Berat";

export interface Pengguna {
    id: string;
    nama_lengkap: string;
    email: string;
    role: Role;
    tanggal_lahir: string | null;
    dibuat_pada: string;
}

export interface Dimensi {
    id_dimensi: number;
    nama_dimensi: string;
    skor_min: number;
    skor_sedang: number;
    skor_maks: number;
}

export interface Item {
    id_item: number;
    id_dimensi: number;
    teks_inggris: string;
    teks_indonesia: string;
}

export interface BobotCf {
    id_bobot_cf: number;
    id_item: number;
    cf_pakar: number;
}

export interface BobotPakar extends BobotCf {
    item: Pick<Item, "id_dimensi" | "teks_indonesia"> & { dimensi: Pick<Dimensi, "nama_dimensi"> };
}

export interface DetailRuleSugeno {
    id_rule: number;
    id_dimensi: number;
    himpunan_fuzzy: KelasFuzzy;
}

export interface RuleSugeno {
    id_rule: number;
    nilai_z: number;
    level: LevelNmpq;
    detail_rule_sugeno: DetailRuleSugeno[];
}

export interface RiwayatPengisian {
    id_riwayat: number;
    id_pengguna: string;
    waktu_pengisian: string;
}

export interface JawabanResponden {
    id_riwayat: number;
    id_item: number;
    nilai: number;
}

export interface DetailJawaban extends JawabanResponden {
    item: Pick<Item, "id_dimensi" | "teks_indonesia">;
}

export interface HasilCf {
    id_hasil_cf: number;
    id_riwayat: number;
    cf_informasi: number;
    cf_kenyamanan: number;
    cf_komunikasi: number;
    cf_keterhubungan: number;
    cf_akhir: number;
    persen_keyakinan: number;
}

export interface HasilSugeno {
    id_hasil_sugeno: number;
    id_riwayat: number;
    skor_informasi: number;
    skor_kenyamanan: number;
    skor_komunikasi: number;
    skor_keterhubungan: number;
    skor_total: number;
    level_resmi: LevelNmpq;
    output_sugeno: number;
    level_sugeno: LevelNmpq;
}

// riwayat_pengisian beserta kedua hasilnya
export interface HasilLengkap extends RiwayatPengisian {
    hasil_cf: HasilCf;
    hasil_sugeno: HasilSugeno;
    pengguna: Pick<Pengguna, "nama_lengkap">;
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
