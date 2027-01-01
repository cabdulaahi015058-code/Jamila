export const AUDIO_PRIMARY_SRC =
  '/assets/aistudio/Yartan_Ku_Majeertaye_Murtida_Ku_Tilmaamaye_________________________________________________________________________________________________________2b8b27c6.mp3';

export const AUDIO_FALLBACK_SRC = '/song.mp3';

export interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  subtitle: string;
  quote: string;
  alt: string;
  frameRotation: string;
  romanNumeral: string;
}

export const HERO_PHOTO_SRC = '/assets/aistudio/IMG-20261218-WA0007_2d79599d.jpg';

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'jamila-1',
    src: '/assets/aistudio/IMG-20261218-WA0007_2d79599d.jpg',
    caption: 'Qurux aan la soo koobi karin ✨',
    subtitle: 'Sawirka Koowaad · Iftiinka Togdheer',
    quote:
      'Sida qorraxda subaxeed ee Burco u iftiimiso, ayaad adiguna qalbigayga ugu iftaa—qurux dabiici ah oo aan la qori karin.',
    alt: 'Sawirka quruxda badan ee Jamila — Iftiinka Togdheer',
    frameRotation: 'md:-rotate-2',
    romanNumeral: 'I',
  },
  {
    id: 'jamila-2',
    src: '/assets/aistudio/IMG-20261017-WA0002_61cd2646.jpg',
    caption: 'Dhoollacaddaynta qalbiga degta 💕',
    subtitle: 'Sawirka Labaad · Boqoradda Reer Burco',
    quote:
      'Indhahaaga deggan iyo haybaddaada dabiiciga ah waa waxa kaa dhigay boqoradda kaliya ee qalbigayga ku nool.',
    alt: 'Sawirka quruxda badan ee Jamila — Boqoradda Reer Burco',
    frameRotation: 'md:rotate-2 md:translate-y-2',
    romanNumeral: 'II',
  },
];

export interface ComplimentItem {
  id: number;
  tag: string;
  text: string;
}

export const LOVE_COMPLIMENTS: ComplimentItem[] = [
  {
    id: 1,
    tag: 'Quruxdaada Dabiiciga ah',
    text: 'Ma jiro ubax ku yaalla Togdheer oo quruxdaada la tartami kara; iftiinka wajigaagu wuxuu ka yimaaddaa qalbigaaga nadiifka ah.',
  },
  {
    id: 2,
    tag: 'Indhahaaga',
    text: 'Indhahaagu waxay leeyihiin degenaansho badda ka qoto dheer iyo dhalaal xiddigaha Burco ka qurux badan.',
  },
  {
    id: 3,
    tag: 'Dhoollacaddayntaada',
    text: 'Markaad dhoollacaddayso, maalmahayga ugu adag xitaa waxay isu beddelaan subax barwaaqo ah oo qorraxdu soo baxday.',
  },
  {
    id: 4,
    tag: 'Codkaaga & Hadalkaaga',
    text: 'Codkaaga deggan iyo murtidaada quruxda badan waa daawada qalbigayga; maqalka magacaagu wuxuu i geliyaa nabad aan la qiyaasi karin.',
  },
  {
    id: 5,
    tag: 'Qalbigaaga Dahabiga ah',
    text: 'Waxaad leedahay naxariis iyo daacadnimo dhif ah; qof kasta oo ku ag jooga wuxuu dareemaa diirimaad iyo ixtiraam dhab ah.',
  },
  {
    id: 6,
    tag: 'Haybadda Reer Burco',
    text: 'Sharafta, edebta, iyo kalsoonida Reer Burco adigay kugu qurux badan yihiin—waxaad tahay tusaalaha gabadh Soomaaliyeed oo gob ah.',
  },
  {
    id: 7,
    tag: 'Degenaanshahaaga',
    text: 'Aduunkan buuqa badan, adiga agtaada ayaan ka helaa xasillooni dhab ah iyo dareen guri aan meel kale ka heli karin.',
  },
  {
    id: 8,
    tag: 'Murtida & Caqligaaga',
    text: 'Quruxdaada dibadda kaliya ma aha—caqligaaga, garashadaada, iyo aragtidaada qoto dheer ayaa mar walba igu sii qasba inaan ku majeerto.',
  },
  {
    id: 9,
    tag: 'Kalsoonidaada',
    text: 'Qofnimadaada dhabta ah ee aan is-yeel-yeelka lahayn waa sababta aad dunida oo dhan iiga duwan tahay, Jamila.',
  },
  {
    id: 10,
    tag: 'Xiddigta Nolosheyda',
    text: 'Haddii aan mar kale dooran lahaa qalbigaygu cidda uu raaco, kun jeer adiga uun baan ku dooran lahaa—hadda iyo weligaa.',
  },
];

export const ROMANTIC_SIGHTLINES = [
  'Burco iyo barwaaqadeedaba adigaa iiga qurux badan.',
  'Ma jirto cid kula mid ah Jamila—quruxdaada dabiiciga ah, deganaanshahaaga, iyo qalbigaaga dahabiga ah waa waxa maalin walba igu qasba inaan kuu sii jeclaado.',
];
