/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

interface ContentSection {
  title: string;
  content: string;
  image?: string;
}

export interface ClinicalModule {
  id: string;
  title: string;
  sections: ContentSection[];
}

export const MODULES_DATA: Record<string, ClinicalModule> = {
  'anamnesis': {
    id: 'anamnesis',
    title: 'Anamnesis (History Taking)',
    sections: [
      {
        title: 'Trias Klasik Meningitis',
        content: 'Fokuskan penggalian riwayat pada **Trias Meningitis**: Demam, Nyeri Kepala (Chepalgia), dan Penurunan Kesadaran. Perhatikan gejala penyerta seperti fotofobia, mual/muntah proyektil, dan riwayat infeksi sekitar (otitis media, sinusitis).',
      },
      {
        title: 'Red Flags',
        content: 'Tanyakan mengenai riwayat imunokompromais (HIV, DM, keganasan), defisit neurologis fokal akut, kejang, dan riwayat trauma kepala/operasi bedah saraf baru-baru ini.',
      }
    ]
  },
  'pemeriksaan': {
    id: 'pemeriksaan',
    title: 'Pemeriksaan Fisik Meningeal Signs',
    sections: [
      {
        title: '1. Kaku Kuduk (Nuchal Rigidity)',
        content: 'Pasien berbaring terlentang tanpa bantal. Pastikan tidak ada trauma servikal. Letakkan kedua tangan pemeriksa di bawah kepala pasien dan tekuk leher ke depan (fleksi). Penilaian: Terdapat tahanan yang kuat dan dagu tidak dapat menyentuh dada.',
        image: 'https://images.unsplash.com/photo-1579154235828-40198282c0b6?q=80&w=1000&auto=format&fit=crop'
      },
      {
        title: '2. Brudzinski I (Neck Sign)',
        content: 'Dilakukan bersamaan dengan Kaku Kuduk. Saat leher difleksikan secara tiba-tiba, amati pergerakan kedua tungkai bawah. Penilaian: Positif jika terjadi fleksi involunter pada sendi panggul (hip) dan lutut (knee) secara bilateral.',
        image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=1000&auto=format&fit=crop'
      },
      {
        title: '3. Kernig Sign',
        content: 'Pasien terlentang. Fleksikan paha pasien pada sendi panggul (90°), lalu ekstensikan perlahan pada persendian lutut. Penilaian: Positif jika terdapat rasa sakit yang membatasi ekstensi (biasanya pada sudut kurang dari 135°) akibat spasme otot hamstring.',
        image: 'https://images.unsplash.com/photo-1571019623119-f0624021237e?q=80&w=1000&auto=format&fit=crop'
      },
      {
        title: '4. Brudzinski II (Contralateral Leg Sign)',
        content: 'Pasien terlentang. Fleksikan secara maksimal tungkai bawah pada sendi lutut dan panggul di satu sisi. Penilaian: Positif bila terjadi fleksi pada tungkai sisi yang kontra-lateral.',
        image: 'https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?q=80&w=1000&auto=format&fit=crop'
      },
      {
        title: '5. Brudzinski III (Cheek Sign)',
        content: 'Tekan pada os zigomatikum (tulang pipi) kanan dan kiri menggunakan ibu jari. Penilaian: Positif bila terjadi fleksi involunter pada ekstremitas superior (lengan).',
      },
      {
        title: '6. Brudzinski IV (Symphysis Pubis Sign)',
        content: 'Tekan daerah simfisis pubis menggunakan tangan pemeriksa. Penilaian: Positif jika terjadi fleksi pada kedua tungkai bagian bawah.',
      }
    ]
  },
  'diagnosis': {
    id: 'diagnosis',
    title: 'Penunjang & Diagnosis',
    sections: [
      {
        title: 'Pungsi Lumbal (Lumbar Puncture)',
        content: 'Merupakan baku emas. Analisis cairan serebrospinal (LCS) meliputi pembukaan tekanan, warna, hitung sel, kadar protein, dan glukosa. Waspadai kontraindikasi seperti tanda peningkatan TIK (Lakukan CT-Scan/MRI kepala profilaksis jika perlu).',
      },
      {
        title: 'Interpretasi LCS Dasar',
        content: '- **Bakteri**: Purulen, neutrofil dominan, glukosa rendah, protein tinggi.\n- **Virus**: Jernih, limfosit dominan, glukosa normal, protein normal/sedikit naik.\n- **TB/Fungi**: Xantokromik/jernih, sel mononuklear, glukosa sangat rendah.',
      }
    ]
  },
  'tatalaksana': {
    id: 'tatalaksana',
    title: 'Tatalaksana Umum',
    sections: [
      {
        title: 'Manajemen Empiris',
        content: 'Jangan tunda pemberian antibiotik (dan asiklovir jika curiga HSV-encephalitis) sambil menunggu hasil kultur/pungsi lumbal jika dicurigai meningitis bakterial akut. Pemberian Kortikosteroid (Deksametason) diberikan SEBELUM atau BERSAMAAN dengan dosis pertama antibiotik untuk mengurangi respon inflamasi.',
      }
    ]
  }
};
