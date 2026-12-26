import imgCendrawasih from '../assets/figma/dd69b1349ca005fd.png'
import imgTifaHonai from '../assets/figma/0be6a58f35c4c911.png'
import imgAsmat from '../assets/figma/6d02c59fb20fca43.png'
import imgKomoro from '../assets/figma/17d097c62046e614.png'
import imgPilihanCendrawasih2 from '../assets/figma/5661b0a45e69d897.png'

export const BATIK_CATALOG = [
  {
    id: 'cendrawasih',
    tryOnKey: 'cendrawasih',
    indexLabel: '01',
    name: 'Cendrawasih',
    shortName: 'Cendrawasih',
    inspiration: 'Burung cenderawasih',
    tagline: 'Burung cenderawasih',
    homeDesc: 'Terinspirasi dari burung cenderawasih.',
    collectionDesc: 'Motif berwarna cerah yang terinspirasi dari burung cenderawasih.',
    demoTagline: 'Terinspirasi dari burung cenderawasih.',
    img: imgCendrawasih,
    isAsmatCrop: false,
  },
  {
    id: 'tifa-honai',
    tryOnKey: 'tifa',
    indexLabel: '02',
    name: 'Tifa Honai',
    shortName: 'Tifa Honai',
    inspiration: 'Tifa dan rumah adat Honai',
    tagline: 'Tifa dan rumah adat Honai',
    homeDesc: 'Terinspirasi dari tifa dan rumah adat Honai.',
    collectionDesc: 'Dua unsur budaya Papua bertemu dalam satu motif: tifa dan honai.',
    demoTagline: 'Terinspirasi dari tifa dan rumah adat Honai.',
    img: imgTifaHonai,
    isAsmatCrop: false,
  },
  {
    id: 'asmat',
    tryOnKey: 'asmat',
    indexLabel: '03',
    name: 'Asmat',
    shortName: 'Asmat',
    inspiration: 'Seni ukir Asmat',
    tagline: 'Seni ukir Asmat',
    homeDesc: 'Garis dan bentuknya terinspirasi dari ukiran Asmat.',
    collectionDesc: 'Garis dan bentuknya terinspirasi dari ukiran Asmat.',
    demoTagline: 'Garis dan bentuknya terinspirasi dari ukiran Asmat.',
    img: imgAsmat,
    isAsmatCrop: true,
  },
  {
    id: 'komoro',
    tryOnKey: 'komoro',
    indexLabel: '04',
    name: 'Komoro',
    shortName: 'Komoro',
    inspiration: 'Kebersamaan dan alam Papua',
    tagline: 'Kebersamaan dan alam Papua',
    homeDesc: 'Bercerita tentang kebersamaan dan alam Papua.',
    collectionDesc: 'Polanya bercerita tentang kebersamaan dan alam Papua.',
    demoTagline: 'Bercerita tentang kebersamaan dan alam Papua.',
    img: imgKomoro,
    isAsmatCrop: false,
  },
]

export const TRYON_MOTIFS = BATIK_CATALOG
export const DEMO_ALT_THUMB = imgPilihanCendrawasih2
