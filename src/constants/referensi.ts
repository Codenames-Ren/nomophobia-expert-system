export interface EntriReferensi {
    sitasi: string;
    keterangan?: string;
}

export interface KelompokReferensi {
    judul: string;
    daftar: EntriReferensi[];
}

export const REFERENSI: KelompokReferensi[] = [
    {
        judul: "Instrumen",
        daftar: [
            {
                sitasi: "Yildirim & Correia (2015)",
                keterangan: "Computers in Human Behavior — kuesioner NMP-Q",
            },
            {
                sitasi: "Muthmainnah et al. (2025)",
                keterangan: "Acta Psychologica — validasi NMP-Q Indonesia",
            },
        ],
    },
    {
        judul: "Certainty Factor",
        daftar: [
            {
                sitasi: "Saddhono et al. (2020)",
                keterangan: "Sumber nilai CF pakar yang dipakai aplikasi",
            },
            { sitasi: "Aziz et al. (2021)" },
            { sitasi: "Junaidi et al. (2021)" },
            { sitasi: "Sari et al. (2020)" },
        ],
    },
    {
        judul: "Fuzzy Sugeno",
        daftar: [
            { sitasi: "Daffa & Sriani (2023)" },
            { sitasi: "Meng & Zhang (2020)" },
            { sitasi: "Kumar et al. (2022)" },
            { sitasi: "Kodipalli & Devi (2023)" },
        ],
    },
];
