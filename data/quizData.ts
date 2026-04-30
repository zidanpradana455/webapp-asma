/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import { QuizQuestion } from '../types';

export const PRE_TEST_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'Tanda rangsang meningeal yang paling awal dan umum muncul pada meningitis adalah?',
    options: ['Brudzinski I', 'Brudzinski II', 'Kernig Sign', 'Kaku Kuduk (Nuchal Rigidity)'],
    correctAnswer: 3,
    explanation: 'Kaku kuduk biasanya adalah tanda pertama dan palng sensitif dari iritasi meningeal akibat inflamasi selaput selaput otak.'
  },
  {
    id: 'q2',
    question: 'Bagaimana cara melakukan pemeriksaan Brudzinski I (Neck Sign)?',
    options: [
      'Fleksi pasif leher pasien, amati fleksi involunter pada panggul dan lutut',
      'Ekstensi lutut maksimal saat panggul difleksikan 90 derajat',
      'Tekanan pada pipi (os zigomatikum)',
      'Tekanan pada simfisis pubis'
    ],
    correctAnswer: 0,
    explanation: 'Brudzinski I dilakukan dengan fleksi leher secara pasif, yang akan memicu refleks fleksi pada kedua tungkai bawah.'
  },
  {
    id: 'q3',
    question: 'Pada pemeriksaan Kernig sign, sudut panggul (hip) diposisikan pada?',
    options: ['Ekstensi 0 derajat', 'Fleksi 45 derajat', 'Fleksi 90 derajat', 'Fleksi 120 derajat'],
    correctAnswer: 2,
    explanation: 'Pada manuver Kernig, pasien supine. Paha (hip) difleksikan 90 derajat, lalu lutut di-ekstensikan perlahan.'
  },
  {
    id: 'q4',
    question: 'Pemeriksaan Brudzinski II juga dikenal dengan nama?',
    options: ['Cheek Sign', 'Symphysis Pubis Sign', 'Contralateral Leg Sign', 'Neck Sign'],
    correctAnswer: 2,
    explanation: 'Brudzinski II (Contralateral Leg Sign) dievaluasi dengan men-fleksikan salah satu tungkai di panggul dan lutut, jika tungkai sisi lainnya ikut fleksi secara involunter, maka positif.'
  },
  {
    id: 'q5',
    question: 'Kontraindikasi absolut dari manuver fleksi leher (Kaku Kuduk) adalah?',
    options: ['Fever (Demam)', 'Kecurigaan trauma servikal (fraktur tulang leher)', 'Sakit kepala', 'Fotofobia'],
    correctAnswer: 1,
    explanation: 'Kaku kuduk (dan Brudzinski I) dilarang jika ada trauma servikal karena manipulasi leher dapat mencederai korda spinalis.'
  },
  {
    id: 'q6',
    question: 'Nyeri yang membatasi ekstensi lutut pada sudut < 135 derajat disebut sebagai positif?',
    options: ['Brudzinski I', 'Brudzinski III', 'Kernig Sign', 'Lasegue Sign'],
    correctAnswer: 2,
    explanation: 'Kernig Sign positif ditandai dengan nyeri dan tahanan saat mengekstensikan lutut. Sudut ekstensi tidak dapat melebihi 135 derajat.'
  },
  {
    id: 'q7',
    question: 'Menekan os zigomatikum (pipi) yang memicu fleksi extremitas atas disebut tanda?',
    options: ['Brudzinski I', 'Brudzinski II', 'Brudzinski III (Cheek Sign)', 'Brudzinski IV'],
    correctAnswer: 2,
    explanation: 'Brudzinski III juga disebut Cheek Sign, distimulasi dengan menekan kedua os zigomatikum.'
  },
  {
    id: 'q8',
    question: 'Salah satu trias meningitis yang klasik selain Kaku Kuduk dan Perubahan Status Mental adalah?',
    options: ['Hemiparesis', 'Demam (Fever)', 'Kejang', 'Diplopia'],
    correctAnswer: 1,
    explanation: 'Trias meningitis klasik adalah Demam, Nyeri Kepala / Kaku Kuduk, dan Penurunan Kesadaran.'
  },
  {
    id: 'q9',
    question: 'Brudzinski IV didapatkan dengan cara memberikan tekanan pada?',
    options: ['Symphysis pubis', 'Patella', 'Sternum', 'Processus mastoideus'],
    correctAnswer: 0,
    explanation: 'Brudzinski IV dipicu dengan menekan area symphysis pubis, yang menyebabkan dorongan fleksi pada lutut dan pinggul.'
  },
  {
    id: 'q10',
    question: 'Sensitivitas dan Spesifisitas tanda Kernig dan Brudzinski secara umum bernilai?',
    options: ['Sensitivitas Tinggi, Spesifisitas Tinggi', 'Sensitivitas Rendah, Spesifisitas Tinggi', 'Sensitivitas Tinggi, Spesifisitas Rendah', 'Keduanya sangat rendah'],
    correctAnswer: 1,
    explanation: 'Berbagai literatur menyebutkan tanda Kernig dan Brudzinski memiliki sensitivitas yang rendah (5-30%) namun spesifisitas yang sangat tinggi (mencapai 95%).'
  }
];

export const POST_TEST_QUESTIONS: QuizQuestion[] = [...PRE_TEST_QUESTIONS].reverse(); // simplified for now
