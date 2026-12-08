import { CardEntity, SentenceUnit, WorldId, WorldTheme } from '../types';

export const WORLDS: WorldTheme[] = [
  {
    id: 'cibo',
    spokenTitleIt: 'A tavola! Il cibo e le bevande',
    titleIt: 'A Tavola',
    titleDa: 'Ved Bordet (Mad & Drikke)',
    illustrationId: 'pizza',
    accentBg: 'bg-rose-50',
    accentBorder: 'border-rose-300',
    ringColor: '#F43F5E',
  },
  {
    id: 'animali',
    spokenTitleIt: 'Gli amici animali!',
    titleIt: 'Amici Animali',
    titleDa: 'Dyrevenner',
    illustrationId: 'cane',
    accentBg: 'bg-amber-50',
    accentBorder: 'border-amber-300',
    ringColor: '#F59E0B',
  },
  {
    id: 'famiglia',
    spokenTitleIt: 'La famiglia insieme!',
    titleIt: 'In Famiglia',
    titleDa: 'Familien',
    illustrationId: 'papa',
    accentBg: 'bg-sky-50',
    accentBorder: 'border-sky-300',
    ringColor: '#0284C7',
  },
  {
    id: 'giochi',
    spokenTitleIt: 'Giochiamo!',
    titleIt: 'Giochi e Movimento',
    titleDa: 'Leg og Bevægelse',
    illustrationId: 'pallone',
    accentBg: 'bg-emerald-50',
    accentBorder: 'border-emerald-300',
    ringColor: '#10B981',
  },
  {
    id: 'casa',
    spokenTitleIt: 'Nella nostra casa!',
    titleIt: 'Vita a Casa',
    titleDa: 'Hjemme i Huset',
    illustrationId: 'casa',
    accentBg: 'bg-violet-50',
    accentBorder: 'border-violet-300',
    ringColor: '#8B5CF6',
  },
  {
    id: 'natura',
    spokenTitleIt: 'Natura e avventura!',
    titleIt: 'Natura e Mondo',
    titleDa: 'Natur og Eventyr',
    illustrationId: 'mare',
    accentBg: 'bg-cyan-50',
    accentBorder: 'border-cyan-300',
    ringColor: '#06B6D4',
  },
];

// ================= SUBJECTS (BLUE CARDS — CHI?) =================
export const SUBJECTS: Record<string, CardEntity> = {
  papa: { id: 'papa', spokenIt: 'il papà', labelIt: 'Il papà', labelDa: 'Far', role: 'subject', illustrationId: 'papa' },
  mamma: { id: 'mamma', spokenIt: 'la mamma', labelIt: 'La mamma', labelDa: 'Mor', role: 'subject', illustrationId: 'mamma' },
  bambino: { id: 'bambino', spokenIt: 'il bambino', labelIt: 'Il bambino', labelDa: 'Drengen', role: 'subject', illustrationId: 'bambino' },
  bambina: { id: 'bambina', spokenIt: 'la bambina', labelIt: 'La bambina', labelDa: 'Pigen', role: 'subject', illustrationId: 'bambina' },
  nonno: { id: 'nonno', spokenIt: 'il nonno', labelIt: 'Il nonno', labelDa: 'Bedstefar', role: 'subject', illustrationId: 'nonno' },
  nonna: { id: 'nonna', spokenIt: 'la nonna', labelIt: 'La nonna', labelDa: 'Bedstemor', role: 'subject', illustrationId: 'nonna' },
  cane: { id: 'cane', spokenIt: 'il cane', labelIt: 'Il cane', labelDa: 'Hunden', role: 'subject', illustrationId: 'cane' },
  gatto: { id: 'gatto', spokenIt: 'il gatto', labelIt: 'Il gatto', labelDa: 'Katten', role: 'subject', illustrationId: 'gatto' },
  coniglio: { id: 'coniglio', spokenIt: 'il coniglio', labelIt: 'Il coniglio', labelDa: 'Kaninen', role: 'subject', illustrationId: 'coniglio' },
  cavallo: { id: 'cavallo', spokenIt: 'il cavallo', labelIt: 'Il cavallo', labelDa: 'Hesten', role: 'subject', illustrationId: 'cavallo' },
  pesce: { id: 'pesce', spokenIt: 'il pesce', labelIt: 'Il pesce', labelDa: 'Fisken', role: 'subject', illustrationId: 'pesce' },
  uccello: { id: 'uccello', spokenIt: "l'uccello", labelIt: "L'uccello", labelDa: 'Fuglen', role: 'subject', illustrationId: 'uccello' },
  tartaruga: { id: 'tartaruga', spokenIt: 'la tartaruga', labelIt: 'La tartaruga', labelDa: 'Skildpadden', role: 'subject', illustrationId: 'tartaruga' },
  orso: { id: 'orso', spokenIt: "l'orso", labelIt: "L'orso", labelDa: 'Bjørnen', role: 'subject', illustrationId: 'orso' },
};

// ================= ACTION VERBS (AMBER CARDS — COSA FA?) =================
export const VERBS: Record<string, CardEntity> = {
  mangia: { id: 'mangia', spokenIt: 'mangia', labelIt: 'mangia', labelDa: 'spiser', role: 'verb', illustrationId: 'verb_mangia' },
  beve: { id: 'beve', spokenIt: 'beve', labelIt: 'beve', labelDa: 'drikker', role: 'verb', illustrationId: 'verb_beve' },
  prende: { id: 'prende', spokenIt: 'prende', labelIt: 'prende', labelDa: 'tager', role: 'verb', illustrationId: 'verb_prende' },
  lancia: { id: 'lancia', spokenIt: 'lancia', labelIt: 'lancia', labelDa: 'kaster', role: 'verb', illustrationId: 'verb_lancia' },
  guarda: { id: 'guarda', spokenIt: 'guarda', labelIt: 'guarda', labelDa: 'ser på', role: 'verb', illustrationId: 'verb_guarda' },
  ama: { id: 'ama', spokenIt: 'ama', labelIt: 'ama', labelDa: 'elsker', role: 'verb', illustrationId: 'verb_ama' },
  abbraccia: { id: 'abbraccia', spokenIt: 'abbraccia', labelIt: 'abbraccia', labelDa: 'krammer', role: 'verb', illustrationId: 'verb_abbraccia' },
  saluta: { id: 'saluta', spokenIt: 'saluta', labelIt: 'saluta', labelDa: 'vinker til / hilser på', role: 'verb', illustrationId: 'verb_saluta' },
  lava: { id: 'lava', spokenIt: 'lava', labelIt: 'lava', labelDa: 'vasker', role: 'verb', illustrationId: 'verb_lava' },
  apre: { id: 'apre', spokenIt: 'apre', labelIt: 'apre', labelDa: 'åbner', role: 'verb', illustrationId: 'verb_apre' },
  chiude: { id: 'chiude', spokenIt: 'chiude', labelIt: 'chiude', labelDa: 'lukker', role: 'verb', illustrationId: 'verb_chiude' },
  disegna: { id: 'disegna', spokenIt: 'disegna', labelIt: 'disegna', labelDa: 'tegner', role: 'verb', illustrationId: 'verb_disegna' },
  ascolta: { id: 'ascolta', spokenIt: 'ascolta', labelIt: 'ascolta', labelDa: 'lytter til', role: 'verb', illustrationId: 'verb_ascolta' },
  guida: { id: 'guida', spokenIt: 'guida', labelIt: 'guida', labelDa: 'kører / styrer', role: 'verb', illustrationId: 'verb_guida' },
  costruisce: { id: 'costruisce', spokenIt: 'costruisce', labelIt: 'costruisce', labelDa: 'bygger', role: 'verb', illustrationId: 'verb_costruisce' },
  cerca: { id: 'cerca', spokenIt: 'cerca', labelIt: 'cerca', labelDa: 'leder efter', role: 'verb', illustrationId: 'verb_cerca' },
  tocca: { id: 'tocca', spokenIt: 'tocca', labelIt: 'tocca', labelDa: 'rører ved', role: 'verb', illustrationId: 'verb_tocca' },
  gioca_con: { id: 'gioca_con', spokenIt: 'gioca con', labelIt: 'gioca con', labelDa: 'leger med', role: 'verb', illustrationId: 'verb_gioca' },
};

// ================= OBJECTS (GREEN CARDS — CHE COSA?) =================
export const OBJECTS: Record<string, CardEntity> = {
  // Foods & Drinks
  pizza: { id: 'pizza', spokenIt: 'la pizza', labelIt: 'la pizza', labelDa: 'pizzaen', role: 'object', illustrationId: 'pizza' },
  pasta: { id: 'pasta', spokenIt: 'la pasta', labelIt: 'la pasta', labelDa: 'pastaen', role: 'object', illustrationId: 'pasta' },
  mela: { id: 'mela', spokenIt: 'la mela', labelIt: 'la mela', labelDa: 'æblet', role: 'object', illustrationId: 'mela' },
  banana: { id: 'banana', spokenIt: 'la banana', labelIt: 'la banana', labelDa: 'bananen', role: 'object', illustrationId: 'banana' },
  gelato: { id: 'gelato', spokenIt: 'il gelato', labelIt: 'il gelato', labelDa: 'isen', role: 'object', illustrationId: 'gelato' },
  pane: { id: 'pane', spokenIt: 'il pane', labelIt: 'il pane', labelDa: 'brødet', role: 'object', illustrationId: 'pane' },
  torta: { id: 'torta', spokenIt: 'la torta', labelIt: 'la torta', labelDa: 'kagen', role: 'object', illustrationId: 'torta' },
  formaggio: { id: 'formaggio', spokenIt: 'il formaggio', labelIt: 'il formaggio', labelDa: 'osten', role: 'object', illustrationId: 'formaggio' },
  acqua: { id: 'acqua', spokenIt: "l'acqua", labelIt: "l'acqua", labelDa: 'vandet', role: 'object', illustrationId: 'acqua' },
  latte: { id: 'latte', spokenIt: 'il latte', labelIt: 'il latte', labelDa: 'mælken', role: 'object', illustrationId: 'latte' },
  succo: { id: 'succo', spokenIt: 'il succo', labelIt: 'il succo', labelDa: 'juicen', role: 'object', illustrationId: 'succo' },

  // Toys & Vehicles
  pallone: { id: 'pallone', spokenIt: 'il pallone', labelIt: 'il pallone', labelDa: 'bolden', role: 'object', illustrationId: 'pallone' },
  bici: { id: 'bici', spokenIt: 'la bici', labelIt: 'la bici', labelDa: 'cyklen', role: 'object', illustrationId: 'bici' },
  macchina: { id: 'macchina', spokenIt: 'la macchina', labelIt: 'la macchina', labelDa: 'bilen', role: 'object', illustrationId: 'macchina' },
  treno: { id: 'treno', spokenIt: 'il treno', labelIt: 'il treno', labelDa: 'toget', role: 'object', illustrationId: 'treno' },
  aquilone: { id: 'aquilone', spokenIt: "l'aquilone", labelIt: "l'aquilone", labelDa: 'dragen', role: 'object', illustrationId: 'aquilone' },
  torre: { id: 'torre', spokenIt: 'la torre', labelIt: 'la torre', labelDa: 'tårnet', role: 'object', illustrationId: 'torre' },

  // Home & Daily Routine
  libro: { id: 'libro', spokenIt: 'il libro', labelIt: 'il libro', labelDa: 'bogen', role: 'object', illustrationId: 'libro' },
  casa: { id: 'casa', spokenIt: 'la casa', labelIt: 'la casa', labelDa: 'huset', role: 'object', illustrationId: 'casa' },
  porta: { id: 'porta', spokenIt: 'la porta', labelIt: 'la porta', labelDa: 'døren', role: 'object', illustrationId: 'porta' },
  finestra: { id: 'finestra', spokenIt: 'la finestra', labelIt: 'la finestra', labelDa: 'vinduet', role: 'object', illustrationId: 'finestra' },
  mani: { id: 'mani', spokenIt: 'le mani', labelIt: 'le mani', labelDa: 'hænderne', role: 'object', illustrationId: 'mani' },
  denti: { id: 'denti', spokenIt: 'i denti', labelIt: 'i denti', labelDa: 'tænderne', role: 'object', illustrationId: 'denti' },
  zaino: { id: 'zaino', spokenIt: 'lo zaino', labelIt: 'lo zaino', labelDa: 'skoletasken', role: 'object', illustrationId: 'zaino' },
  musica: { id: 'musica', spokenIt: 'la musica', labelIt: 'la musica', labelDa: 'musikken', role: 'object', illustrationId: 'musica' },

  // Nature
  sole: { id: 'sole', spokenIt: 'il sole', labelIt: 'il sole', labelDa: 'solen', role: 'object', illustrationId: 'sole' },
  mare: { id: 'mare', spokenIt: 'il mare', labelIt: 'il mare', labelDa: 'havet', role: 'object', illustrationId: 'mare' },
  fiore: { id: 'fiore', spokenIt: 'il fiore', labelIt: 'il fiore', labelDa: 'blomsten', role: 'object', illustrationId: 'fiore' },
  albero: { id: 'albero', spokenIt: "l'albero", labelIt: "l'albero", labelDa: 'træet', role: 'object', illustrationId: 'albero' },
  luna: { id: 'luna', spokenIt: 'la luna', labelIt: 'la luna', labelDa: 'månen', role: 'object', illustrationId: 'luna' },
  barca: { id: 'barca', spokenIt: 'la barca', labelIt: 'la barca', labelDa: 'båden', role: 'object', illustrationId: 'barca' },

  // People & Animals as Objects (e.g., "Il papà abbraccia il bambino")
  papa: { id: 'papa', spokenIt: 'il papà', labelIt: 'il papà', labelDa: 'far', role: 'object', illustrationId: 'papa' },
  mamma: { id: 'mamma', spokenIt: 'la mamma', labelIt: 'la mamma', labelDa: 'mor', role: 'object', illustrationId: 'mamma' },
  bambino: { id: 'bambino', spokenIt: 'il bambino', labelIt: 'il bambino', labelDa: 'drengen', role: 'object', illustrationId: 'bambino' },
  bambina: { id: 'bambina', spokenIt: 'la bambina', labelIt: 'la bambina', labelDa: 'pigen', role: 'object', illustrationId: 'bambina' },
  nonno: { id: 'nonno', spokenIt: 'il nonno', labelIt: 'il nonno', labelDa: 'bedstefar', role: 'object', illustrationId: 'nonno' },
  nonna: { id: 'nonna', spokenIt: 'la nonna', labelIt: 'la nonna', labelDa: 'bedstemor', role: 'object', illustrationId: 'nonna' },
  cane: { id: 'cane', spokenIt: 'il cane', labelIt: 'il cane', labelDa: 'hunden', role: 'object', illustrationId: 'cane' },
  gatto: { id: 'gatto', spokenIt: 'il gatto', labelIt: 'il gatto', labelDa: 'katten', role: 'object', illustrationId: 'gatto' },
  coniglio: { id: 'coniglio', spokenIt: 'il coniglio', labelIt: 'il coniglio', labelDa: 'kaninen', role: 'object', illustrationId: 'coniglio' },
  cavallo: { id: 'cavallo', spokenIt: 'il cavallo', labelIt: 'il cavallo', labelDa: 'hesten', role: 'object', illustrationId: 'cavallo' },
  pesce: { id: 'pesce', spokenIt: 'il pesce', labelIt: 'il pesce', labelDa: 'fisken', role: 'object', illustrationId: 'pesce' },
  uccello: { id: 'uccello', spokenIt: "l'uccello", labelIt: "l'uccello", labelDa: 'fuglen', role: 'object', illustrationId: 'uccello' },
  tartaruga: { id: 'tartaruga', spokenIt: 'la tartaruga', labelIt: 'la tartaruga', labelDa: 'skildpadden', role: 'object', illustrationId: 'tartaruga' },
};

function s(
  id: string,
  worldId: WorldId,
  subjectId: keyof typeof SUBJECTS,
  verbId: keyof typeof VERBS,
  objectId: keyof typeof OBJECTS,
  danish: string
): SentenceUnit {
  const sub = SUBJECTS[subjectId];
  const verb = VERBS[verbId];
  const obj = OBJECTS[objectId];
  const capSub = sub.spokenIt.charAt(0).toUpperCase() + sub.spokenIt.slice(1);
  return {
    id,
    worldId,
    subjectId: sub.id,
    verbId: verb.id,
    objectId: obj.id,
    fullItalian: `${capSub} ${verb.spokenIt} ${obj.spokenIt}`,
    danish,
  };
}

// ================= 90 STRUCTURED 3-COLOR ITALIAN SENTENCES =================
export const SENTENCES: SentenceUnit[] = [
  // MONDO 1: A TAVOLA (15 Frasi)
  s('c1', 'cibo', 'bambino', 'mangia', 'pizza', 'Drengen spiser pizzaen'),
  s('c2', 'cibo', 'papa', 'mangia', 'pasta', 'Far spiser pastaen'),
  s('c3', 'cibo', 'mamma', 'beve', 'acqua', 'Mor drikker vandet'),
  s('c4', 'cibo', 'bambina', 'mangia', 'gelato', 'Pigen spiser isen'),
  s('c5', 'cibo', 'bambino', 'beve', 'latte', 'Drengen drikker mælken'),
  s('c6', 'cibo', 'nonno', 'mangia', 'pane', 'Bedstefar spiser brødet'),
  s('c7', 'cibo', 'nonna', 'prende', 'torta', 'Bedstemor tager kagen'),
  s('c8', 'cibo', 'papa', 'beve', 'succo', 'Far drikker juicen'),
  s('c9', 'cibo', 'bambina', 'mangia', 'mela', 'Pigen spiser æblet'),
  s('c10', 'cibo', 'bambino', 'prende', 'banana', 'Drengen tager bananen'),
  s('c11', 'cibo', 'mamma', 'mangia', 'formaggio', 'Mor spiser osten'),
  s('c12', 'cibo', 'nonno', 'ama', 'pizza', 'Bedstefar elsker pizzaen'),
  s('c13', 'cibo', 'orso', 'mangia', 'torta', 'Bjørnen spiser kagen'),
  s('c14', 'cibo', 'bambina', 'beve', 'succo', 'Pigen drikker juicen'),
  s('c15', 'cibo', 'papa', 'prende', 'gelato', 'Far tager isen'),

  // MONDO 2: AMICI ANIMALI (15 Frasi)
  s('a1', 'animali', 'cane', 'beve', 'acqua', 'Hunden drikker vandet'),
  s('a2', 'animali', 'gatto', 'beve', 'latte', 'Katten drikker mælken'),
  s('a3', 'animali', 'coniglio', 'mangia', 'mela', 'Kaninen spiser æblet'),
  s('a4', 'animali', 'cavallo', 'mangia', 'pane', 'Hesten spiser brødet'),
  s('a5', 'animali', 'cane', 'prende', 'pallone', 'Hunden tager bolden'),
  s('a6', 'animali', 'gatto', 'guarda', 'pesce', 'Katten ser på fisken'),
  s('a7', 'animali', 'orso', 'cerca', 'pesce', 'Bjørnen leder efter fisken'),
  s('a8', 'animali', 'cane', 'gioca_con', 'gatto', 'Hunden leger med katten'),
  s('a9', 'animali', 'tartaruga', 'mangia', 'fiore', 'Skildpadden spiser blomsten'),
  s('a10', 'animali', 'uccello', 'guarda', 'albero', 'Fuglen ser på træet'),
  s('a11', 'animali', 'coniglio', 'cerca', 'banana', 'Kaninen leder efter bananen'),
  s('a12', 'animali', 'cane', 'saluta', 'bambino', 'Hunden hilser på drengen'),
  s('a13', 'animali', 'cavallo', 'beve', 'acqua', 'Hesten drikker vandet'),
  s('a14', 'animali', 'gatto', 'tocca', 'pallone', 'Katten rører ved bolden'),
  s('a15', 'animali', 'orso', 'ama', 'mela', 'Bjørnen elsker æblet'),

  // MONDO 3: IN FAMIGLIA (15 Frasi)
  s('f1', 'famiglia', 'papa', 'abbraccia', 'bambino', 'Far krammer drengen'),
  s('f2', 'famiglia', 'mamma', 'abbraccia', 'bambina', 'Mor krammer pigen'),
  s('f3', 'famiglia', 'bambino', 'saluta', 'nonno', 'Drengen vinker til bedstefar'),
  s('f4', 'famiglia', 'bambina', 'abbraccia', 'nonna', 'Pigen krammer bedstemor'),
  s('f5', 'famiglia', 'papa', 'ama', 'mamma', 'Far elsker mor'),
  s('f6', 'famiglia', 'nonno', 'ascolta', 'bambino', 'Bedstefar lytter til drengen'),
  s('f7', 'famiglia', 'mamma', 'saluta', 'papa', 'Mor hilser på far'),
  s('f8', 'famiglia', 'bambino', 'abbraccia', 'cane', 'Drengen krammer hunden'),
  s('f9', 'famiglia', 'nonna', 'ama', 'gatto', 'Bedstemor elsker katten'),
  s('f10', 'famiglia', 'papa', 'gioca_con', 'bambino', 'Far leger med drengen'),
  s('f11', 'famiglia', 'mamma', 'ascolta', 'bambina', 'Mor lytter til pigen'),
  s('f12', 'famiglia', 'bambina', 'saluta', 'mamma', 'Pigen vinker til mor'),
  s('f13', 'famiglia', 'nonno', 'guarda', 'libro', 'Bedstefar ser på bogen'),
  s('f14', 'famiglia', 'bambino', 'ama', 'papa', 'Drengen elsker far'),
  s('f15', 'famiglia', 'nonna', 'prende', 'fiore', 'Bedstemor tager blomsten'),

  // MONDO 4: GIOCHIAMO! (15 Frasi)
  s('g1', 'giochi', 'bambino', 'lancia', 'pallone', 'Drengen kaster bolden'),
  s('g2', 'giochi', 'bambina', 'guida', 'bici', 'Pigen kører på cyklen'),
  s('g3', 'giochi', 'papa', 'guida', 'macchina', 'Far kører bilen'),
  s('g4', 'giochi', 'bambino', 'costruisce', 'torre', 'Drengen bygger tårnet'),
  s('g5', 'giochi', 'bambina', 'gioca_con', 'treno', 'Pigen leger med toget'),
  s('g6', 'giochi', 'papa', 'lancia', 'aquilone', 'Far sender dragen op'),
  s('g7', 'giochi', 'bambino', 'prende', 'treno', 'Drengen tager toget'),
  s('g8', 'giochi', 'mamma', 'guida', 'bici', 'Mor kører på cyklen'),
  s('g9', 'giochi', 'bambina', 'costruisce', 'casa', 'Pigen bygger huset'),
  s('g10', 'giochi', 'nonno', 'gioca_con', 'pallone', 'Bedstefar leger med bolden'),
  s('g11', 'giochi', 'bambino', 'guarda', 'aquilone', 'Drengen ser på dragen'),
  s('g12', 'giochi', 'cane', 'cerca', 'pallone', 'Hunden leder efter bolden'),
  s('g13', 'giochi', 'bambina', 'lancia', 'pallone', 'Pigen kaster bolden'),
  s('g14', 'giochi', 'nonno', 'guida', 'macchina', 'Bedstefar kører bilen'),
  s('g15', 'giochi', 'bambino', 'gioca_con', 'macchina', 'Drengen leger med bilen'),

  // MONDO 5: A CASA (15 Frasi)
  s('h1', 'casa', 'bambino', 'lava', 'mani', 'Drengen vasker hænderne'),
  s('h2', 'casa', 'bambina', 'lava', 'denti', 'Pigen børster tænderne'),
  s('h3', 'casa', 'papa', 'apre', 'porta', 'Far åbner døren'),
  s('h4', 'casa', 'mamma', 'chiude', 'finestra', 'Mor lukker vinduet'),
  s('h5', 'casa', 'bambino', 'apre', 'zaino', 'Drengen åbner skoletasken'),
  s('h6', 'casa', 'bambina', 'disegna', 'casa', 'Pigen tegner huset'),
  s('h7', 'casa', 'papa', 'ascolta', 'musica', 'Far lytter til musikken'),
  s('h8', 'casa', 'mamma', 'apre', 'libro', 'Mor åbner bogen'),
  s('h9', 'casa', 'bambino', 'chiude', 'porta', 'Drengen lukker døren'),
  s('h10', 'casa', 'nonna', 'ascolta', 'musica', 'Bedstemor lytter til musikken'),
  s('h11', 'casa', 'papa', 'lava', 'macchina', 'Far vasker bilen'),
  s('h12', 'casa', 'bambino', 'prende', 'zaino', 'Drengen tager skoletasken'),
  s('h13', 'casa', 'bambina', 'apre', 'finestra', 'Pigen åbner vinduet'),
  s('h14', 'casa', 'nonno', 'chiude', 'libro', 'Bedstefar lukker bogen'),
  s('h15', 'casa', 'bambino', 'disegna', 'treno', 'Drengen tegner toget'),

  // MONDO 6: NATURA E AVVENTURA (15 Frasi)
  s('n1', 'natura', 'bambino', 'guarda', 'mare', 'Drengen ser på havet'),
  s('n2', 'natura', 'bambina', 'tocca', 'fiore', 'Pigen rører ved blomsten'),
  s('n3', 'natura', 'papa', 'guida', 'barca', 'Far styrer båden'),
  s('n4', 'natura', 'mamma', 'guarda', 'luna', 'Mor ser på månen'),
  s('n5', 'natura', 'bambino', 'disegna', 'sole', 'Drengen tegner solen'),
  s('n6', 'natura', 'nonno', 'tocca', 'albero', 'Bedstefar rører ved træet'),
  s('n7', 'natura', 'bambina', 'guarda', 'uccello', 'Pigen ser på fuglen'),
  s('n8', 'natura', 'cane', 'tocca', 'acqua', 'Hunden rører ved vandet'),
  s('n9', 'natura', 'bambino', 'cerca', 'tartaruga', 'Drengen leder efter skildpadden'),
  s('n10', 'natura', 'mamma', 'ama', 'mare', 'Mor elsker havet'),
  s('n11', 'natura', 'bambina', 'disegna', 'fiore', 'Pigen tegner blomsten'),
  s('n12', 'natura', 'papa', 'guarda', 'sole', 'Far ser på solen'),
  s('n13', 'natura', 'pesce', 'ama', 'mare', 'Fisken elsker havet'),
  s('n14', 'natura', 'nonna', 'cerca', 'fiore', 'Bedstemor leder efter blomsten'),
  s('n15', 'natura', 'bambino', 'guarda', 'barca', 'Drengen ser på båden'),
];

// Groups of visually/semantically close verbs so we never show two similar action drawings in the same 3 options!
const VERB_CONFLICT_GROUPS: string[][] = [
  ['ama', 'abbraccia'],
  ['prende', 'tocca', 'saluta'],
  ['guarda', 'cerca'],
  ['costruisce', 'gioca_con'],
];

function areVerbsConfusable(v1: string, v2: string): boolean {
  if (v1 === v2) return true;
  return VERB_CONFLICT_GROUPS.some((g) => g.includes(v1) && g.includes(v2));
}

// Deterministic hash shuffle so a sentence has stable, well-distributed 3 options
function seededShuffle<T>(arr: T[], seedStr: string): T[] {
  const copy = [...arr];
  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  for (let i = copy.length - 1; i > 0; i--) {
    hash ^= i + 1;
    hash = Math.imul(hash, 16777619);
    const j = Math.abs(hash) % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getOptionsForSlot(
  sentence: SentenceUnit,
  slot: 1 | 2 | 3
): CardEntity[] {
  if (slot === 1) {
    const target = SUBJECTS[sentence.subjectId];
    const pool = seededShuffle(
      Object.values(SUBJECTS).filter((sub) => sub.id !== target.id),
      `${sentence.id}-sub`
    );
    return seededShuffle([target, pool[0], pool[1]], `${sentence.id}-sub-order`);
  }

  if (slot === 2) {
    const target = VERBS[sentence.verbId];
    const pool = seededShuffle(
      Object.values(VERBS).filter((v) => !areVerbsConfusable(v.id, target.id)),
      `${sentence.id}-verb`
    );
    return seededShuffle([target, pool[0], pool[1]], `${sentence.id}-verb-order`);
  }

  const target = OBJECTS[sentence.objectId];
  const pool = seededShuffle(
    Object.values(OBJECTS).filter(
      (o) => o.id !== target.id && o.id !== sentence.subjectId
    ),
    `${sentence.id}-obj`
  );
  return seededShuffle([target, pool[0], pool[1]], `${sentence.id}-obj-order`);
}
