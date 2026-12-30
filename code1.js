gdjs.RoyaumeCode = {};
gdjs.RoyaumeCode.localVariables = [];
gdjs.RoyaumeCode.idToCallbackMap = new Map();
gdjs.RoyaumeCode.GDModelesObjects1= [];


gdjs.RoyaumeCode.userFunc0x959d80 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Généré par tools/injecter.mjs à partir de src/ : ne pas modifier ici.
if (globalThis.__BYK_V !== 'mya9msia') { globalThis.__BYK_V = 'mya9msia'; globalThis.BYK = {}; }
if (!globalThis.BYK.lot0) { globalThis.BYK.lot0 = true;
// ==== src/01-regles.js ====
// Royaume Appât : règles et équilibrage. Aucune dépendance au moteur, testable avec Node (tools/simuler.mjs).
const BYK = (globalThis.BYK = globalThis.BYK || {});

BYK.CFG = {
  rayonMax: 40, debutPeriodes: 900, dureePeriode: 300, horsLigneMax: 28800, horsLigneTaux: 0.6, delaiAppel: 30, butinAppel: 1.5,
  maxEnnemis: 24, maxObjetsSol: 60, prix: { food: 2, wood: 3, iron: 4, champi: 6, cerise: 8, glace: 10, coco: 14 }, stockBase: 120,
  recolte: 1.2, quantite: 3, // peu d'objets au sol, mais chacun rapporte plus
  vitesses: [0, 0.5, 1], // réglage x0, x1, x2 : x2 est la vitesse d'origine, x1 celle du départ
};
BYK.TAILLE = (k) => (k === 'tower' || k === 'ruine' ? 2 : 1); // côté, en cases (le château en fait 3)
BYK.stade = (n) => (n < 3 ? 1 : n < 6 ? 2 : 3); // aspect d'une tour ou du château selon son niveau

// sur : 'vide' (tuile), 'sol' (toute tuile de terre), 'path' | need : nombre de tuiles pour débloquer | bio : fait partie du pack de ce biome
BYK.ITEMS = {
  grass: { nom: 'Herbe', cat: 'tuiles', sur: 'vide', sol: 1, prix: 3, x: 1.02, desc: 'Fait pousser des ressources' },
  path: { nom: 'Chemin', cat: 'tuiles', sur: 'vide', prix: 5, x: 1.025, desc: 'Relie un nid au château' },
  solAutomne: { nom: 'Terre d’automne', cat: 'tuiles', sur: 'vide', sol: 1, bio: 'automne', prix: 12, x: 1.025, desc: 'Donne aussi des champignons' },
  solCerisier: { nom: 'Pré fleuri', cat: 'tuiles', sur: 'vide', sol: 1, bio: 'cerisier', prix: 90, x: 1.025, desc: 'Donne aussi des cerises' },
  solHiver: { nom: 'Neige', cat: 'tuiles', sur: 'vide', sol: 1, bio: 'hiver', prix: 1500, x: 1.025, desc: 'Donne aussi de la glace' },
  solDesert: { nom: 'Sable', cat: 'tuiles', sur: 'vide', sol: 1, bio: 'desert', prix: 24000, x: 1.025, desc: 'Donne aussi des noix de coco' },
  tower: { nom: 'Tour', cat: 'combat', sur: 'sol', prix: 120, x: 1.85, desc: 'Prend 4 tuiles, envoie des soldats' },
  nest: { nom: 'Nid', cat: 'combat', sur: 'sol', prix: 90, x: 2.3, desc: 'Fait sortir des monstres à butin' },
  tree: { nom: 'Sapins', cat: 'nature', sur: 'sol', prix: 24, x: 1.17, desc: 'Donne du bois', prod: ['wood', 0.055, 1] },
  wheat: { nom: 'Blé', cat: 'nature', sur: 'sol', prix: 30, x: 1.17, need: 17, desc: 'Donne de la nourriture', prod: ['food', 0.075, 1] },
  rocks: { nom: 'Rochers', cat: 'nature', sur: 'sol', prix: 45, x: 1.17, need: 20, desc: 'Donne du fer', prod: ['iron', 0.06, 1] },
  mill: { nom: 'Moulin', cat: 'nature', sur: 'sol', prix: 140, x: 1.6, need: 34, desc: 'Double les champs voisins' },
  bigtree: { nom: 'Grands arbres', cat: 'nature', sur: 'sol', prix: 160, x: 1.22, need: 46, desc: 'Beaucoup de bois', prod: ['wood', 0.07, 3] },
  pumpkin: { nom: 'Citrouilles', cat: 'nature', sur: 'sol', prix: 190, x: 1.22, need: 54, desc: 'Beaucoup de nourriture', prod: ['food', 0.08, 4] },
  crystal: { nom: 'Cristal', cat: 'nature', sur: 'sol', prix: 320, x: 1.24, need: 66, desc: 'Beaucoup de fer', prod: ['iron', 0.065, 3] },
  maple: { nom: 'Érable', cat: 'nature', sur: 'sol', bio: 'automne', prix: 420, x: 1.2, desc: 'Beaucoup de bois', prod: ['wood', 0.07, 5] },
  champis: { nom: 'Champignons', cat: 'nature', sur: 'sol', bio: 'automne', prix: 500, x: 1.2, desc: 'Donne des champignons', prod: ['champi', 0.06, 2] },
  fleurs: { nom: 'Fleurs', cat: 'nature', sur: 'sol', bio: 'cerisier', prix: 6000, x: 1.2, desc: 'Beaucoup de nourriture', prod: ['food', 0.08, 16] },
  sakura: { nom: 'Cerisiers', cat: 'nature', sur: 'sol', bio: 'cerisier', prix: 8000, x: 1.2, desc: 'Donne des cerises', prod: ['cerise', 0.06, 6] },
  snowtree: { nom: 'Sapins blancs', cat: 'nature', sur: 'sol', bio: 'hiver', prix: 110000, x: 1.2, desc: 'Énormément de bois', prod: ['wood', 0.07, 50] },
  ice: { nom: 'Glace', cat: 'nature', sur: 'sol', bio: 'hiver', prix: 140000, x: 1.2, desc: 'Donne des éclats de glace', prod: ['glace', 0.06, 20] },
  snowman: { nom: 'Bonhomme', cat: 'nature', sur: 'sol', bio: 'hiver', prix: 90000, x: 1.5, desc: 'Endort les nids voisins' },
  cactus: { nom: 'Cactus', cat: 'nature', sur: 'sol', bio: 'desert', prix: 2200000, x: 1.2, desc: 'Énormément de nourriture', prod: ['food', 0.08, 260] },
  palm: { nom: 'Palmiers', cat: 'nature', sur: 'sol', bio: 'desert', prix: 2800000, x: 1.2, desc: 'Donne des noix de coco', prod: ['coco', 0.06, 60] },
  spikes: { nom: 'Piques', cat: 'combat', sur: 'path', prix: 70, x: 1.3, need: 18, desc: 'Blessent et ralentissent' },
  mine: { nom: 'Mine', cat: 'combat', sur: 'path', prix: 95, x: 1.3, need: 24, desc: 'Explose puis se réarme' },
  ballista: { nom: 'Arbalète', cat: 'combat', sur: 'sol', prix: 210, x: 1.4, need: 28, desc: 'Vise un monstre, de loin' },
  cannon: { nom: 'Canon', cat: 'combat', sur: 'sol', prix: 340, x: 1.42, need: 40, desc: 'Boulets en zone' },
  catapult: { nom: 'Catapulte', cat: 'combat', sur: 'sol', prix: 1100, x: 1.5, need: 80, desc: 'Écrase les foules' },
};
BYK.ARME = (k) => k === 'spikes' || k === 'mine' || !!BYK.ARMES[k];
BYK.estSol = (t) => !!(BYK.ITEMS[t] && BYK.ITEMS[t].sol);

// Biomes : trouvés en envahissant une tour abandonnée posée sur leur sol, puis achetés une fois pour toutes
BYK.BIOMES = {
  automne: { nom: 'Automne', sol: 'solAutomne', res: 'champi', vig: 'maple' },
  cerisier: { nom: 'Cerisiers', sol: 'solCerisier', res: 'cerise', vig: 'sakura' },
  hiver: { nom: 'Hiver', sol: 'solHiver', res: 'glace', vig: 'snowtree' },
  desert: { nom: 'Désert', sol: 'solDesert', res: 'coco', vig: 'palm' },
};
BYK.PRIX_BIOME = [5000, 150000, 3500000, 80000000]; // selon le nombre de biomes déjà achetés
BYK.RES = { food: 'Nourriture', wood: 'Bois', iron: 'Fer', champi: 'Champignons', cerise: 'Cerises', glace: 'Glace', coco: 'Noix de coco' };
// Tours abandonnées : [distance au château, biome, niveau des gardiens, nombre]
BYK.RUINES = [[11, 'automne', 1, 4], [15, null, 2, 4], [19, 'cerisier', 3, 5], [23, null, 4, 5], [26, 'hiver', 5, 6], [30, null, 6, 6], [33, 'desert', 7, 7], [37, null, 8, 7]];
BYK.ECART_RUINES = 9; // cases entre deux tours abandonnées
BYK.VUE_RUINE = 4; // repérée à cette distance du royaume

// Niveaux : le début va vite, chaque niveau suivant demande environ deux fois plus de temps que le précédent
const rond = (v) => { const p = Math.pow(10, Math.max(0, Math.floor(Math.log10(v)) - 1)); return Math.round(v / p) * p; }, serie = (n, f) => Array.from({ length: n }, (_, i) => f(i));

// Nids : tout monstre vient d'un nid. Pas de nid, pas de monstre.
BYK.NIDS = serie(12, (i) => ({ delai: +(7.5 - i * 0.2).toFixed(1), max: i < 5 ? 3 : 4, f: +Math.pow(1.62, i).toFixed(1), or: +(1.25 * Math.pow(1.75, i)).toFixed(1), ...(i ? { cout: { coins: rond(150 * Math.pow(3.7, i - 1)) } } : {}) }));

// Voisinages. trio : 3 objets identiques côte à côte. Sinon : `de` reçoit l'effet quand il touche `pres`.
BYK.VOISINS = {};
for (const [k, n] of Object.entries({ tree: 'Forêt', wheat: 'Grand champ', rocks: 'Carrière', bigtree: 'Vieille forêt', pumpkin: 'Potager', crystal: 'Grotte', maple: 'Érablière', champis: 'Rond de sorcière', fleurs: 'Jardin', sakura: 'Verger', snowtree: 'Taïga', ice: 'Banquise', cactus: 'Jardin piquant', palm: 'Oasis' })) BYK.VOISINS['trio_' + k] = { nom: n, trio: k, vig: k, desc: 'Récolte x2', prod: 2 };
Object.assign(BYK.VOISINS, {
  moulin: { nom: 'Farine', de: ['wheat', 'pumpkin'], pres: ['mill'], vig: 'mill', desc: 'Récolte x2', prod: 2 },
  forge: { nom: 'Forge', de: ['tower'], pres: ['rocks', 'crystal'], vig: 'rocks', desc: 'Soldats : dégâts +30 %', deg: 1.3 },
  cantine: { nom: 'Cantine', de: ['tower'], pres: ['wheat', 'pumpkin', 'fleurs', 'cactus'], vig: 'wheat', desc: 'Soldats : vitesse +25 %', vit: 1.25 },
  garnison: { nom: 'Garnison', de: ['ballista', 'cannon', 'catapult'], pres: ['tower'], vig: 'ballista', desc: 'Tire 30 % plus vite', cad: 1.3 },
  brillant: { nom: 'Nid brillant', de: ['nest'], pres: ['crystal', 'ice'], vig: 'crystal', desc: 'Butin des monstres +40 %', or: 1.4 },
  potion: { nom: 'Potion', de: ['tower'], pres: ['champis', 'palm'], vig: 'champis', desc: 'Soldats : vie +60 %', pv: 1.6 },
  pollen: { nom: 'Pollen', de: ['sakura'], pres: ['fleurs'], vig: 'fleurs', desc: 'Récolte +50 %', prod: 1.5 },
  sieste: { nom: 'Sieste', de: ['nest'], pres: ['snowman'], vig: 'snowman', desc: 'Monstres deux fois plus lents', lent: 0.5 },
});

BYK.TOURS = serie(10, (i) => ({ soldats: [2, 2, 2, 3, 3, 3, 3, 4, 4, 4][i], vitesse: +(0.9 + i * 0.07).toFixed(2), stock: rond(60 * Math.pow(1.7, i)), rayon: +(3.6 + i * 0.32).toFixed(1), degats: Math.round(5 * Math.pow(1.5, i)), pv: Math.round(30 * Math.pow(1.5, i)), ...(i ? { cout: { coins: rond(170 * Math.pow(4.2, i - 1)) } } : {}) }));
BYK.CHATEAU = serie(10, (i) => ({ stock: i ? rond(160 * Math.pow(2.1, i - 1)) : 0, prix: +Math.pow(1.25, i).toFixed(2), ...(i ? { cout: { coins: rond(450 * Math.pow(5, i - 1)) } } : {}) }));
BYK.ARMES = {
  ballista: { rayon: 2.6, degats: 24, zone: 0, cd: 2.2, vit: 5 },
  cannon: { rayon: 2.1, degats: 30, zone: 0.55, cd: 3.8, vit: 3.4 },
  catapult: { rayon: 3.4, degats: 85, zone: 0.85, cd: 6.5, vit: 2.2 },
};
BYK.ENNEMIS = {
  minion: { pv: 12, vit: 0.4, or: 4, coup: 3, n: 1, p: 10 },
  rogue: { pv: 9, vit: 0.66, or: 5, coup: 3, n: 2, p: 5 },
  warrior: { pv: 46, vit: 0.26, or: 11, coup: 7, n: 3, p: 3 },
  mage: { pv: 28, vit: 0.33, or: 16, coup: 9, n: 4, p: 2 },
};
BYK.AMELIOS = {
  epee: { nom: 'Épées', desc: 'Dégâts +15 %', max: 25, cout: 45 },
  bottes: { nom: 'Bottes', desc: 'Vitesse +4 %', max: 15, cout: 45 },
  sac: { nom: 'Sacs', desc: '1 objet porté en plus', max: 5, cout: 70 },
  butin: { nom: 'Butin', desc: 'Pièces +10 %', max: 25, cout: 60 },
  // Une amélioration par biome
  potion: { nom: 'Potions', desc: 'Vie des soldats +12 %', max: 10, bio: 'automne', cout: 1500 },
  the: { nom: 'Thé', desc: 'Toutes les récoltes +10 %', max: 10, bio: 'cerisier', cout: 40000 },
  givre: { nom: 'Givre', desc: 'Monstres 6 % plus lents', max: 5, bio: 'hiver', cout: 900000 },
  caravane: { nom: 'Caravane', desc: 'Prix de vente +10 %', max: 10, bio: 'desert', cout: 15000000 },
};
BYK.PERIODES = {
  calme: { nom: 'Calme', desc: 'Tout est normal', res: 1, monstres: 1, vit: 1, cueillette: 1, gain: 1, soldats: 1 },
  pluie: { nom: 'Pluie', desc: 'Plus de ressources, récolte lente', res: 1.9, monstres: 1, vit: 1, cueillette: 0.45, gain: 1, soldats: 1 },
  nuit: { nom: 'Nuit', desc: 'Les monstres affluent', res: 1, monstres: 1.5, vit: 1, cueillette: 1, gain: 1, soldats: 1 },
  cerisiers: { nom: 'Printemps', desc: 'Récoltes et butin doublés', res: 1, monstres: 1, vit: 1.1, cueillette: 1.3, gain: 2, soldats: 1 },
  famine: { nom: 'Famine', desc: 'Peu de ressources, moins de soldats', res: 0.35, monstres: 1, vit: 1, cueillette: 1, gain: 1, soldats: 0.6 },
};
BYK.CYCLE = ['pluie', 'calme', 'nuit', 'calme', 'cerisiers', 'calme', 'famine', 'calme']; // toujours un temps calme entre deux périodes

// Aventure : les 8 premières étapes servent de tutoriel, leur récompense arrive toute seule
BYK.TUTO = 8;
BYK.QUETES = [
  { txt: 'Pose ta tour sur l’herbe', but: 1, val: (s) => s.compte('tower'), or: 20 },
  { txt: 'Pose le nid de monstres', but: 1, val: (s) => s.compte('nest'), or: 25 },
  { txt: 'Agrandis avec 4 herbes', but: 17, val: (s) => s.nbTuiles, or: 30 },
  { txt: 'Élimine 5 monstres', but: 5, val: (s) => s.stats.tues, or: 60 },
  { txt: 'Vends des ressources au marché', but: 1, val: (s) => s.stats.ventes, or: 60 },
  { txt: 'Plante 3 sapins côte à côte', but: 3, val: (s) => s.trio('tree'), or: 90 },
  { txt: 'Appâte les monstres', but: 1, val: (s) => s.stats.vagues, or: 50 },
  { txt: 'Relie un nid au château par un chemin', but: 1, val: (s) => s.nids.filter((n) => n.suiv).length, or: 90 },
  { txt: 'Agrandis : 28 tuiles', but: 28, val: (s) => s.nbTuiles, or: 100 },
  { txt: 'Pose une arme ou un piège', but: 1, val: (s) => s.nbArmes(), or: 120 },
  { txt: 'Construis une 2e tour', but: 2, val: (s) => s.compte('tower'), or: 160 },
  { txt: 'Améliore une tour au niveau 2', but: 2, val: (s) => s.niveauDe('tower'), or: 250 },
  { txt: 'Améliore un nid au niveau 2', but: 2, val: (s) => s.niveauDe('nest'), or: 300 },
  { txt: 'Découvre 4 voisinages', but: 4, val: (s) => Object.keys(s.carnet).length, or: 400 },
  { txt: 'Agrandis : 50 tuiles', but: 50, val: (s) => s.nbTuiles, or: 450 },
  { txt: 'Élimine 200 monstres', but: 200, val: (s) => s.stats.tues, or: 600 },
  { txt: 'Améliore le château', but: 2, val: (s) => s.chateau, or: 900 },
  { txt: 'Trouve et envahis une tour abandonnée', but: 1, val: (s) => s.stats.prises, or: 1000 },
  { txt: 'Débloque un biome', but: 1, val: (s) => Object.keys(s.biomes).length, or: 1200 },
  { txt: 'Une tour au niveau 3', but: 3, val: (s) => s.niveauDe('tower'), or: 3000 },
  { txt: 'Agrandis : 80 tuiles', but: 80, val: (s) => s.nbTuiles, or: 5000 },
  { txt: 'Découvre 8 voisinages', but: 8, val: (s) => Object.keys(s.carnet).length, or: 7000 },
  { txt: 'Château au niveau 3', but: 3, val: (s) => s.chateau, or: 9000 },
  { txt: 'Un nid au niveau 4', but: 4, val: (s) => s.niveauDe('nest'), or: 14000 },
  { txt: 'Élimine 1 000 monstres', but: 1000, val: (s) => s.stats.tues, or: 22000 },
  { txt: 'Prends 2 tours abandonnées', but: 2, val: (s) => s.stats.prises, or: 30000 },
  { txt: 'Une tour au niveau 4', but: 4, val: (s) => s.niveauDe('tower'), or: 35000 },
  { txt: 'Débloque 2 biomes', but: 2, val: (s) => Object.keys(s.biomes).length, or: 60000 },
  { txt: 'Un royaume de 130 tuiles', but: 130, val: (s) => s.nbTuiles, or: 80000 },
  { txt: 'Un nid au niveau 6', but: 6, val: (s) => s.niveauDe('nest'), or: 120000 },
  { txt: 'Découvre 12 voisinages', but: 12, val: (s) => Object.keys(s.carnet).length, or: 150000 },
  { txt: 'Château au niveau 5', but: 5, val: (s) => s.chateau, or: 250000 },
  { txt: 'Élimine 5 000 monstres', but: 5000, val: (s) => s.stats.tues, or: 400000 },
  { txt: 'Une tour au niveau 6', but: 6, val: (s) => s.niveauDe('tower'), or: 500000 },
  { txt: 'Prends 4 tours abandonnées', but: 4, val: (s) => s.stats.prises, or: 800000 },
  { txt: 'Débloque 3 biomes', but: 3, val: (s) => Object.keys(s.biomes).length, or: 1200000 },
  { txt: 'Un royaume de 250 tuiles', but: 250, val: (s) => s.nbTuiles, or: 2000000 },
  { txt: 'Un nid au niveau 8', but: 8, val: (s) => s.niveauDe('nest'), or: 3000000 },
  { txt: 'Découvre 16 voisinages', but: 16, val: (s) => Object.keys(s.carnet).length, or: 4000000 },
  { txt: 'Château au niveau 7', but: 7, val: (s) => s.chateau, or: 8000000 },
  { txt: 'Élimine 20 000 monstres', but: 20000, val: (s) => s.stats.tues, or: 12000000 },
  { txt: 'Une tour au niveau 8', but: 8, val: (s) => s.niveauDe('tower'), or: 16000000 },
  { txt: 'Débloque les 4 biomes', but: 4, val: (s) => Object.keys(s.biomes).length, or: 30000000 },
  { txt: 'Un royaume de 400 tuiles', but: 400, val: (s) => s.nbTuiles, or: 50000000 },
  { txt: 'Prends les 8 tours abandonnées', but: 8, val: (s) => s.stats.prises, or: 80000000 },
  { txt: 'Un nid au niveau 12', but: 12, val: (s) => s.niveauDe('nest'), or: 120000000 },
  { txt: 'Découvre 20 voisinages', but: 20, val: (s) => Object.keys(s.carnet).length, or: 150000000 },
  { txt: 'Une tour au niveau 10', but: 10, val: (s) => s.niveauDe('tower'), or: 200000000 },
  { txt: 'Château au niveau 10', but: 10, val: (s) => s.chateau, or: 400000000 },
];
BYK.QUETE_V1 = [0, 2, 2, 3, 4, 4, 5, 8, 9, 10, 12, 15, 13, 16, 17, 19, 20, 20, 23, 24, 25, 25]; // anciennes sauvegardes : ancienne étape -> nouvelle
// Missions : [compteur, texte, but du jour, but de la semaine, demande un nid]
BYK.MISSIONS = [
  ['tues', 'Élimine # monstres', 40, 600, 1], ['ramasses', 'Fais ramasser # objets', 150, 2500], ['poses', 'Pose # tuiles ou objets', 10, 60],
  ['vagues', 'Appâte # fois', 3, 25, 1], ['ventes', 'Vends # fois au marché', 4, 30], ['ameliorations', 'Fais # améliorations', 4, 30],
];

// ==== src/02-simulation.js ====
// Simulation complète du royaume. Produit des événements (this.ev) lus par le rendu, l'interface et le son.
(() => {
  const C = BYK.CFG, I = BYK.ITEMS, D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const JOUR = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }, SEM = () => Math.floor((JOUR() + 3) / 7); // jour et semaine (lundi) à l'heure locale
  const sol = BYK.estSol;
  const key = (x, z) => x + ',' + z, rnd = (a, b) => a + Math.random() * (b - a), dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  const taille = BYK.TAILLE, dMil = (a, c) => Math.hypot(a.x - c.cx, a.z - c.cz); // distance au milieu d'un objet, même large
  const bloc = (c) => c.t === 'castle' || c.o === 'tower' || (c.o === 'partie' && c.m.o === 'tower'); // on contourne les murs
  BYK.key = key;

  class Sim {
    constructor(save) {
      this.ev = []; this.ennemis = []; this.soldats = []; this.sol = []; this.tirs = []; this.id = 1; this.cases = new Map();
      this.coins = 30; this.res = Object.fromEntries(Object.keys(BYK.RES).map((k) => [k, 0])); this.inv = { grass: 6, path: 4, tower: 1, nest: 1 }; this.achats = {};
      this.temps = 0; this.chateau = 1; this.amel = Object.fromEntries(Object.keys(BYK.AMELIOS).map((k) => [k, 0])); this.carnet = {}; this.vus = {}; this.trouves = {}; this.biomes = {}; this.ruines = []; this.quete = 0; this.periodesActives = true;
      this.stats = { tues: 0, ventes: 0, gagne: 0, voles: 0, ramasses: 0, vagues: 0, poses: 0, ameliorations: 0, prises: 0 }; this.rythme = 0; this._tuesAvant = 0; this.cdAppel = 0; this._file = 0; this._tFile = 0; this.revenu = 0; this._gain = 0; this._tGain = 0;
      this.options = { son: 1, musique: 1, ombres: true, vitesse: 1 };
      if (save) this.charger(save);
      else { this._poserChateau(); for (let i = -1; i <= 1; i++) for (const j of [2, 3]) { this._poserCase(i, j, 'grass'); this._poserCase(j, i, 'grass'); } }
      if (!this.ruines.length || this.resemer) this._semerRuines();
      this.recalculer(); if (this.v1) this._migrerV1(); this.missions();
      if (save) for (const c of this.cases.values()) if (c.o === 'tower') this._recruter(c);
      this.ev = [];
    }
    emit(t, d) { this.ev.push(Object.assign({ t }, d)); }

    // ---------- Sauvegarde ----------
    exporter() {
      return { v: 4, date: Date.now(), coins: Math.floor(this.coins), res: this.res, inv: this.inv, achats: this.achats, temps: Math.round(this.temps), chateau: this.chateau,
        amel: this.amel, quete: this.quete, periodesActives: this.periodesActives, stats: this.stats, revenu: this.revenu, options: this.options, rythme: this.rythme, carnet: this.carnet, vus: this.vus, trouves: this.trouves, biomes: this.biomes, jour: this.jour, semaine: this.semaine,
        ruines: this.ruines.map((r) => ({ ...r, etat: r.etat === 2 ? 1 : r.etat })), // un siège en cours reprend du début
        cases: [...this.cases.values()].filter((c) => !this._enRuine(c)).map((c) => (c.o === 'partie' ? [c.x, c.z, c.t, 0, 0, 0] : [c.x, c.z, c.t, c.o || 0, c.n || 0, c.r || 0])) };
    }
    charger(s) {
      for (const k of ['coins', 'temps', 'chateau', 'quete', 'periodesActives', 'revenu', 'rythme', 'jour', 'semaine']) if (s[k] !== undefined) this[k] = s[k];
      for (const k of ['res', 'amel', 'stats', 'options', 'carnet', 'vus', 'trouves', 'biomes']) Object.assign(this[k], s[k]);
      this.ruines = s.ruines || []; if (s.v === 1) { this.v1 = true; if (s.stats && s.stats.vagues === undefined && this.quete >= 4) this.quete++; this.quete = BYK.QUETE_V1[this.quete] ?? 25; }
      if (s.v < 3) { this.ruines = this.ruines.filter((r) => r.etat === 3); this.resemer = true; if (this.quete > 11 && this.quete < 18) this.quete--; } // tours abandonnées plus rares, étape déplacée
      this.inv = s.inv || {}; this.achats = s.achats || {};
      for (const [x, z, t, o, n, r] of s.cases) { this._poserCase(x, z, t); const c = this.cases.get(key(x, z)); if (o) { c.o = o; c.n = n || 1; c.r = r; c.cd = 1; } }
      if (s.v < 4) this._migrerV4(); else for (const c of [...this.cases.values()]) if (c.o === 'tower') this._installer(c, 'tower', c.n);
      const abs = Math.min(C.horsLigneMax, (Date.now() - (s.date || Date.now())) / 1000);
      if (abs > 60 && this.revenu > 0) this.horsLigne = { duree: abs, coins: Math.floor(abs * this.revenu * C.horsLigneTaux * C.vitesses[1]), tues: Math.floor(abs * this.rythme * C.horsLigneTaux * C.vitesses[1]) };
    }
    // Parties d'avant les nids : jusqu'à deux bouts de chemin deviennent des nids, sinon un nid est offert
    _migrerV1() {
      this.v1 = false; const relies = [...this.cases.values()].filter((c) => c.t === 'path' && c.d > 1 && !c.o), bouts = relies.filter((c) => D4.filter(([a, b]) => { const v = this.case(c.x + a, c.z + b); return v && v.t === 'path'; }).length === 1).sort((a, b) => b.d - a.d).slice(0, 2);
      for (const c of bouts) { c.t = 'grass'; c.o = 'nest'; c.n = this.nbTuiles > 60 ? 3 : this.nbTuiles > 25 ? 2 : 1; } if (bouts.length) this.achats.nest = bouts.length; else this.inv.nest = 1; this.recalculer();
    }
    // Parties d'avant les grandes tours : le château prend 3 x 3 cases, chaque tour 2 x 2. Ce qui gêne retourne dans l'inventaire, aucun niveau n'est perdu.
    _migrerV4() {
      const tours = [], nids = [], rendre = (k) => { this.inv[k] = (this.inv[k] || 0) + 1; }; this.ruines = this.ruines.filter((r) => r.etat === 3); this.resemer = true;
      for (const c of this.cases.values()) if (c.o === 'tower') { tours.push({ x: c.x, z: c.z, n: c.n }); c.o = null; c.n = 0; }
      for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) { const c = this.case(x, z); if (!c || c.t === 'castle') continue; if (c.o === 'nest') nids.push({ x, z, n: c.n }); else if (c.o) rendre(c.o); rendre(c.t); }
      this._poserChateau(); for (const c of this.cases.values()) if (c.o === 'nest' && this._colleChateau(c.x, c.z)) { nids.push({ x: c.x, z: c.z, n: c.n }); c.o = null; c.n = 0; }
      const loger = (k, t) => { // place la plus proche, en évitant les chemins et les objets
        const T = taille(k); let b = null, bs = 1e9; for (let x = t.x - 14; x <= t.x + 14; x++) for (let z = t.z - 14; z <= t.z + 14; z++) { let sc = Math.hypot(x - t.x, z - t.z); if (sc >= bs || (k === 'nest' && this._colleChateau(x, z))) continue; for (const [a, d] of this._emprise(x, z, T)) { const c = this.case(a, d); if (!c) sc += 0.6; else if (c.t === 'castle' || c.o === 'tower' || c.o === 'partie' || c.o === 'nest') sc = 1e9; else sc += (c.t === 'path' ? 3 : 0) + (c.o ? 1 : 0); } if (sc < bs) { bs = sc; b = [x, z]; } }
        for (const [a, d] of this._emprise(...b, T)) { let c = this.case(a, d); if (!c) { this._poserCase(a, d, 'grass'); c = this.case(a, d); } if (c.o) { rendre(c.o); c.o = null; c.n = 0; } if (c.t === 'path') { rendre('path'); c.t = 'grass'; } } this._installer(this.case(...b), k, t.n);
      };
      for (const t of nids) loger('nest', t); for (const t of tours.sort((a, b) => b.n - a.n)) loger('tower', t);
    }
    encaisserHorsLigne() { if (this.horsLigne) { this.gagner(this.horsLigne.coins, false); this.stats.tues += this.horsLigne.tues; this._tuesAvant = this.stats.tues; this.horsLigne = null; } }

    // ---------- Royaume ----------
    _poserCase(x, z, t) { this.cases.set(key(x, z), { x, z, t, cx: x, cz: z, m: null, o: null, n: 0, r: 0, cd: 0, prod: rnd(4, 14), h: Math.abs((x * 73856093) ^ (z * 19349663)) % 1000 }); }
    case(x, z) { return this.cases.get(key(x, z)); }
    _poserChateau() { for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) this._poserCase(x, z, 'castle'); }
    // Un objet large occupe une case principale (la plus petite en x et z) ; ses autres cases portent « partie » et renvoient à elle
    _emprise(x, z, T) { const l = []; for (let i = 0; i < T; i++) for (let j = 0; j < T; j++) l.push([x + i, z + j]); return l; }
    _installer(c, k, n) { const T = taille(k); c.o = k; c.n = n; c.m = null; c.cx = c.x + (T - 1) / 2; c.cz = c.z + (T - 1) / 2; if (T > 1) for (const [x, z] of this._emprise(c.x, c.z, T)) { const q = this.case(x, z); if (q && q !== c) { q.o = 'partie'; q.m = c; q.n = 0; } } }
    _liberer(c) { for (const [x, z] of this._emprise(c.x, c.z, taille(c.o))) { const q = this.case(x, z); if (q) { q.o = null; q.m = null; q.n = 0; } } c.cx = c.x; c.cz = c.z; }
    _autour(c, T = taille(c.o)) { const l = []; for (let i = 0; i < T; i++) for (const [x, z] of [[c.x - 1, c.z + i], [c.x + T, c.z + i], [c.x + i, c.z - 1], [c.x + i, c.z + T]]) { const v = this.case(x, z); if (v) l.push(v); } return l; }
    ancre(x, z) { const c = this.case(x, z); return c && c.o === 'partie' ? c.m : c && c.t === 'castle' ? this.case(0, 0) : c; }
    _enRuine(c) { return c.o === 'ruine' || (c.o === 'partie' && c.m.o === 'ruine'); }
    _colleChateau(x, z) { return D4.some(([a, b]) => { const c = this.case(x + a, z + b); return c && c.t === 'castle'; }); }
    compte(k) { let n = 0; for (const c of this.cases.values()) if (c.t === k || c.o === k) n++; return n; }
    nbArmes() { let n = 0; for (const c of this.cases.values()) if (c.o && BYK.ARME(c.o)) n++; return n; }
    trio(k) { return Math.max(0, ...[...this.cases.values()].filter((c) => c.o === k).map((c) => c.groupe || 1)); }
    niveauDe(k) { let n = 0; for (const c of this.cases.values()) if (c.o === k) n = Math.max(n, c.n); return n; }
    recalculer() {
      this.nbTuiles = 0; let stock = C.stockBase + BYK.CHATEAU[this.chateau - 1].stock;
      for (const c of this.cases.values()) { if (c.t === 'castle' ? !c.x && !c.z : !this._enRuine(c)) this.nbTuiles++; if (c.o === 'tower') stock += BYK.TOURS[c.n - 1].stock; }
      this.stockMax = stock; this.version = (this.version || 0) + 1;
      // Chemins : parcours en largeur depuis le château
      for (const c of this.cases.values()) { c.d = -1; c.suiv = null; }
      const q = [...this.cases.values()].filter((c) => c.t === 'castle'); for (const c of q) c.d = 0;
      for (let i = 0; i < q.length; i++) { const c = q[i]; for (const [dx, dz] of D4) { const v = this.case(c.x + dx, c.z + dz); if (v && v.t === 'path' && v.d < 0) { v.d = c.d + 1; v.suiv = c; q.push(v); } } }
      // Nids : reliés seulement s'ils touchent un chemin qui mène au château
      this.nids = [...this.cases.values()].filter((c) => c.o === 'nest');
      for (const n of this.nids) { const v = D4.map(([a, b]) => this.case(n.x + a, n.z + b)).filter((c) => c && c.d >= 0 && c.t === 'path').sort((a, b) => a.d - b.d)[0]; n.suiv = v || null; }
      this._voisinages(); this._reperer();
    }

    // ---------- Voisinages ----------
    _groupe(c, k) { const vu = new Set([c]), q = [c]; while (q.length) { const a = q.pop(); for (const [dx, dz] of D4) { const v = this.case(a.x + dx, a.z + dz); if (v && v.o === k && !vu.has(v)) { vu.add(v); q.push(v); } } } return vu; }
    _liens(c) { // voisinages dont profite l'objet de cette case
      const out = []; if (!c.o || c.o === 'ruine' || c.o === 'partie') return out; if (BYK.VOISINS['trio_' + c.o]) { c.groupe = this._groupe(c, c.o).size; if (c.groupe >= 3) out.push('trio_' + c.o); }
      for (const id in BYK.VOISINS) { const v = BYK.VOISINS[id]; if (v.de && v.de.includes(c.o) && this._autour(c).some((w) => v.pres.includes(w.o === 'partie' ? w.m.o : w.o))) out.push(id); } return out;
    }
    _voisinages() {
      for (const c of this.cases.values()) {
        const avant = c.liens || []; c.liens = this._liens(c); c.f = {}; for (const id of c.liens) for (const e of ['prod', 'deg', 'vit', 'cad', 'or', 'pv', 'lent']) if (BYK.VOISINS[id][e]) c.f[e] = (c.f[e] || 1) * BYK.VOISINS[id][e];
        for (const id of c.liens) if (!this.carnet[id]) { this.carnet[id] = 1; if (!this.v1) { const v = Math.max(40, Math.round(this.revenu * 25)); this.gagner(v, false); this.emit('voisinage', { id, x: c.x, z: c.z, v }); } } else if (!avant.includes(id) && avant !== c.liens) this.emit('lien', { x: c.x, z: c.z });
      }
    }
    // Poser k ici créerait-il un voisinage ? (cases dorées pendant la pose)
    lierait(k, x, z) {
      const p = I[k] && I[k].sur === 'sol' && this.resoudre(k, x, z); if (!p) return false; const c = this.case(...p), autour = [...new Set(this._autour(c, taille(k)).map((v) => this.ancre(v.x, v.z)))].filter((v) => v.o), avant = autour.map((v) => this._liens(v).length); this._installer(c, k, 1);
      const oui = this._liens(c).length > 0 || autour.some((v, i) => this._liens(v).length > avant[i]); this._liberer(c); for (const v of autour) this._liens(v); return oui;
    }

    // ---------- Tours abandonnées et biomes ----------
    _semerRuines() {
      const a0 = rnd(0, 6.28); let vides = this.ruines.filter((r) => !r.biome).length;
      BYK.RUINES.forEach(([d, biome, niv, garde], i) => {
        if (biome ? this.trouves[biome] : vides-- > 0) return; // déjà prise
        for (let e = 0; e < 120; e++) { const a = a0 + i * 2.4 + rnd(-0.2, 0.2) + (e > 25 ? rnd(-3.14, 3.14) : 0), r = d + (e > 50 ? rnd(-1, 6) : 0), x = Math.round(Math.sin(a) * r), z = Math.round(Math.cos(a) * r), k = key(x, z);
          if (Math.max(Math.abs(x), Math.abs(z)) > C.rayonMax || this.cases.has(k) || Math.abs(x) + Math.abs(z) < 9) continue;
          const ec = BYK.ECART_RUINES * (e < 60 ? 1 : 0.5); if (this.ruines.some((q) => Math.hypot(q.x - x, q.z - z) < ec)) continue; if (e < 60 && [...this.cases.values()].some((c) => Math.abs(c.x - x) + Math.abs(c.z - z) <= BYK.VUE_RUINE + 2)) continue; if (this._emprise(x, z, 2).some((q) => this.case(...q))) continue; this.ruines.push({ x, z, biome, niv, garde, etat: 0 }); return; }
        if (biome) this.trouves[biome] = 1; // plus une place libre : le biome est offert à la vente
      });
    }
    ruine(x, z) { return this.ruines.find((r) => r.etat < 3 && x >= r.x && x <= r.x + 1 && z >= r.z && z <= r.z + 1); }
    accessible(r) { return this._autour(r, 2).some((c) => !this._enRuine(c)); }
    eclairer() { if (this.ruines.some((r) => r.etat === 1 || r.etat === 2)) return; const r = this.ruines.filter((q) => !q.etat).sort((a, b) => a.niv - b.niv)[0]; if (r) { r.etat = 1; this.emit('reperee', { x: r.x, z: r.z, biome: r.biome }); } } // les éclaireurs repèrent la tour la plus facile
    _reperer() { for (const r of this.ruines) if (!r.etat) for (const c of this.cases.values()) if (Math.abs(c.x - r.x - 0.5) + Math.abs(c.z - r.z - 0.5) <= BYK.VUE_RUINE + 1) { r.etat = 1; this.emit('reperee', { x: r.x, z: r.z, biome: r.biome }); break; } }
    envahir(x, z) {
      const r = this.ruine(x, z); if (r) { x = r.x; z = r.z; } if (!r || r.etat !== 1 || !this.accessible(r) || !this.soldats.length || this.siege) return false;
      r.etat = 2; for (const [a, b] of this._emprise(x, z, 2)) this._poserCase(a, b, r.biome ? BYK.BIOMES[r.biome].sol : 'grass'); const c = this.case(x, z); this._installer(c, 'ruine', 1); this.siege = c; this.recalculer();
      for (let i = 0; i < r.garde; i++) this._naitre(c, r.niv, { garde: true, or: 2.5 }); this.emit('siege', { x, z, n: r.garde }); return true;
    }
    _prise() { // tous les gardiens sont tombés : la tour est à nous
      const c = this.siege, r = this.ruine(c.x, c.z); this.siege = null; r.etat = 3; this._installer(c, 'tower', 1); c.cd = 1; this.stats.prises++; let v = 0;
      if (r.biome) this.trouves[r.biome] = 1; else { v = Math.max(150, Math.round(this.revenu * 60)); this.gagner(v, false); }
      this._recruter(c); this.recalculer(); this.emit('prise', { x: c.x, z: c.z, biome: r.biome, v });
    }
    prixBiome() { return BYK.PRIX_BIOME[Math.min(3, Object.keys(this.biomes).length)]; }
    acheterBiome(b) {
      const p = this.prixBiome(); if (!this.trouves[b] || this.biomes[b] || this.coins < p) return false; this.coins -= p; this.biomes[b] = 1;
      this.inv[BYK.BIOMES[b].sol] = (this.inv[BYK.BIOMES[b].sol] || 0) + 5; this.emit('biome', { b }); return true;
    }
    // Case valide pour cet objet ?
    peutPoser(k, x, z, sauf) { return !!this.resoudre(k, x, z, sauf); }
    // Case principale où l'objet irait si on touche (x, z). sauf : objet en cours de déplacement
    resoudre(k, x, z, sauf) {
      const T = taille(k); if (T === 1) return this._libre(k, x, z) ? [x, z] : null;
      for (const [a, b] of [[0, 0], [-1, 0], [0, -1], [-1, -1]]) if (this._emprise(x + a, z + b, T).every(([p, q]) => this._libre(k, p, q, sauf))) return [x + a, z + b]; return null;
    }
    _libre(k, x, z, sauf) {
      const c = this.case(x, z), it = I[k];
      if (Math.max(Math.abs(x), Math.abs(z)) > C.rayonMax) return false;
      if (this.ruine(x, z) || (k === 'nest' && this._colleChateau(x, z))) return false; // pas de nid collé au château
      if (it.sur === 'vide' && c) return c.t !== 'castle' && c.t !== k && !c.o; // herbe et chemin se remplacent si la case est nue
      if (it.sur === 'vide') return D4.some(([dx, dz]) => this.case(x + dx, z + dz));
      return !!c && (!c.o || (!!sauf && (c === sauf || c.m === sauf))) && (it.sur === 'sol' ? sol(c.t) : c.t === it.sur);
    }
    casesValides(k, sauf) {
      const out = [], vu = new Set(), voir = (x, z) => { const q = key(x, z); if (vu.has(q)) return; vu.add(q); if (this.peutPoser(k, x, z, sauf)) out.push([x, z]); };
      for (const c of this.cases.values()) { voir(c.x, c.z); if (I[k].sur === 'vide') for (const [a, b] of D4) voir(c.x + a, c.z + b); }
      return out;
    }
    poser(k, x, z, gratuit) {
      const p = this.resoudre(k, x, z); if (!p || (!gratuit && !(this.inv[k] > 0))) return false; [x, z] = p;
      if (!gratuit) this.inv[k]--;
      const avant = I[k].sur === 'vide' && this.case(x, z);
      if (avant) { this.inv[avant.t] = (this.inv[avant.t] || 0) + 1; avant.t = k; avant.prod = rnd(4, 14); } // l'ancienne tuile revient dans l'inventaire
      else if (I[k].sur === 'vide') this._poserCase(x, z, k);
      else { const c = this.case(x, z), T = taille(k); this._installer(c, k, 1); c.cd = 1; if (k === 'tower') this._recruter(c); this.sol = this.sol.filter((s) => { const a = Math.round(s.x), b = Math.round(s.z); return !(a >= x && a < x + T && b >= z && b < z + T && (T > 1 || (s.res === 0 && Math.hypot(s.x - x, s.z - z) < 0.22))); }); for (const s of this.soldats) if (s.etat === 'objet' && !this.sol.includes(s.but)) { s.but = null; s.etat = 'libre'; s.pense = 0; } }
      if (!gratuit) this.stats.poses++; this.recalculer(); this.emit('pose', { k, x, z }); return true;
    }
    // Retire l'objet, ou la tuile si elle est nue. mode 'vendre' rend 50 %, 'ranger' remet dans l'inventaire.
    peutRetirer(x, z) { const c = this.case(x, z); return !!c && c.t !== 'castle' && !this._enRuine(c); }
    retirer(x, z, mode) {
      const c = this.ancre(x, z); if (!this.peutRetirer(x, z)) return false; ({ x, z } = c);
      const k = c.o || c.t; const n = c.n;
      if (c.o) { if (k === 'tower') this.soldats = this.soldats.filter((s) => s.c !== c || (this._lacher(s), false)); this._liberer(c); }
      else { this.cases.delete(key(x, z)); this.sol = this.sol.filter((s) => !(Math.round(s.x) === x && Math.round(s.z) === z)); }
      if (mode === 'ranger') this.inv[k] = (this.inv[k] || 0) + 1;
      else if (mode === 'vendre') { const v = this.valeur(k, n); this.coins += v; this.achats[k] = Math.max(0, (this.achats[k] || 0) - 1); this.emit('vente', { x, z, v }); }
      this.recalculer(); this.emit('retire', { k, x, z }); return { k, n };
    }
    deplacer(x, z, x2, z2) {
      const c = this.ancre(x, z); if (!c || !c.o) return false; const { o, n, r } = c, p = this.resoudre(o, x2, z2, c); if (!p) return false;
      this.retirer(x, z, 'rien'); this.poser(o, ...p, true); const d = this.case(...p); d.n = n; d.r = r; if (o === 'tower') this._recruter(d); this.recalculer(); return true;
    }

    // ---------- Économie ----------
    prix(k) { return Math.round(I[k].prix * Math.pow(I[k].x, this.achats[k] || 0)); }
    valeur(k, n = 1) { let v = I[k].prix * Math.pow(I[k].x, Math.max(0, (this.achats[k] || 0) - 1)); const N = k === 'tower' ? BYK.TOURS : k === 'nest' ? BYK.NIDS : null; if (N) for (let i = 1; i < n; i++) v += N[i].cout.coins; return Math.floor(v / 2); }
    debloque(k) { return I[k].bio ? !!this.biomes[I[k].bio] : this.nbTuiles >= (I[k].need || 0); }
    prixLot(k, n) { let t = 0; for (let i = 0; i < n; i++) t += Math.round(I[k].prix * Math.pow(I[k].x, (this.achats[k] || 0) + i)); return t; }
    acheter(k, n = 1) {
      const p = this.prixLot(k, n); if (!this.debloque(k) || this.coins < p) return false;
      this.coins -= p; this.achats[k] = (this.achats[k] || 0) + n; this.inv[k] = (this.inv[k] || 0) + n; this.emit('achat', { k }); return true;
    }
    gagner(v, compte = true) { this.coins += v; this.stats.gagne += v; if (compte) this._gain += v; }
    prixVente(k) { return C.prix[k] * BYK.CHATEAU[this.chateau - 1].prix * (1 + 0.1 * this.amel.caravane); }
    vendre(k) { const n = this.res[k]; if (n <= 0) return 0; const v = Math.floor(n * this.prixVente(k)); this.res[k] = 0; this.coins += v; this.stats.gagne += v; this.stats.ventes++; this.emit('marche', { k, v }); return v; }
    crediter(k, n, x, z, i = 0, nb = 1) { // i : rang du gain dans la livraison
      this.stats.ramasses += nb;
      if (k === 'coin') { this.gagner(n); this.emit('gain', { k, n, x, z }); return; }
      const p = Math.max(0, Math.min(n, this.stockMax - this.res[k])); this.res[k] += p; this._gain += n * this.prixVente(k);
      if (p > 0) this.emit('gain', { k, n: p, x, z, i });
      if (n > p) { const v = Math.max(1, Math.floor((n - p) * this.prixVente(k))); this.coins += v; this.stats.gagne += v; this.emit('gain', { k: 'coin', n: v, x, z, plein: k }); }
    }
    coutOk(c) { return !!c && Object.keys(c).every((k) => c[k] <= (k === 'coins' ? this.coins : this.res[k])); }
    _payer(c) { for (const k in c) if (k === 'coins') this.coins -= c[k]; else this.res[k] -= c[k]; this.stats.ameliorations++; }
    ameliorerTour(x, z) {
      const c = this.ancre(x, z); if (!c || c.o !== 'tower' || c.n >= BYK.TOURS.length) return false; ({ x, z } = c); const cout = BYK.TOURS[c.n].cout; if (!this.coutOk(cout)) return false;
      this._payer(cout); c.n++; this._recruter(c); this.recalculer(); this.emit('niveau', { x, z, n: c.n }); return true;
    }
    ameliorerNid(x, z) { const c = this.case(x, z), N = c && c.o === 'nest' && BYK.NIDS[c.n]; if (!N || !this.coutOk(N.cout)) return false; this._payer(N.cout); c.n++; this.recalculer(); this.emit('niveau', { x, z, n: c.n }); return true; }
    ameliorerChateau() { if (this.chateau >= BYK.CHATEAU.length) return false; const cout = BYK.CHATEAU[this.chateau].cout; if (!this.coutOk(cout)) return false; this._payer(cout); this.chateau++; this.recalculer(); this.emit('niveau', { x: 0, z: 0, n: this.chateau }); if (this.chateau > 2) this.eclairer(); return true; }
    coutAmel(k) { const a = BYK.AMELIOS[k]; return this.amel[k] >= a.max ? null : { coins: Math.round(a.cout * Math.pow(1.6, this.amel[k])) }; } // tout s'améliore avec des pièces
    ameliorer(k) { const c = this.coutAmel(k); if (!this.coutOk(c) || (BYK.AMELIOS[k].bio && !this.biomes[BYK.AMELIOS[k].bio])) return false; this._payer(c); this.amel[k]++; this.emit('amel', { k }); return true; }
    queteCourante() { const q = BYK.QUETES[this.quete]; return q ? { txt: q.txt, but: q.but, val: Math.min(q.but, q.val(this)), or: q.or } : null; }
    reclamerQuete() { const q = this.queteCourante(); if (!q || q.val < q.but) return false; this.gagner(q.or, false); this.quete++; if (this.quete === 17) this.eclairer(); this.emit('quete', { or: q.or }); return true; }
    // Missions du jour et de la semaine. L'horloge reculée ne donne pas de nouvelles missions.
    missions() {
      const tirer = (n, i) => BYK.MISSIONS.filter((m) => !m[4] || this.nids.length).map((m) => [Math.random(), m]).sort((a, b) => a[0] - b[0]).slice(0, n).map(([, m]) => ({ k: m[0], but: m[i], base: this.stats[m[0]], or: i === 2 ? Math.max(80, Math.round(this.revenu * 90)) : Math.max(900, Math.round(this.revenu * 900)) }));
      if (!this.jour || JOUR() > this.jour.n) this.jour = { n: JOUR(), l: tirer(3, 2) }; if (!this.semaine || SEM() > this.semaine.n) this.semaine = { n: SEM(), l: tirer(3, 3) };
    }
    avance(m) { return Math.max(0, Math.min(m.but, this.stats[m.k] - m.base)); }
    reclamerMission(m) { if (m.pris || this.avance(m) < m.but) return false; m.pris = 1; this.gagner(m.or, false); this.emit('quete', { or: m.or }); return true; }
    coffre() { return Math.max(60, Math.round(this.revenu * 120)); }
    ouvrirCoffre() { if (this.jour.coffre) return false; this.jour.coffre = 1; const v = this.coffre(); this.gagner(v, false); this.emit('quete', { or: v }); return true; }
    pretes() { const f = (l) => l.filter((m) => !m.pris && this.avance(m) >= m.but).length, q = this.queteCourante(); return { aventure: q && q.val >= q.but && this.quete >= BYK.TUTO ? 1 : 0, jour: this.quete < BYK.TUTO ? 0 : f(this.jour.l) + (this.jour.coffre ? 0 : 1), semaine: this.quete < BYK.TUTO ? 0 : f(this.semaine.l) }; }

    // ---------- Périodes ----------
    get periode() {
      if (this.periodeForcee) return this.periodeForcee;
      if (!this.periodesActives || this.temps < C.debutPeriodes) return 'calme';
      return BYK.CYCLE[Math.floor((this.temps - C.debutPeriodes) / C.dureePeriode) % BYK.CYCLE.length];
    }
    resteePeriode() { return this.temps < C.debutPeriodes ? 0 : C.dureePeriode - ((this.temps - C.debutPeriodes) % C.dureePeriode); }

    // ---------- Soldats ----------
    _recruter(c) {
      const max = BYK.TOURS[c.n - 1].soldats; const deja = this.soldats.filter((s) => s.c === c);
      deja.forEach((s) => (s.pv = this._pvSoldat(c)));
      for (let i = deja.length; i < max; i++) this.soldats.push({ id: this.id++, c, i, x: c.cx, z: c.cz, a: 0, etat: 'dedans', att: 0.4 + i * 0.7, pv: this._pvSoldat(c), sac: [], but: null, route: null, voie: rnd(-0.2, 0.2), cd: 0, an: 'idle' });
    }
    _pvSoldat(c) { return BYK.TOURS[c.n - 1].pv * (1 + 0.1 * this.amel.epee) * (1 + 0.12 * this.amel.potion) * ((c.f && c.f.pv) || 1); }
    _lacher(s) { if (s.but && s.but.res === s.id) s.but.res = 0; s.but = null; s.route = null; }
    // Route case par case ; les points contournent l'objet posé au centre
    // Pas de la porte : bord de la tour, côté case libre la plus proche de p (ou au hasard)
    porte(c, p) { let b = null, bd = 1e9; for (const v of this._autour(c)) { if (bloc(v)) continue; const d = p ? Math.hypot(v.x - p.x, v.z - p.z) : Math.random(); if (d < bd) { bd = d; b = v; } } if (!b) return { x: c.cx, z: c.cz }; const T = taille(c.o); return { x: b.x + (b.x < c.x ? 0.38 : b.x >= c.x + T ? -0.38 : rnd(-0.25, 0.25)), z: b.z + (b.z < c.z ? 0.38 : b.z >= c.z + T ? -0.38 : rnd(-0.25, 0.25)) }; }
    route(a, b, voie) { return this._route(a, b, voie, true) || this._route(a, b, voie, false); } // sans passage, on traverse les murs plutôt que de rester coincé
    _route(a, b, voie, murs) {
      const ax = Math.round(a.x), az = Math.round(a.z), bx = Math.round(b.x), bz = Math.round(b.z);
      if (ax === bx && az === bz) return [{ x: b.x, z: b.z }];
      const prev = new Map([[key(ax, az), null]]), q = [[ax, az]]; let ok = false;
      for (let i = 0; i < q.length; i++) {
        const [x, z] = q[i]; if (x === bx && z === bz) { ok = true; break; }
        for (const [dx, dz] of D4) { const k = key(x + dx, z + dz); if (prev.has(k)) continue; const v = this.cases.get(k); if (v && !(murs && bloc(v))) { prev.set(k, [x, z]); q.push([x + dx, z + dz]); } }
      }
      if (!ok) return null;
      const cs = []; let c = [bx, bz]; while (c) { cs.unshift(c); c = prev.get(key(c[0], c[1])); }
      const pts = [];
      for (let i = 0; i < cs.length - 1; i++) { // passe par le bord commun, décalé sur la voie du soldat
        const [x, z] = cs[i], [nx, nz] = cs[i + 1], dx = nx - x, dz = nz - z, v = voie + (voie < 0 ? -0.18 : 0.18);
        pts.push({ x: x + dx * 0.5 - dz * v, z: z + dz * 0.5 + dx * v });
      }
      pts.push({ x: b.x, z: b.z }); return pts;
    }
    _marcher(s, pas) {
      while (pas > 0 && s.route && s.route.length) {
        const p = s.route[0], dx = p.x - s.x, dz = p.z - s.z, d = Math.hypot(dx, dz);
        if (d <= pas) { s.x = p.x; s.z = p.z; pas -= d; s.route.shift(); } else { s.x += (dx / d) * pas; s.z += (dz / d) * pas; s.a = Math.atan2(dx, dz); pas = 0; }
      }
      return !s.route || !s.route.length;
    }
    // En marchant, le soldat ramasse tout ce qu'il frôle
    _glaner(s, cap, r) { for (const v of this.sol) { if (s.sac.length >= cap) return; if (!v.pris && (!v.res || v.res === s.id) && v !== s.but && Math.abs(v.x - s.x) < r && Math.abs(v.z - s.z) < r) { v.pris = true; s.sac.push({ k: v.k, n: v.n }); this.emit('ramasse', { k: v.k, x: v.x, z: v.z }); } } }
    _soldat(s, dt, P) {
      const T = BYK.TOURS[s.c.n - 1], vit = T.vitesse * (1 + 0.04 * this.amel.bottes) * P.vit * (s.c.f.vit || 1), cap = 4 + Math.floor(s.c.n / 2) + this.amel.sac;
      s.cd -= dt * P.vit; s.an = 'idle';
      if (s.etat === 'dedans') {
        const repos = s.i >= Math.ceil(T.soldats * P.soldats); s.att -= dt; if (s.att > 0 || repos) return;
        const p = this.porte(s.c); s.pv = this._pvSoldat(s.c); s.etat = 'libre'; s.x = p.x; s.z = p.z; s.t0 = this.temps; this.emit('sortie', { x: s.x, z: s.z }); return;
      }
      if (s.etat === 'libre') {
        s.pense = (s.pense || 0) - dt;
        if (s.pense <= 0) {
          s.pense = 0.3; let best = null, bd = 1e9;
          if (s.sac.length < cap) {
            for (const e of this.ennemis) { if (e.mort || (!e.garde && dMil(e, s.c) > T.rayon)) continue; const d = dist(e, s) - (e.garde ? 4 : 0) + (e.assaillants || 0) * 1.2 - 0.6; if (d < bd) { bd = d; best = e; s.vise = 'ennemi'; } }
            for (const o of this.sol) { if (o.res) continue; const d = dist(o, s) + (dMil(o, s.c) > T.rayon ? 3 : 0); // hors du rayon : ramassé aussi, mais en dernier
              if (d < bd) { bd = d; best = o; s.vise = 'objet'; } }
          }
          if (best) { const r = this.route(s, best, s.voie); if (r) { s.but = best; s.route = r; s.etat = s.vise; if (s.vise === 'objet') best.res = s.id; else best.assaillants = (best.assaillants || 0) + 1; return; } }
          if (s.sac.length) { s.route = this.route(s, this.porte(s.c, s), s.voie); s.etat = 'retour'; return; }
          if (Math.random() < 0.05) s.route = this.route(s, this.porte(s.c), s.voie);
        }
        if (s.route && s.route.length) { this._marcher(s, vit * 0.5 * dt); s.an = 'walk'; }
        return;
      }
      if (s.etat === 'objet') {
        const o = s.but; if (!o || o.pris) { s.but = null; s.etat = 'libre'; s.pense = 0; return; }
        s.an = 'walk'; this._glaner(s, cap - 1, 0.3); if (this._marcher(s, vit * dt)) { s.etat = 'cueille'; s.att = 0.3; } return;
      }
      if (s.etat === 'cueille') {
        s.an = 'pick'; s.att -= dt * P.cueillette; const o = s.but; if (!o || o.pris) { s.but = null; s.etat = 'libre'; return; }
        if (s.att <= 0) { o.pris = true; s.sac.push({ k: o.k, n: o.n }); this._glaner(s, cap, 0.5); s.but = null; s.etat = 'libre'; s.pense = 0; this.emit('ramasse', { k: o.k, x: o.x, z: o.z }); }
        return;
      }
      if (s.etat === 'retour') {
        s.an = 'walk'; this._glaner(s, cap, 0.3); if (this._marcher(s, vit * dt)) { const g = {}, nb = {}; for (const b of s.sac) { g[b.k] = (g[b.k] || 0) + b.n; nb[b.k] = (nb[b.k] || 0) + 1; } Object.keys(g).forEach((k, i) => this.crediter(k, g[k], s.c.cx, s.c.cz, i, nb[k])); s.sac = []; s.etat = 'libre'; s.pense = 0; this.emit('depot', { x: s.c.cx, z: s.c.cz }); } return;
      }
      if (s.etat === 'ennemi') {
        const e = s.but; if (!e || e.mort || (!e.garde && dMil(e, s.c) > T.rayon + 0.8)) { if (e) e.assaillants = Math.max(0, (e.assaillants || 1) - 1); s.but = null; s.route = null; s.etat = 'libre'; s.pense = 0; return; }
        const d = dist(e, s);
        if (d > 0.24) { s.suivi = (s.suivi || 0) - dt; if (d < 0.8) s.route = [{ x: e.x, z: e.z }]; else if (s.suivi <= 0 || !s.route || !s.route.length) { s.suivi = 0.5; s.route = this.route(s, e, s.voie); } this._marcher(s, vit * 1.15 * dt); s.an = 'walk'; }
        else { s.a = Math.atan2(e.x - s.x, e.z - s.z); s.an = 'attack'; if (!e.cible || e.cible.etat === 'ko') e.cible = s; if (s.cd <= 0) { s.cd = 0.75; s.frappe = this.temps; this._blesser(e, T.degats * (1 + 0.15 * this.amel.epee) * (s.c.f.deg || 1), 'soldat'); } }
        return;
      }
    }

    // ---------- Monstres ----------
    // Vague appelée par le joueur : quelques monstres de plus par nid, butin majoré
    tailleVague() { return Math.min(14, this.nids.reduce((t, n) => t + 2 + n.n, 0)); }
    appeler() { if (this.cdAppel > 0 || !this.nids.length) return false; this._file = this.tailleVague(); this._tFile = 0; this.cdAppel = C.delaiAppel; this.stats.vagues++; this.emit('appel', { n: this._file }); return true; }
    // Fait naître un monstre sur une case (nid ou tour abandonnée)
    _naitre(c, niv, o = {}) {
      if (this.ennemis.length >= C.maxEnnemis) return; const N = BYK.NIDS[niv - 1], dispo = Object.entries(BYK.ENNEMIS).filter(([, e]) => niv >= e.n);
      let r = Math.random() * dispo.reduce((s, [, e]) => s + e.p, 0), k = 'minion'; for (const [n, e] of dispo) { r -= e.p; if (r <= 0) { k = n; break; } }
      const b = BYK.ENNEMIS[k], pv = b.pv * N.f, a = rnd(0, 6.28), ec = c.o === 'ruine' ? 0.8 : 0.2; // relié au château : il attaque et porte plus de butin
      this.ennemis.push({ id: this.id++, k, x: c.cx + Math.sin(a) * ec, z: c.cz + Math.cos(a) * ec, c, nid: c, niv, garde: !!o.garde, camp: !c.suiv || !!o.garde, vers: c.suiv, pv, pvMax: pv, vit: b.vit * rnd(0.9, 1.12), or: b.or * N.or * (o.or || 1) * (c.f.or || 1) * (c.suiv && !o.garde ? 1.5 : 1), gros: b.or > 8, coup: b.coup * Math.pow(1.35, niv - 1), a, voie: rnd(-0.17, 0.17), ne: this.temps, cd: 0, an: 'walk', lent: 0 });
      this.vus[k] = this.vus[k] || 0; this.emit('porte', { x: c.x, z: c.z });
    }
    _nid(c, dt, P) { // chaque nid compte ses monstres : jamais de foule
      c.cd -= dt * P.monstres * P.vit; if (c.cd > 0) return; const N = BYK.NIDS[c.n - 1]; c.cd = N.delai * rnd(0.8, 1.2); let n = 0; for (const e of this.ennemis) if (e.nid === c && !e.mort) n++; if (n < N.max) this._naitre(c, c.n);
    }
    _blesser(e, d, par) {
      if (e.mort) return; e.pv -= d; e.touche = this.temps; this.emit('touche', { x: e.x, z: e.z, d, par });
      if (e.pv <= 0) {
        e.mort = this.temps; this.stats.tues++; this.vus[e.k] = (this.vus[e.k] || 0) + 1; const gain = Math.max(1, Math.round(e.or * (1 + 0.1 * this.amel.butin) * BYK.PERIODES[this.periode].gain));
        this.emit('mort', { x: e.x, z: e.z, k: e.k }); const n = e.gros ? 2 : 1;
        for (let i = 0; i < n; i++) { const g = i ? Math.floor(gain / n) : gain - Math.floor(gain / n) * (n - 1); if (g > 0) this._deposer('coin', g, e.x + rnd(-0.16, 0.16), e.z + rnd(-0.16, 0.16)); }
        if (e.garde && this.siege && !this.ennemis.some((q) => q.garde && !q.mort)) this._prise();
      }
    }
    _zone(x, z, r, d, par) { for (const e of this.ennemis) if (!e.mort && Math.hypot(e.x - x, e.z - z) <= r) this._blesser(e, d, par); }
    _ennemi(e, dt, P) {
      e.cd -= dt; e.lent = Math.max(0, e.lent - dt); const s = e.cible;
      if (s && s.etat === 'ennemi' && s.but === e && dist(s, e) < 0.4) {
        e.an = 'attack'; e.a = Math.atan2(s.x - e.x, s.z - e.z);
        if (e.cd <= 0) { e.cd = 1.1; e.frappe = this.temps; s.pv -= e.coup; if (s.pv <= 0) this._ko(s); } return;
      }
      e.cible = null; e.an = 'walk'; const froid = (e.lent > 0 ? 0.45 : 1) * (e.nid.f.lent || 1) * (1 - 0.06 * this.amel.givre);
      if (e.camp) { // sans chemin, il traîne autour de son nid
        const c = e.nid; if (this.case(c.x, c.z) !== c || (c.o !== 'nest' && c.o !== 'ruine')) { e.mort = this.temps; e.fui = true; return; }
        if (c.suiv && !e.garde) { e.camp = false; e.c = c; e.vers = c.suiv; } else {
          e.pause = (e.pause || 0) - dt; if (e.pause > 0) { e.an = 'idle'; return; } if (e.tx === undefined) { const g = c.o === 'ruine', a = g ? Math.atan2(e.x - c.cx, e.z - c.cz) + rnd(-0.7, 0.7) : rnd(0, 6.28), r = g ? rnd(0.72, 0.9) : rnd(0.12, 0.38); e.tx = c.cx + Math.sin(a) * r; e.tz = c.cz + Math.cos(a) * r; }
          const dx = e.tx - e.x, dz = e.tz - e.z, d = Math.hypot(dx, dz), p = e.vit * 0.5 * froid * dt; if (d <= p) { e.tx = undefined; e.pause = rnd(0.5, 2.2); } else { e.x += (dx / d) * p; e.z += (dz / d) * p; e.a = Math.atan2(dx, dz); } return;
        }
      }
      const n = e.vers;
      if (!n || this.case(n.x, n.z) !== n || n.d < 0) { // le chemin a changé : rejoindre la case reliée la plus proche du château, sinon partir
        const x = Math.round(e.x), z = Math.round(e.z), ici = this.case(x, z), v = ici && ici.suiv ? ici.suiv : D4.map(([a, b]) => this.case(x + a, z + b)).filter((c) => c && c.d >= 0).sort((a, b) => a.d - b.d)[0]; if (v) { e.vers = v; if (ici) e.c = ici; } else { e.mort = this.temps; e.fui = true; } return; }
      let px = n.x, pz = n.z; const dx0 = n.x - e.c.x, dz0 = n.z - e.c.z; px += -dz0 * e.voie; pz += dx0 * e.voie; if (n.t === 'castle') { px -= dx0 * 0.45; pz -= dz0 * 0.45; }
      const dx = px - e.x, dz = pz - e.z, d = Math.hypot(dx, dz), pas = e.vit * P.vit * froid * dt;
      if (d <= pas) {
        e.x = px; e.z = pz;
        if (n.t === 'castle') { this._voler(e); return; }
        e.c = n; e.vers = n.suiv;
      } else { e.x += (dx / d) * pas; e.z += (dz / d) * pas; e.a = Math.atan2(dx, dz); }
    }
    _ko(s) { this.emit('ko', { x: s.x, z: s.z }); for (const b of s.sac) this._deposer(b.k, b.n, s.x + rnd(-0.1, 0.1), s.z + rnd(-0.1, 0.1)); s.sac = []; if (s.but && s.but.assaillants) s.but.assaillants--; this._lacher(s); s.etat = 'dedans'; s.att = 7; }
    _voler(e) {
      e.mort = this.temps; e.fui = true; const veut = 2 + 2 * e.niv; const k = Object.keys(this.res).reduce((a, b) => (this.res[b] > this.res[a] ? b : a));
      if (this.res[k] > 0) { const n = Math.min(this.res[k], veut); this.res[k] -= n; this.stats.voles += n; this.emit('vol', { k, n, x: e.x, z: e.z }); }
      else { const n = Math.min(Math.floor(this.coins), Math.ceil(this.coins * 0.01 + 1)); this.coins -= n; this.emit('vol', { k: 'coin', n, x: e.x, z: e.z }); }
    }

    // ---------- Objets au sol, armes ----------
    // Les pièces proches s'empilent : rien n'est perdu ni crédité sans soldat
    _deposer(k, n, x, z) {
      const plein = this.sol.length >= C.maxObjetsSol; if (k === 'coin') { let m = null, d = plein ? 1e9 : 0.22; for (const o of this.sol) if (o.k === k && !o.pris) { const e = Math.hypot(o.x - x, o.z - z); if (e < d) { d = e; m = o; } } if (m) { m.n += n; return; } }
      if (!plein || k === 'coin') this.sol.push({ id: this.id++, k, n, x, z, ne: this.temps, res: 0 });
    }
    _produire(c, dt, P) {
      if (!sol(c.t) || (c.o && !I[c.o]) || c.t === 'castle' || c.o === 'tower' || c.o === 'nest') return; c.prod -= dt * P.res * P.vit * C.recolte; if (c.prod > 0) return;
      const it = c.o && I[c.o].prod; const taux = it ? it[1] : c.o ? 0.008 : 0.014; c.prod = rnd(0.7, 1.3) / taux;
      const r = Math.random(), bio = I[c.t].bio, k = it ? it[0] : bio && Math.random() < 0.4 ? BYK.BIOMES[bio].res : r < 0.5 ? 'food' : r < 0.78 ? 'wood' : 'iron', a = rnd(0, 6.28), d = c.o ? 0.4 : rnd(0.1, 0.36);
      const q = Math.max(1, Math.floor((it ? it[2] : 2) * C.quantite * P.gain * (c.f.prod || 1) * (1 + 0.1 * this.amel.the) + Math.random()));
      let n = 0, m = null; for (const s of this.sol) if (s.k !== 'coin' && Math.round(s.x) === c.x && Math.round(s.z) === c.z) { n++; if (s.k === k && !s.pris) m = s; } // ce qui pousse grossit l'objet déjà là : moins de choses au sol
      if (m) { if ((m.nb || 1) < 4) { m.nb = (m.nb || 1) + 1; m.n += q; } return; } if (n >= 2) return;
      const x = Math.max(-0.42, Math.min(0.42, Math.sin(a) * d * 1.1)), z = Math.max(-0.42, Math.min(0.42, Math.cos(a) * d * 1.1));
      this._deposer(k, q, c.x + x, c.z + z); this.emit('pousse', { k, x: c.x + x, z: c.z + z });
    }
    _arme(c, dt, P) {
      c.cd -= dt * P.vit * (c.f.cad || 1); const f = (1 + 0.15 * this.amel.epee) * (1 + 0.6 * (this.niveauNid - 1));
      if (c.o === 'spikes') { if (c.cd <= 0) { let n = 0; for (const e of this.ennemis) if (!e.mort && Math.abs(e.x - c.x) < 0.45 && Math.abs(e.z - c.z) < 0.45) { n++; e.lent = 1; this._blesser(e, 7 * f, 'piques'); } if (n) { c.cd = 1.5; c.tir = this.temps; this.emit('piques', { x: c.x, z: c.z }); } } return; }
      if (c.o === 'mine') { if (c.cd <= 0 && this.ennemis.some((e) => !e.mort && Math.hypot(e.x - c.x, e.z - c.z) < 0.24)) { c.cd = 9; c.tir = this.temps; this.emit('explosion', { x: c.x, z: c.z, r: 0.75 }); this._zone(c.x, c.z, 0.75, 42 * f, 'mine'); } return; }
      const W = BYK.ARMES[c.o]; if (!W) return; let b = null, bd = -1;
      for (const e of this.ennemis) { if (e.mort) continue; const d = dist(e, c); if (d < W.rayon && (b === null || e.c.d < bd)) { b = e; bd = e.c.d; } }
      if (!b) return; c.a = Math.atan2(b.x - c.x, b.z - c.z);
      if (c.cd <= 0) { c.cd = W.cd; c.tir = this.temps; const t = dist(b, c) / W.vit; this.tirs.push({ k: c.o, x0: c.x, z0: c.z, x: b.x + Math.sin(b.a) * b.vit * t * (b.an === 'walk' ? 1 : 0), z: b.z + Math.cos(b.a) * b.vit * t * (b.an === 'walk' ? 1 : 0), t: 0, duree: Math.max(0.12, t), d: W.degats * f, zone: W.zone, cible: b }); this.emit('tir', { k: c.o, x: c.x, z: c.z, a: c.a }); }
    }

    // ---------- Pas de temps ----------
    tick(dt) {
      dt = Math.min(dt, 0.1); const avant = this.periode; this.temps += dt; const per = this.periode; if (per !== avant || per !== this._per) { if (this._per) this.emit('periode', { p: per }); this._per = per; }
      const P = BYK.PERIODES[per];
      this.niveauNid = 1; for (const n of this.nids) { this.niveauNid = Math.max(this.niveauNid, n.n); this._nid(n, dt, P); }
      this.cdAppel = Math.max(0, this.cdAppel - dt); if (this._file > 0 && (this._tFile -= dt) <= 0) { this._tFile = 0.3; this._file--; const n = this.nids[this._file % Math.max(1, this.nids.length)]; if (n) this._naitre(n, n.n, { or: C.butinAppel }); }
      for (const c of this.cases.values()) { if (c.o && BYK.ARME(c.o)) this._arme(c, dt, P); else this._produire(c, dt, P); }
      if (this.quete < BYK.TUTO) { const q = this.queteCourante(); if (q.val >= q.but && (this._tTuto = (this._tTuto || 0) + dt) > 0.8) { this._tTuto = 0; this.reclamerQuete(); this.emit('etape', { or: q.or, n: this.quete }); } }
      for (const e of this.ennemis) if (!e.mort) this._ennemi(e, dt, P);
      for (const s of this.soldats) this._soldat(s, dt, P);
      for (const t of this.tirs) { t.t += dt; if (t.t >= t.duree) { t.fini = true; if (t.zone) { this.emit('explosion', { x: t.x, z: t.z, r: t.zone }); this._zone(t.x, t.z, t.zone, t.d, t.k); } else if (t.cible && !t.cible.mort) this._blesser(t.cible, t.d, t.k); } else if (!t.zone && t.cible) { t.x = t.cible.x; t.z = t.cible.z; } }
      if (this.tirs.length) this.tirs = this.tirs.filter((t) => !t.fini);
      this.ennemis = this.ennemis.filter((e) => !e.mort || this.temps - e.mort < 0.9); this.sol = this.sol.filter((o) => !o.pris);
      this._tGain += dt; if (this._tGain >= 10) { const r = this._gain / this._tGain; this.revenu = this.revenu ? this.revenu * 0.9 + r * 0.1 : r; this._gain = 0; this.rythme = this.rythme * 0.9 + ((this.stats.tues - this._tuesAvant) / this._tGain) * 0.1; this._tuesAvant = this.stats.tues; this._tGain = 0; this.missions(); }
    }
  }
  BYK.Sim = Sim;
})();

}
};
gdjs.RoyaumeCode.userFunc0x914d88 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Généré par tools/injecter.mjs à partir de src/ : ne pas modifier ici.
if (!globalThis.BYK.lot1) { globalThis.BYK.lot1 = true;
// ==== src/03-rendu.js ====
// Rendu 3D : tout est instancié (un appel de dessin par modèle). 1 unité = 1 tuile, Y vers le haut.
(() => {
  const D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]], PI = Math.PI;
  const TAILLE = 0.115; // échelle des personnages : environ un quart de tuile, un cinquième de tour
  const OBJ = 0.14; // taille des ressources au sol
  // Morceaux posés pour chaque objet : [modèle, dx, dz, échelle, rotation]
  const PIECES = {
    tree: [['tree', -0.2, -0.16, 0.62, 0], ['tree', 0.2, -0.08, 0.5, 1], ['tree', -0.02, 0.2, 0.56, 2]],
    bigtree: [['bigtree', -0.14, -0.14, 0.8, 0], ['bigtree', 0.22, 0.02, 0.62, 2], ['tree', -0.1, 0.24, 0.55, 1]],
    wheat: [['wheat', 0, 0, 0.78, 0]],
    pumpkin: [['pumpkin', -0.2, -0.12, 0.27, 0], ['pumpkin', 0.18, -0.18, 0.22, 2], ['pumpkin', 0.06, 0.18, 0.31, 4]],
    rocks: [['pebble', -0.12, -0.1, 0.95, 0], ['pebble', 0.2, 0.04, 0.7, 2], ['pebble', -0.1, 0.24, 0.5, 4]], crystal: [['crystal', 0, 0, 0.55, 0]],
    mill: [['mill', 0, 0, 0.66, 0.8]],
    maple: [['bigtree', -0.15, -0.12, 0.8, 0, 'feu'], ['maple', 0.2, 0.14, 0.52, 2]], champis: [['champis', -0.18, -0.12, 0.26, 0], ['champi', 0.2, 0, 0.24, 1], ['champi', -0.05, 0.24, 0.18, 3]],
    sakura: [['bigtree', -0.15, -0.12, 0.8, 0, 'rose'], ['bigtree', 0.2, 0.08, 0.64, 2, 'rose']], fleurs: [['fleur', -0.22, -0.18, 0.2, 0], ['fleur', 0.18, -0.2, 0.17, 1], ['fleur', 0, 0.04, 0.2, 3], ['fleur', -0.2, 0.22, 0.17, 5], ['fleur', 0.22, 0.2, 0.19, 2]],
    snowtree: [['snowBigTree', -0.14, -0.14, 0.78, 0], ['snowTree', 0.22, 0.02, 0.62, 2], ['snowTree', -0.08, 0.24, 0.55, 1]], ice: [['ice', 0, 0, 0.62, 0]], snowman: [['snowman', 0, 0, 0.42, 0.8]],
    cactus: [['cactus', -0.16, -0.1, 0.4, 0], ['cactus2', 0.18, 0.12, 0.28, 1], ['cactus2', -0.08, 0.25, 0.2, 3]], palm: [['palm', -0.12, -0.1, 0.62, 0], ['palm', 0.2, 0.14, 0.46, 2]],
    spikes: [['spikes', 0, 0, 0.42, 0]], mine: [['bomb', 0, 0, 0.2, 0]],
  };
  const SOLS = { grass: ['tile', 'herbe'], solAutomne: ['tile', 'automne'], solCerisier: ['tile', 'cerisier'], solHiver: ['snowTile', null], solDesert: ['tile', 'desert'] };
  const RUINE = [['tower2', 0, 0, 0, 1.2]]; // une vieille tour assombrie, entourée d'éboulis
  const TOURS = [['tower1', 1.12], ['tower2', 1.22], ['tower3', 1.3]], CHATEAU = [['castle1', 1.95], ['castle2', 2.05], ['castle3', 2.2]]; // tour sur 2 x 2 cases, château sur 3 x 3
  const ARME = { cannon: 0.58, ballista: 0.58, catapult: 0.64 };
  const AMBIANCES = { // ciel haut, ciel bas, soleil, intensité, ciel hémi, sol hémi, intensité, teinte herbe + force, teinte arbres + force
    calme: ['#cfe8ea', '#fdf1dc', '#ffe9c4', 2.1, '#ffffff', '#cdd9a8', 1.75, '#7fcf6a', 0.55, '#4fae62', 0.35],
    pluie: ['#8fa9bd', '#c4d2d6', '#dfe9f2', 1.1, '#dbe8f5', '#8fa59a', 1.7, '#5fb074', 0.6, '#3f9468', 0.5],
    nuit: ['#141c3d', '#2f3c6e', '#9db7ff', 0.75, '#8298e2', '#3a3f6e', 1.6, '#4f9a78', 0.55, '#35786a', 0.5],
    cerisiers: ['#fbd3df', '#fff3ea', '#ffe3cf', 2.2, '#fff4f7', '#e4cfae', 1.75, '#97d67a', 0.6, '#ff9fc4', 0.95],
    famine: ['#dcb98a', '#f6e6c4', '#ffd79a', 2.1, '#fff0d8', '#c9ab74', 1.55, '#cdb562', 0.9, '#b08a4c', 0.85],
  };
  const col = (h) => new THREE.Color(h);
  const V = () => new THREE.Vector3();

  class Rendu {
    constructor(scene, modeles) {
      this.scene = scene; this.layer = scene.getLayer(''); this.R = this.layer.getRenderer(); this.cam = this.R.getThreeCamera();
      this.root = new THREE.Group(); this.root.rotation.x = PI / 2; this.root.scale.set(100, 100, -100); this.R.getThreeGroup().add(this.root);
      this.cible = { x: 0.45, z: 0.45 }; this.d = 26; this.dVoulu = 26; this.flux = 1; this.yaw = PI / 4; this.pitch = 0.88; this.t = 0; this.secousse = 0;
      this.geo = modeles; this.lots = new Map(); this.naissances = new Map(); this.version = -1; this.parts = [];
      this.u = { herbe: { value: col('#7fcf6a') }, herbeF: { value: 0.5 }, arbre: { value: col('#4fae62') }, arbreF: { value: 0.3 }, automne: { value: col('#e0954a') }, automneF: { value: 1 }, cerisier: { value: col('#f3a9c6') }, cerisierF: { value: 0.9 }, desert: { value: col('#f0cf86') }, desertF: { value: 1 }, rose: { value: col('#ff9fc4') }, roseF: { value: 1 }, feu: { value: col('#e2571c') }, feuF: { value: 1 } };
      this.mat = this._matiere(null); this.matHerbe = this._matiere('herbe'); this.matArbre = this._matiere('arbre'); this.mats = { herbe: this.matHerbe, automne: this._matiere('automne'), cerisier: this._matiere('cerisier'), desert: this._matiere('desert'), rose: this._matiere('rose'), feu: this._matiere('feu') };
      this._lumieres(); this._ciel(); this._unites(); this._effets(); this.appliquerPeriode('calme', true);
    }
    // Matière partagée : couleurs par sommet, et teinte des verts selon la période
    _matiere(teinte) {
      const m = new THREE.MeshLambertMaterial({ vertexColors: true }); if (!teinte) return m;
      m.onBeforeCompile = (s) => {
        s.uniforms.uT = this.u[teinte]; s.uniforms.uF = this.u[teinte + 'F'];
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec3 uT; uniform float uF;')
          .replace('#include <color_vertex>', '#include <color_vertex>\nfloat vert = smoothstep(0.0, 0.10, vColor.g - max(vColor.r, vColor.b)); float lum = dot(vColor.rgb, vec3(0.3,0.6,0.1)); vColor.rgb = mix(vColor.rgb, uT * (0.55 + lum * 1.6), vert * uF);');
      };
      m.customProgramCacheKey = () => 'teinte-' + teinte; return m;
    }
    _lumieres() {
      this.hemi = new THREE.HemisphereLight('#fff', '#cda', 1.6); this.hemi.position.set(0, 1, 0); this.root.add(this.hemi);
      const s = (this.soleil = new THREE.DirectionalLight('#ffe9c4', 2)); s.position.set(-7, 11, 3.5); s.castShadow = true;
      s.shadow.mapSize.set(2048, 2048); s.shadow.bias = -0.0006; s.shadow.normalBias = 0.02; s.shadow.radius = 3; this.root.add(s, s.target);
      const rd = this.scene.getGame().getRenderer().getThreeRenderer(); this.three = rd; rd.shadowMap.enabled = true; rd.shadowMap.type = THREE.PCFSoftShadowMap; rd.shadowMap.autoUpdate = false; rd.shadowMap.needsUpdate = true;
      const sol = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ opacity: 0.13, color: '#3a4a50' })); sol.rotation.x = -PI / 2; sol.position.y = -0.205; sol.receiveShadow = true; this.root.add(sol);
    }
    _ciel() {
      this.ciel = { haut: { value: col('#cfe8ea') }, bas: { value: col('#fdf1dc') } };
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
      const m = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { h: this.ciel.haut, b: this.ciel.bas }, vertexShader: 'varying float v; void main(){ v = position.y*0.5+0.5; gl_Position = vec4(position.xy, 1.0, 1.0); }', fragmentShader: 'uniform vec3 h; uniform vec3 b; varying float v; void main(){ gl_FragColor = vec4(mix(b,h,smoothstep(0.0,1.0,v)),1.0);\n#include <colorspace_fragment>\n }' });
      const q = new THREE.Mesh(g, m); q.frustumCulled = false; q.renderOrder = -1000; this.root.add(q);
    }
    // Lot instancié extensible
    lot(nom, mat, { ombre = true, geo, dyn = false } = {}) {
      const id = nom + (mat ? mat.uuid : ''); let l = this.lots.get(id); if (l) return l;
      l = { n: 0, cap: 0, mesh: null, geo: geo || this.geo.get(nom), mat: mat || this.mat, ombre, dyn }; this.lots.set(id, l); this._grandir(l, 16); return l;
    }
    _grandir(l, cap) {
      const old = l.mesh; const m = new THREE.InstancedMesh(l.geo, l.mat, cap); m.frustumCulled = false; m.castShadow = l.ombre === true; m.receiveShadow = l.ombre !== 'non';
      if (l.dyn) m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      if (old) { m.instanceMatrix.array.set(old.instanceMatrix.array); if (old.instanceColor) { m.setColorAt(0, col('#fff')); m.instanceColor.array.set(old.instanceColor.array); } m.renderOrder = old.renderOrder; this.root.remove(old); old.dispose(); }
      m.count = 0; l.mesh = m; l.cap = cap; this.root.add(m);
    }
    ajouter(l, x, y, z, ry = 0, sx = 1, sy = sx, sz = sx, couleur) {
      if (l.n >= l.cap) { const n = l.n; this._grandir(l, l.cap * 2); l.n = n; }
      const c = Math.cos(ry), s = Math.sin(ry), a = l.mesh.instanceMatrix.array, o = l.n * 16;
      a[o] = c * sx; a[o + 1] = 0; a[o + 2] = -s * sx; a[o + 3] = 0; a[o + 4] = 0; a[o + 5] = sy; a[o + 6] = 0; a[o + 7] = 0; a[o + 8] = s * sz; a[o + 9] = 0; a[o + 10] = c * sz; a[o + 11] = 0; a[o + 12] = x; a[o + 13] = y; a[o + 14] = z; a[o + 15] = 1;
      if (couleur) l.mesh.setColorAt(l.n, couleur); else if (l.mesh.instanceColor) l.mesh.setColorAt(l.n, this.blanc || (this.blanc = col('#fff'))); return l.n++;
    }
    vider(ls) { for (const l of ls) l.n = 0; }
    finir(ls) { for (const l of ls) { l.mesh.count = l.n; l.mesh.visible = l.n > 0; l.mesh.instanceMatrix.needsUpdate = true; if (l.mesh.instanceColor) l.mesh.instanceColor.needsUpdate = true; } }

    // Personnages : poses précalculées lues dans une texture, mélange de deux poses par instance
    _unites() {
      this.persos = {};
      for (const k of ['knight', 'minion', 'rogue', 'warrior', 'mage']) {
        const g0 = this.geo.get('char-' + k); if (!g0) continue; const cap = k === 'knight' ? 160 : 90;
        const n = g0.attributes.position.count, g = new THREE.BufferGeometry(); for (const a of ['position', 'normal', 'color']) { const b = g0.attributes[a], v = new Float32Array(n * 3); for (let i = 0; i < n; i++) { v[i * 3] = b.getX(i); v[i * 3 + 1] = b.getY(i); v[i * 3 + 2] = b.getZ(i); } g.setAttribute(a, new THREE.BufferAttribute(v, 3)); } g.setIndex(g0.index); // le GLB entrelace tout avec un pas de plus de 255 octets, refusé par WebGL
        const F = 25, data = new Float32Array(n * F * 2 * 4);
        if (g0.attributes._p0) for (let f = 0; f < F; f++) { const lit = (a) => (a.isInterleavedBufferAttribute ? [a.data.array, a.data.stride, a.offset] : [a.array, a.itemSize, 0]); const [P, ps, po] = lit(g0.attributes['_p' + f]), [N, ns, no] = lit(g0.attributes['_n' + f]); for (let i = 0; i < n; i++) { const o = (f * 2 * n + i) * 4, r = ((f * 2 + 1) * n + i) * 4; data[o + 3] = data[r + 3] = 1; for (let c = 0; c < 3; c++) { data[o + c] = P[i * ps + po + c] / 4096; data[r + c] = N[i * ns + no + c] / 127; } } }
        else for (let f = 0; f < F; f++) for (let i = 0; i < n; i++) { const o = (f * 2 * n + i) * 4, r = ((f * 2 + 1) * n + i) * 4, a = g.attributes.position, b = g.attributes.normal; const w = f >= 4 && f < 12 ? Math.abs(Math.sin((f - 4) * 0.785)) * 0.35 : 0; data[o] = a.getX(i); data[o + 1] = a.getY(i) + w; data[o + 2] = a.getZ(i); data[r] = b.getX(i); data[r + 1] = b.getY(i); data[r + 2] = b.getZ(i); }
        const tex = new THREE.DataTexture(data, n, F * 2, THREE.RGBAFormat, THREE.FloatType); tex.needsUpdate = true;
        g.setAttribute('aV', new THREE.Float32BufferAttribute(Float32Array.from({ length: n }, (_, i) => i), 1));
        const anim = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4); anim.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aAnim', anim);
        const m = new THREE.MeshLambertMaterial({ vertexColors: true });
        m.onBeforeCompile = (s) => {
          s.uniforms.uPoses = { value: tex };
          s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform highp sampler2D uPoses; attribute float aV; attribute vec4 aAnim; varying float vTouche;\nvec3 pose(float f, int k){ return texelFetch(uPoses, ivec2(int(aV), int(f)*2+k), 0).xyz; }')
            .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normalize(mix(pose(aAnim.x,1), pose(aAnim.y,1), aAnim.z));')
            .replace('#include <begin_vertex>', 'vec3 transformed = mix(pose(aAnim.x,0), pose(aAnim.y,0), aAnim.z); vTouche = aAnim.w;');
          s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTouche;').replace('#include <opaque_fragment>', 'outgoingLight = mix(outgoingLight, vec3(1.0), vTouche);\n#include <opaque_fragment>');
        };
        const l = { n: 0, cap, geo: g, mat: m, ombre: 'non', dyn: true, anim }; const im = new THREE.InstancedMesh(g, m, cap); im.frustumCulled = false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); l.mesh = im; this.root.add(im); this.persos[k] = l;
      }
    }
    perso(k, x, y, z, a, e, an, phase, touche) {
      const l = this.persos[k]; if (!l || l.n >= l.cap) return; let f0, f1, m;
      if (an === 'walk') { const p = (phase * 8) % 8, i = Math.floor(p); f0 = 4 + i; f1 = 4 + ((i + 1) % 8); m = p - i; }
      else if (an === 'attack' || an === 'pick') { const p = Math.min(5.999, Math.max(0, phase) * 6), i = Math.floor(p); f0 = 12 + i; f1 = 13 + i; m = p - i; }
      else if (an === 'death') { const p = Math.min(4.999, Math.max(0, phase) * 5), i = Math.floor(p); f0 = 19 + i; f1 = 20 + i; m = p - i; }
      else { const p = (phase * 2) % 4, i = Math.floor(p); f0 = i; f1 = (i + 1) % 4; m = p - i; }
      const n = this.ajouter(l, x, y, z, a, e), o = n * 4, A = l.anim.array; A[o] = f0; A[o + 1] = f1; A[o + 2] = m; A[o + 3] = touche || 0;
    }

    _effets() {
      const rond = new THREE.CircleGeometry(1, 10); rond.rotateX(-PI / 2);
      this.lOmbre = this.lot('_ombre', new THREE.MeshBasicMaterial({ color: '#1d3326', transparent: true, opacity: 0.22, depthWrite: false }), { ombre: 'non', geo: rond, dyn: true });
      const cube = new THREE.BoxGeometry(1, 1, 1);
      this.lCube = this.lot('_cube', new THREE.MeshBasicMaterial({ color: '#fff' }), { ombre: 'non', geo: cube, dyn: true });
      this.lPluie = this.lot('_pluie', new THREE.MeshBasicMaterial({ color: '#d6ecff', transparent: true, opacity: 0.55 }), { ombre: 'non', geo: cube, dyn: true });
      const carre = new THREE.PlaneGeometry(0.9, 0.9); carre.rotateX(-PI / 2);
      this.lCase = this.lot('_case', new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.5, depthWrite: false }), { ombre: 'non', geo: carre, dyn: true });
      const halo = new THREE.RingGeometry(0.001, 1, 28, 7); halo.rotateX(-PI / 2); const hc = new Float32Array(halo.attributes.position.count * 3); for (let i = 0; i < hc.length; i += 3) { const k = (1 - Math.min(1, Math.hypot(halo.attributes.position.array[i], halo.attributes.position.array[i + 2]))) ** 2.2; hc[i] = k; hc[i + 1] = k * 0.5; hc[i + 2] = k * 0.16; } halo.setAttribute('color', new THREE.BufferAttribute(hc, 3));
      this.matHalo = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }); this.lHalo = this.lot('_halo', this.matHalo, { ombre: 'non', geo: halo });
      const an = new THREE.RingGeometry(0.965, 1, 56); an.rotateX(-PI / 2); this.anneau = new THREE.Mesh(an, new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.85, depthWrite: false })); this.anneau.visible = false; this.root.add(this.anneau);
      const dq = new THREE.CircleGeometry(0.965, 56); dq.rotateX(-PI / 2); const dm = new THREE.Mesh(dq, new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0.12, depthWrite: false })); this.anneau.add(dm);
      this.gouttes = Array.from({ length: 170 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random(), v: 0.8 + Math.random() * 0.5 }));
      this.forcePluie = 0; this.forcePetales = 0;
    }
    particule(x, y, z, n, couleurs, o = {}) {
      const { v = 1, h = 1.6, t = 0.045, vie = 0.6, g = 5 } = o;
      for (let i = 0; i < n && this.parts.length < 420; i++) { const a = Math.random() * 6.28, r = Math.random() * v; this.parts.push({ x, y, z, vx: Math.sin(a) * r, vz: Math.cos(a) * r, vy: (0.4 + Math.random() * 0.6) * h, t: t * (0.6 + Math.random() * 0.8), vie: vie * (0.6 + Math.random() * 0.7), age: 0, g, c: col(couleurs[i % couleurs.length]), r: Math.random() * 6 }); }
    }
    appliquerPeriode(p, direct) {
      const A = AMBIANCES[p], c = (h) => col(h); this.vise = { haut: c(A[0]), bas: c(A[1]), sol: c(A[2]), si: A[3], hc: c(A[4]), hs: c(A[5]), hi: A[6], he: c(A[7]), hef: A[8], ar: c(A[9]), arf: A[10], pluie: p === 'pluie' ? 1 : 0, petales: p === 'cerisiers' ? 1 : 0, halo: p === 'nuit' ? 0.75 : 0 };
      if (direct) this._ambiance(1);
    }
    _ambiance(k) {
      const v = this.vise, m = (a, b) => a + (b - a) * k; this.ciel.haut.value.lerp(v.haut, k); this.ciel.bas.value.lerp(v.bas, k); this.soleil.color.lerp(v.sol, k); this.soleil.intensity = m(this.soleil.intensity, v.si);
      this.hemi.color.lerp(v.hc, k); this.hemi.groundColor.lerp(v.hs, k); this.hemi.intensity = m(this.hemi.intensity, v.hi); this.u.herbe.value.lerp(v.he, k); this.u.herbeF.value = m(this.u.herbeF.value, v.hef); this.u.arbre.value.lerp(v.ar, k); this.u.arbreF.value = m(this.u.arbreF.value, v.arf);
      this.forcePluie = m(this.forcePluie, v.pluie); this.forcePetales = m(this.forcePetales, v.petales); this.matHalo.opacity = m(this.matHalo.opacity, v.halo);
    }

    // ---------- Royaume : reconstruit quand il change ou qu'une pose s'anime ----------
    naitre(x, z) { this.naissances.set(BYK.key(x, z), this.t); }
    _chemin(sim, c) {
      const v = D4.map(([dx, dz]) => { const q = sim.case(c.x + dx, c.z + dz); return q && (q.t === 'path' || q.t === 'castle' || q.o === 'nest'); }), n = v.filter(Boolean).length;
      const T = { 1: ['tile-end', [2]], 3: ['tile-split', [0, 1, 2]], 4: ['tile-crossing', [0, 1, 2, 3]] }; let [nom, base] = n === 0 ? ['tile-dirt', []] : n === 2 ? ((v[0] && v[1]) || (v[2] && v[3]) ? ['tile-straight', [2, 3]] : ['tile-corner', [0, 2]]) : T[n];
      for (let r = 0; r < 4; r++) { const a = (r * PI) / 2, ok = base.every((i) => { const [dx, dz] = D4[i], x = Math.round(dx * Math.cos(a) + dz * Math.sin(a)), z = Math.round(-dx * Math.sin(a) + dz * Math.cos(a)); return v[D4.findIndex(([p, q]) => p === x && q === z)]; }); if (ok) return [nom, a]; }
      return [nom, 0];
    }
    _royaume(sim) {
      if (!this.statiques) this.statiques = new Set(); this.vider(this.statiques); this.clair = this.clair || col('#ffffff'); this.sombre = this.sombre || col('#e9efe4'); this.pierre = this.pierre || new THREE.Color(0.62, 0.66, 0.78); this.gris = this.gris || col('#8d8a94'); this.armes = []; let anime = false;
      const mets = (nom, mat, ...a) => { const l = this.lot(nom, mat); this.statiques.add(l); this.ajouter(l, ...a); };
      const cache = this.enMain;
      for (const c of sim.cases.values()) {
        const nk = BYK.key(c.x, c.z), nt = this.naissances.get(nk); let e = 1, chute = 0;
        if (nt !== undefined) { const k = (this.t - nt) / 0.45; if (k >= 1) this.naissances.delete(nk); else { anime = true; e = 1 + Math.sin(k * PI * 1.5) * (1 - k) * 0.45 - (1 - k) * (1 - k); chute = (1 - k) * (1 - k) * 0.5; } }
        const tuileNeuve = !c.o && nt !== undefined, et = tuileNeuve ? Math.max(0.05, e) : 1, yt = -0.2 - (tuileNeuve ? chute * 0.4 : 0);
        if (c.t === 'path') { const [n, a] = this._chemin(sim, c); mets(n, this.matHerbe, c.x, yt, c.z, a, et, 1, et); }
        else if (c.o === 'nest') { mets('gate', this.matHerbe, c.x, 0.004, c.z, 0, 0.8 * Math.max(0.05, e)); mets('tile-dirt', null, c.x, yt, c.z, 0, et, 1, et, this.pierre); }
        else { const [m, t] = SOLS[c.t] || SOLS.grass; mets(m, t ? this.mats[t] : null, c.x, yt, c.z, 0, et, 1, et, (c.x + c.z) & 1 ? this.clair : this.sombre); }
        if (c.t === 'grass' && !c.o && c.h % 3 === 0) { const a = c.h; mets(c.h % 2 ? 'rocks' : 'pebble', c.h % 2 ? this.matArbre : null, c.x + Math.sin(a) * 0.25, 0, c.z + Math.cos(a) * 0.25, a, (c.h % 2 ? 0.26 : 0.4) * et); }
        if (c.t === 'castle' && !c.x && !c.z) { const [m, s] = CHATEAU[BYK.stade(sim.chateau) - 1]; const k = Math.max(0.1, e); mets(m, null, c.x, 0, c.z, 0, s * (2 - k), s * k, s * (2 - k)); }
        if (!c.o || c.o === 'partie' || cache === c) continue; const ob = Math.max(0.05, e), y = chute * 0.8;
        if (c.o === 'nest') { for (let i = 0; i < Math.min(8, c.n); i++) { const a = 0.6 + i * 0.785; mets('pebble', null, c.x + Math.sin(a) * 0.4, y, c.z + Math.cos(a) * 0.4, a, 0.45 * ob); } } // une pierre par niveau
        else if (c.o === 'ruine') this._ruine(mets, c.cx, c.cz);
        else if (c.o === 'tower') { const [m, s0] = TOURS[BYK.stade(c.n) - 1], s = s0 * (1 + c.n * 0.012); mets(m, null, c.cx, y, c.cz, 0, s * (2 - ob), s * ob, s * (2 - ob)); }
        else if (ARME[c.o]) this.armes.push(c);
        else for (const [m, dx, dz, s, r, tm] of PIECES[c.o]) { if (c.o === 'mine') { this.armes.push(c); break; } mets(m, tm ? this.mats[tm] : /^(big)?tree/.test(m) ? this.matArbre : null, c.x + dx, y, c.z + dz, r + (c.h % 4) * (c.o === 'spikes' ? 0 : 1.57), s * (2 - ob) * (0.92 + (c.h % 7) * 0.025), s * ob, s * (2 - ob)); }
      }
      for (const r of sim.ruines) if (r.etat === 1) { const [m, t] = SOLS[r.biome ? BYK.BIOMES[r.biome].sol : 'grass']; for (let i = 0; i < 4; i++) mets(m, t ? this.mats[t] : null, r.x + (i & 1), -0.2, r.z + (i >> 1), 0, 1, 1, 1, this.gris); this._ruine(mets, r.x + 0.5, r.z + 0.5); if (r.biome) { const [q, , , e, , tm] = PIECES[BYK.BIOMES[r.biome].vig][0]; mets(q, tm ? this.mats[tm] : null, r.x + 1.15, 0, r.z - 0.15, 0, e); } }
      this.finir(this.statiques); this.lHalo.n = 0; for (const c of sim.cases.values()) if (c.o === 'tower' || (c.t === 'castle' && !c.x && !c.z)) this.ajouter(this.lHalo, c.cx, 0.012, c.cz, 0, c.t === 'castle' ? 3 : 2); this.finir([this.lHalo]);
      // La carte d'ombres suit la taille du royaume et n'est recalculée qu'ici
      let x0 = 0, x1 = 0, z0 = 0, z1 = 0; for (const c of sim.cases.values()) { x0 = Math.min(x0, c.x); x1 = Math.max(x1, c.x); z0 = Math.min(z0, c.z); z1 = Math.max(z1, c.z); } const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, r = Math.hypot(x1 - x0, z1 - z0) / 2 + 2.5, so = this.soleil, sc = so.shadow.camera; so.position.set(mx - 7 * 4, 11 * 4, mz + 3.5 * 4); so.target.position.set(mx, 0, mz); if (Math.abs(sc.right - r) > 0.01) { sc.left = sc.bottom = -r; sc.right = sc.top = r; sc.near = 0.5; sc.far = 130; sc.updateProjectionMatrix(); }
      this.ombresSales = 2; return anime;
    }

    _ruine(mets, x, z) { for (const [m, dx, y, dz, s] of RUINE) mets(m, null, x + dx, y, z + dz, 0.4, s, s, s, this.gris); for (let i = 0; i < 3; i++) mets('pebble', null, x + Math.sin(i * 2.3 + 1) * 0.85, 0, z + Math.cos(i * 2.3 + 1) * 0.85, i, 0.9); }

    // ---------- Image ----------
    maj(sim, dt, ui) {
      this.t += dt; const T = sim.temps; this._ambiance(Math.min(1, dt * 1.6));
      if (this.version !== sim.version || this.anime || this.sale) { this.version = sim.version; this.sale = false; this.anime = this._royaume(sim); }
      const dyn = (this.dyn = this.dyn || new Set()); this.vider(dyn); const lot = (n, m) => { const l = this.lot(n, m, { dyn: true, ombre: 'non' }); dyn.add(l); return l; };
      for (const l of [this.lOmbre, this.lCube, this.lPluie, this.lCase]) { l.n = 0; dyn.add(l); } for (const k in this.persos) { this.persos[k].n = 0; }
      // Armes orientées vers leur cible, avec recul
      for (const c of this.armes) {
        const nt = this.naissances.get(BYK.key(c.x, c.z)), k = nt === undefined ? 1 : Math.min(1, (this.t - nt) / 0.4), e = k < 1 ? Math.max(0.05, 1 + Math.sin(k * PI * 1.5) * (1 - k) * 0.4 - (1 - k) * (1 - k)) : 1;
        if (c.o === 'mine') { const pr = c.cd <= 0, s = 0.21 * (pr ? 1 + Math.sin(T * 6) * 0.05 : 0.45) * e; this.ajouter(lot('bomb', this.mat), c.x, 0, c.z, 0.6, s); this.ajouter(this.lOmbre, c.x, 0.012, c.z, 0, 0.12); continue; }
        c.va = c.va === undefined ? c.h : c.va; const da = Math.atan2(Math.sin((c.a ?? c.h) - c.va), Math.cos((c.a ?? c.h) - c.va)); c.va += da * Math.min(1, dt * 9); const rec = Math.max(0, 1 - (T - (c.tir ?? -9)) * 5) * 0.09, s = ARME[c.o] * e;
        this.ajouter(lot(c.o, this.mat), c.x - Math.sin(c.va) * rec, 0, c.z - Math.cos(c.va) * rec, c.va, s, s * (1 + rec), s); this.ajouter(this.lOmbre, c.x, 0.012, c.z, 0, 0.25);
      }
      for (const s of sim.soldats) {
        if (s.etat === 'dedans') continue; const ne = Math.min(1, (T - s.t0) * 4), e = TAILLE * (0.3 + 0.7 * ne) * (1 + Math.min(4, s.c.n - 1) * 0.04);
        const ph = s.an === 'attack' ? (T - (s.frappe ?? -9)) / 0.6 : s.an === 'pick' ? 1 - Math.min(1, s.att / 0.45) : (T + s.id * 0.37) * (s.an === 'walk' ? 1.25 : 0.6);
        this.perso('knight', s.x, 0, s.z, s.a, e, s.an, ph); this.ajouter(this.lOmbre, s.x, 0.014, s.z, 0, 0.08);
        s.sac.slice(0, 4).forEach((b, i) => this._objet(lot, b.k, s.x - Math.sin(s.a) * 0.06, 0.26 + i * 0.065 + Math.abs(Math.sin(T * 9 + s.id)) * 0.012, s.z - Math.cos(s.a) * 0.045, s.a + 1.57, 0.6));
      }
      for (const m of sim.ennemis) {
        const age = T - m.ne, e = TAILLE * (m.k === 'warrior' ? 1.22 : m.k === 'mage' ? 1.1 : 1) * Math.min(1, 0.2 + age * 2.5), touche = Math.max(0, 1 - (T - (m.touche ?? -9)) * 7) * 0.85; let y = 0, an = m.an, ph = (T + m.id * 0.31) * m.vit * 3.1;
        if (m.mort) { const k = (T - m.mort) / 0.9; if (m.fui) { this.perso(m.k, m.x, 0, m.z, m.a, e * Math.max(0.01, 1 - k * 3), 'walk', ph); continue; } an = 'death'; ph = k * 1.6; y = -Math.max(0, k - 0.65) * 0.3; }
        else if (an === 'attack') ph = (T - (m.frappe ?? -9)) / 0.8;
        this.perso(m.k, m.x, y, m.z, m.a, e, an, ph, touche); if (!m.mort) this.ajouter(this.lOmbre, m.x, 0.014, m.z, 0, 0.06);
      }
      for (const o of sim.sol) { const a = T - o.ne, k = Math.min(1, a * 3.5), saut = Math.sin(Math.min(1, a * 2.2) * PI) * 0.16; this._objet(lot, o.k, o.x, saut + (o.k === 'coin' ? 0.02 : 0), o.z, o.k === 'coin' ? T * 0.9 + o.id : o.id, k * Math.min(1.35, 1 + ((o.nb || 1) - 1) * 0.12)); this.ajouter(this.lOmbre, o.x, 0.013, o.z, 0, 0.045 * k); }
      for (const t of sim.tirs) { const k = t.t / t.duree, x = t.x0 + (t.x - t.x0) * k, z = t.z0 + (t.z - t.z0) * k, a = Math.atan2(t.x - t.x0, t.z - t.z0); if (t.k === 'ballista') this.ajouter(lot('arrow', this.mat), x, 0.24 - k * 0.12, z, a, 0.5); else this.ajouter(lot(t.k === 'cannon' ? 'ball' : 'boulder', this.mat), x, 0.2 + Math.sin(k * PI) * (t.k === 'cannon' ? 0.22 : 0.8) - k * 0.12, z, T * 5, t.k === 'cannon' ? 0.45 : 0.5); }
      // Particules
      const P = this.parts; for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.age += dt; if (p.age >= p.vie) { P[i] = P[P.length - 1]; P.pop(); continue; } p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < 0.01) { p.y = 0.01; p.vy *= -0.35; p.vx *= 0.6; p.vz *= 0.6; } const s = p.t * (1 - (p.age / p.vie) ** 2); this.ajouter(this.lCube, p.x, p.y, p.z, p.r + p.age * 4, s, s, s, p.c); }
      const L = this.d * 0.36; if (this.forcePluie > 0.05) for (const g of this.gouttes) { g.y -= dt * 1.7 * g.v * this.flux; if (g.y < 0) { g.y += 1; g.x = Math.random(); g.z = Math.random(); } if (g.x > this.forcePluie) continue; this.ajouter(this.lPluie, this.cible.x + (g.x - 0.5) * 2 * L, g.y * 5, this.cible.z + (g.z - 0.5) * 2 * L, 0.7, 0.008, 0.26, 0.008); }
      if (this.forcePetales > 0.05) { const roses = (this.roses = this.roses || [col('#ffb7d2'), col('#ff94bd'), col('#ffe0ec')]); this.gouttes.forEach((g, i) => { if (i > 80) return; g.y -= dt * 0.12 * g.v * this.flux; if (g.y < 0) { g.y += 1; g.x = Math.random(); g.z = Math.random(); } if (g.x > this.forcePetales) return; this.ajouter(this.lCube, this.cible.x + (g.x - 0.5) * 2 * L + Math.sin(this.t * 0.9 + i) * 0.25, g.y * 4, this.cible.z + (g.z - 0.5) * 2 * L, this.t * 2 + i, 0.04, 0.008, 0.03, roses[i % 3]); }); }
      // Cases proposées
      const cs = ui && ui.cases; if (cs) { this.dore = this.dore || new THREE.Color(1, 0.72, 0.05); const p = 0.5 + Math.sin(this.t * 5) * 0.5; this.lCase.mat.opacity = 0.32 + p * 0.25; for (const [x, z, lie] of cs) { /* petit carré : tuile à remplacer */ const change = ui.vide && sim.case(x, z); this.ajouter(this.lCase, x, ui.vide && !change ? -0.12 : 0.02, z, 0, change ? 0.4 + p * 0.06 : 0.92 + p * 0.06, undefined, undefined, lie ? this.dore : this.clair); } }
      const sel = ui && ui.sel; if (sel) this.ajouter(lot('select', this.mat), sel.cx ?? sel.x, 0.02 + Math.sin(this.t * 3) * 0.015, sel.cz ?? sel.z, 0, sel.t === 'castle' ? 3 : BYK.TAILLE(sel.o)); this.anneau.visible = !!(ui && ui.rayon); if (this.anneau.visible) { this.anneau.position.set(ui.rayon.x, 0.03, ui.rayon.z); this.anneau.scale.setScalar(ui.rayon.r); }
      this.finir(dyn); for (const k in this.persos) { const l = this.persos[k]; l.anim.needsUpdate = true; this.finir([l]); }
      if (this.ombresSales > 0) { this.three.shadowMap.needsUpdate = true; this.ombresSales--; }
      this._camera(dt, sim);
    }
    _objet(lot, k, x, y, z, a, f) { const nom = { food: 'apple', wood: 'log', iron: 'iron', coin: 'coin', champi: 'champi', cerise: 'cherry', glace: 'iceS', coco: 'coco' }[k], s = OBJ * f * (k === 'wood' ? 1.35 : k === 'coin' ? 0.95 : 1); this.ajouter(lot(nom, this.mat), x, y, z, a, s, s, s, k === 'iron' ? (this.acier = this.acier || new THREE.Color(2.2, 2.3, 2.6)) : undefined); }

    // ---------- Caméra ----------
    _camera(dt, sim) {
      if (this.version !== this._vCadre) { this._vCadre = this.version; let u0 = 0, u1 = 0, v0 = 0, v1 = 0; for (const c of sim.cases.values()) { const u = c.x - c.z, v = c.x + c.z; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); } // largeur et hauteur à l'écran (vue en losange)
        const J = globalThis.__byk, cu = (u0 + u1) / 2, cv = (v0 + v1) / 2; this.vue = { x: (cv + cu) / 2 + 0.3, z: (cv - cu) / 2 + 0.3, d: Math.max(24, Math.min(40, Math.max((u1 - u0 + 2.5) * 1.25 * (J.H / J.W), (v1 - v0 + 4) * 1.8))) }; }
      if (!this.libre && this.vue) { const k = Math.min(1, dt * 2.5); this.cible.x += (this.vue.x - this.cible.x) * k; this.cible.z += (this.vue.z - this.cible.z) * k; this.dVoulu += (this.vue.d - this.dVoulu) * k; } // cadrage automatique tant que le joueur n'a pas bougé la caméra
      this.dVoulu = Math.max(9, Math.min(75, this.dVoulu)); this.d += (this.dVoulu - this.d) * Math.min(1, dt * 10); let lim = 3; for (const c of [...sim.cases.values(), ...sim.ruines.filter((r) => r.etat === 1)]) lim = Math.max(lim, Math.abs(c.x) + 1.5, Math.abs(c.z) + 1.5);
      this.cible.x = Math.max(-lim, Math.min(lim, this.cible.x)); this.cible.z = Math.max(-lim, Math.min(lim, this.cible.z)); this.secousse = Math.max(0, this.secousse - dt * 2.5); const q = this.secousse * this.secousse * 0.09;
      const L = this.layer, h = this.d * Math.sin(this.pitch), r = this.d * Math.cos(this.pitch), x = this.cible.x + Math.sin(this.yaw) * r + (Math.random() - 0.5) * q, z = this.cible.z + Math.cos(this.yaw) * r + (Math.random() - 0.5) * q;
      L.setCamera3DFieldOfView(34); L.setCamera3DNearPlaneDistance(50); L.setCamera3DFarPlaneDistance(16000); L.setCameraX(x * 100); L.setCameraY(z * 100); L.setCameraZ(h * 100, 34); L.setCameraRotation(-(this.yaw * 180) / PI); L.setCameraRotationX(90 - (this.pitch * 180) / PI);
    }
    // Écran (0..1) vers le sol
    viser(u, v, hauteur = 0) {
      this.cam.updateMatrixWorld(); const p = new THREE.Vector3(u * 2 - 1, 1 - v * 2, 0.5).unproject(this.cam).sub(this.cam.position).normalize(), o = this.cam.position; const k = (hauteur - o.z) / p.z; return { x: o.x + p.x * k, z: -(o.y + p.y * k) };
    }
    projeter(x, y, z) { const v = (this._v = this._v || V()); v.set(x, -z, y).project(this.cam); return { u: (v.x + 1) / 2, v: (1 - v.y) / 2 }; }

    // Vignettes de boutique : les modèles du jeu rendus une fois, en petit, pour rester dans le style pixel
    vignettes(taille) {
      const out = {}, rd = this.three, sc = new THREE.Scene(), cam = new THREE.OrthographicCamera(-0.62, 0.62, 0.62, -0.62, 0.1, 20), rt = new THREE.WebGLRenderTarget(taille, taille); rt.texture.colorSpace = THREE.SRGBColorSpace;
      sc.add(new THREE.HemisphereLight('#fff', '#dcc', 2.2)); const l = new THREE.DirectionalLight('#fff3dd', 2.4); l.position.set(-1, 3, 3); sc.add(l); cam.position.set(4, 4.2, 4); const px = new Uint8Array(taille * taille * 4);
      const vieuxT = rd.getRenderTarget(), vc = rd.getClearColor(col('#000')).clone(), va = rd.getClearAlpha();
      const voir = (nom, pieces, tuile) => {
        const g = new THREE.Group(); for (const [m, dx, dz, s, r, tm] of pieces) { const geo = this.persos[m] ? this.persos[m].geo : this.geo.get(m); if (!geo) return; const q = new THREE.Mesh(geo, tm ? this.mats[tm] : /^tile/.test(m) ? this.matHerbe : /^(big)?tree/.test(m) ? this.matArbre : this.mat); q.position.set(dx, /^tile/.test(m) ? -0.2 : 0, dz); q.scale.setScalar(s); q.rotation.y = r; g.add(q); }
        const b = new THREE.Box3().setFromObject(g), c = b.getCenter(V()), s = b.getSize(V()); g.position.sub(c); const w = new THREE.Group(); w.add(g); w.scale.setScalar(1.02 / Math.max(s.y * 0.8 + (s.x + s.z) * 0.3, (s.x + s.z) * 0.72)); sc.add(w); cam.lookAt(0, 0, 0);
        rd.setRenderTarget(rt); rd.setClearColor('#000', 0); rd.clear(); rd.render(sc, cam); rd.readRenderTargetPixels(rt, 0, 0, taille, taille, px); sc.remove(w); void tuile;
        const cv = document.createElement('canvas'); cv.width = cv.height = taille; const cx = cv.getContext('2d'), im = cx.createImageData(taille, taille); const seuil = (i) => px[i + 3] > 127;
        for (let y = 0; y < taille; y++) for (let x = 0; x < taille; x++) { const i = ((taille - 1 - y) * taille + x) * 4, o = (y * taille + x) * 4; if (seuil(i)) { im.data[o] = px[i]; im.data[o + 1] = px[i + 1]; im.data[o + 2] = px[i + 2]; im.data[o + 3] = 255; } }
        const plein = (x, y) => x >= 0 && y >= 0 && x < taille && y < taille && seuil(((taille - 1 - y) * taille + x) * 4); // contour d'un pixel comme les icônes du pack
        for (let y = 0; y < taille; y++) for (let x = 0; x < taille; x++) if (!plein(x, y) && (plein(x + 1, y) || plein(x - 1, y) || plein(x, y + 1) || plein(x, y - 1))) { const o = (y * taille + x) * 4; im.data[o] = 48; im.data[o + 1] = 34; im.data[o + 2] = 40; im.data[o + 3] = 255; }
        cx.putImageData(im, 0, 0); out[nom] = cv;
      };
      for (const k in SOLS) voir(k, [[SOLS[k][0], 0, 0, 1, 0, SOLS[k][1]]]); for (const k of ['minion', 'rogue', 'warrior', 'mage']) voir('m_' + k, [[k, 0, 0, 1, 0.8]]); voir('nest', [['gate', 0, 0, 1, 0]]); voir('ruine', [['tower2', 0, 0, 1, 0.4]]); for (const [k, m] of [['champi', 'champi'], ['cerise', 'cherry'], ['glace', 'iceS'], ['coco', 'coco']]) voir(k, [[m, 0, 0, 1, 0.5]]); voir('path', [['tile-straight', 0, 0, 1, 0]]); TOURS.forEach(([m], i) => voir('tower' + (i ? i + 1 : ''), [[m, 0, 0, 1, 0]])); CHATEAU.forEach(([m], i) => voir('castle' + (i + 1), [[m, 0, 0, 1, 0]]));
      for (const k in PIECES) voir(k, PIECES[k]); for (const k in ARME) voir(k, [[k, 0, 0, 1, 0.5]]); voir('wood', [['log', 0, 0, 1, 0.3]]);
      rd.setRenderTarget(vieuxT); rd.setClearColor(vc, va); rt.dispose(); return out;
    }
  }

  // Géométries du pack, ou formes primitives quand il n'est pas chargé
  BYK.lireModeles = (gltf) => {
    const m = new Map(); gltf.scene.updateMatrixWorld(true); gltf.scene.traverse((o) => { if (o.isMesh) { const g = o.geometry; if (!/^char-/.test(o.name)) { g.applyMatrix4(o.matrixWorld); } m.set(o.name, g); } }); return m;
  };
  BYK.modelesPrimitifs = () => {
    const m = new Map(), peint = (g, h) => { const c = col(h), a = new Float32Array(g.attributes.position.count * 3); for (let i = 0; i < a.length; i += 3) { a[i] = c.r; a[i + 1] = c.g; a[i + 2] = c.b; } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
    const boite = (w, h, d, c) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(0, h / 2, 0); return peint(g, c); }, cone = (r, h, c, s = 8) => { const g = new THREE.ConeGeometry(r, h, s); g.translate(0, h / 2, 0); return peint(g, c); }, cyl = (r, h, c) => { const g = new THREE.CylinderGeometry(r, r, h, 12); g.translate(0, h / 2, 0); return peint(g, c); };
    m.set('tile', boite(0.97, 0.2, 0.97, '#58b368')); for (const n of ['tile-straight', 'tile-corner', 'tile-split', 'tile-crossing', 'tile-end', 'tile-dirt']) m.set(n, boite(0.97, 0.2, 0.97, '#c9874f'));
    ['#c8553d', '#c8553d', '#c8553d'].forEach((c, i) => m.set('tower' + (i + 1), cyl(0.4, 1 + i * 0.4, c))); [1, 2, 3].forEach((i) => m.set('castle' + i, boite(0.9, 0.9 + i * 0.2, 0.9, '#7a4fc9'))); m.set('gate', cyl(0.4, 0.06, '#3b3550'));
    m.set('tree', cone(0.25, 0.6, '#2f8f5b')); m.set('bigtree', cone(0.3, 0.9, '#2a7f50')); m.set('rocks', boite(0.5, 0.3, 0.5, '#8d94a3')); m.set('crystal', cone(0.25, 0.7, '#58d0e0', 5)); m.set('tuft', cone(0.08, 0.1, '#3f9d5c', 4)); m.set('pebble', boite(0.1, 0.06, 0.1, '#9aa')); m.set('wheat', boite(0.8, 0.8, 0.8, '#e9c34a')); m.set('pumpkin', boite(0.9, 0.8, 0.9, '#ec8a35'));
    m.set('cannon', boite(0.4, 0.4, 0.7, '#4c5266')); m.set('ballista', boite(0.7, 0.35, 0.4, '#a5693c')); m.set('catapult', boite(0.6, 0.5, 0.7, '#8a5a34')); m.set('arrow', boite(0.05, 0.05, 0.4, '#fff')); m.set('ball', boite(0.2, 0.2, 0.2, '#333')); m.set('boulder', boite(0.3, 0.3, 0.3, '#777')); m.set('select', boite(1, 0.02, 1, '#ffe27a')); m.set('spikes', cone(0.4, 0.4, '#aab', 4)); m.set('bomb', cyl(0.4, 0.6, '#333'));
    m.set('log', boite(1, 0.35, 0.35, '#9a6236')); m.set('iron', boite(0.8, 0.6, 0.8, '#b7c0cf')); m.set('coin', boite(0.8, 0.8, 0.2, '#ffcf3a')); for (const [n, c] of [['ruinBas', '#999'], ['ruinMil', '#999'], ['snowTile', '#eef'], ['snowTree', '#dfe'], ['snowBigTree', '#dfe'], ['ice', '#9df'], ['iceS', '#9df'], ['maple', '#d73'], ['champi', '#d33'], ['champis', '#d33'], ['cactus', '#4a6'], ['cactus2', '#4a6'], ['palm', '#4a6'], ['coco', '#853'], ['cherry', '#d24'], ['fleur', '#a5d'], ['snowman', '#fff'], ['mill', '#c96']]) m.set(n, boite(0.5, n === 'snowTile' ? 0.2 : 0.5, 0.5, c)); m.set('apple', boite(0.8, 0.8, 0.8, '#e5484d'));
    m.set('char-knight', cyl(0.55, 2.2, '#3f7be0')); [['minion', '#efe7d2'], ['rogue', '#9c2f45'], ['warrior', '#6f6a63'], ['mage', '#7a4fc9']].forEach(([k, c]) => m.set('char-' + k, cone(0.7, 2.2, c, 6))); return m;
  };
  BYK.Rendu = Rendu;
})();

}
};
gdjs.RoyaumeCode.userFunc0x913830 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Généré par tools/injecter.mjs à partir de src/ : ne pas modifier ici.
if (!globalThis.BYK.lot2) { globalThis.BYK.lot2 = true;
// ==== src/04-interface.js ====
// Interface 2D pixel, dessinée sur le calque « UI ». Unités : points d'écran, comme en CSS.
(() => {
  const ENCRE = 0x3d2616, CREME = 0xfff3d6, IC = { food: 'I_C_Bread', iron: 'I_SilverBar', coin: 'I_GoldCoin', appat: 'I_C_RawMeat' };
  const PERI = { calme: 'S_Light02', pluie: 'S_Water01', nuit: 'S_Light03', cerisiers: 'I_C_Cherry', famine: 'I_Bone' };
  const AMEL = { epee: 'W_Sword001', bottes: 'A_Shoes02', sac: 'I_Chest02', butin: 'I_Ruby', potion: 'v_champi', the: 'v_cerise', givre: 'v_glace', caravane: 'v_coco' };
  const fmt = (n) => { n = Math.floor(n); if (n < 10000) return String(n).replace(/\B(?=(\d{3})+$)/g, ' '); for (const [d, s] of [[1e9, 'G'], [1e6, 'M'], [1e3, 'k']]) if (n >= d) return (n / d).toFixed(n / d < 100 ? 1 : 0).replace('.', ',') + s; };
  BYK.fmt = fmt; BYK.ICONES = [...new Set([...Object.values(IC), ...Object.values(PERI), ...Object.values(AMEL).filter((i) => i[0] !== 'v'), 'I_Chest01', 'I_Scroll', 'S_Bow10', 'E_Wood02', 'I_Clock'])];
  BYK.CADRES = ['brun', 'brun_creux', 'beige', 'beige_creux', 'blanc_creux', 'vert', 'vert_bas', 'jaune', 'jaune_bas', 'rouge', 'rouge_bas', 'gris', 'gris_bas', 'bleu', 'bleu_bas'];

  class UI {
    constructor(scene, jeu) {
      this.jeu = jeu; this.scene = scene; this.base = new PIXI.Container(); this.base.sortableChildren = false; scene.getLayer('UI').getRenderer().getRendererObject().addChild(this.base);
      this.im = scene.getGame().getImageManager(); this.police = scene.getGame().getFontManager().getFontFamily('Jersey15.ttf'); this.tex = {};
      const v = jeu.rendu.vignettes(40); for (const k in v) { this.tex['v_' + k] = PIXI.Texture.from(v[k], { scaleMode: PIXI.SCALE_MODES.NEAREST }); }
      for (const n of [...BYK.ICONES.map((i) => i + '.png'), ...BYK.CADRES.map((c) => 'ui_' + c + '.png')]) { const t = this.im.getPIXITexture(n); t.baseTexture.scaleMode = PIXI.SCALE_MODES.NEAREST; this.tex[n.replace('.png', '')] = t; }
      this.mode = null; this.feuille = null; this.onglet = 'tuiles'; this.ongletQ = 'aventure'; this.defil = { inv: 0, liste: 0 }; this.flots = []; this.vols = []; this.t = 0; this.affiche = jeu.sim.coins; this.bandeaux = []; this.gains = {}; this.puces = {};
      this.cHud = new PIXI.Container(); this.cBas = new PIXI.Container(); this.cGuide = new PIXI.Container(); this.cFlot = new PIXI.Container(); this.cFeuille = new PIXI.Container(); this.cBandeau = new PIXI.Container();
      this.cGain = new PIXI.Container(); this.cRepere = new PIXI.Container(); this.base.addChild(this.cFlot, this.cRepere, this.cHud, this.cGain, this.cBas, this.cGuide, this.cFeuille, this.cBandeau); this.sig = {};
    }
    dimensions(w, h, s, haut, bas) { this.W = w; this.H = h; this.S = s; this.haut = haut; this.bas = bas; this.base.scale.set(s); this.L = Math.min(w, 460); this.X = (w - this.L) / 2; this.sig = {}; if (!this.fontFlot) this._flotFont(); }
    _flotFont() { this.fontFlot = 'flot'; PIXI.BitmapFont.from('flot', { fontFamily: this.police, fontSize: 44, fill: '#ffffff', stroke: '#2c1a12', strokeThickness: 8 }, { chars: [['0', '9'], ['A', 'Z'], ['a', 'z'], ' +-!,éèàÉ’'], resolution: 1, padding: 4 }); }

    // ---------- Briques ----------
    txt(p, s, x, y, taille, coul = ENCRE, o = {}) {
      const t = new PIXI.Text(s, { fontFamily: this.police, fontSize: taille * 1.28, fill: coul, fontWeight: 'normal', wordWrap: !!o.large, wordWrapWidth: o.large || 100, lineHeight: taille * 1.12, align: o.aligne || 'left', stroke: o.bord || 0, strokeThickness: o.bord !== undefined ? 3 : 0, padding: 3 });
      t.resolution = Math.max(2, this.S); if (o.max && t.width > o.max) t.scale.set(o.max / t.width); t.anchor.set(o.ax || 0, o.ay === undefined ? 0.5 : o.ay); t.position.set(Math.round(x), Math.round(y)); p.addChild(t); return t;
    }
    cadre(p, nom, x, y, w, h) { const c = new PIXI.NineSlicePlane(this.tex['ui_' + nom], 8, 8, 8, 8); c.position.set(x, y); c.width = w; c.height = h; p.addChild(c); return c; }
    icone(p, nom, x, y, s) { const c = new PIXI.Sprite(this.tex[nom]); c.anchor.set(0.5); c.position.set(x, y); const k = s / Math.max(c.texture.width, c.texture.height); c.scale.set(k); p.addChild(c); return c; }
    ic(k) { return IC[k] || 'v_' + k; }
    zone(p, x, y, w, h, tap) { const c = new PIXI.Container(); c.position.set(x, y); c.zone = [0, 0, w, h]; c.tap = tap; p.addChild(c); return c; }
    bouton(p, coul, x, y, w, h, tap, o = {}) { const c = this.zone(p, x, y, w, h, tap); c.fond = this.cadre(c, coul, 0, 0, w, h); c.coul = coul; c.dedans = new PIXI.Container(); c.addChild(c.dedans); c.son = o.son; if (o.txt) this.txt(c.dedans, o.txt, w / 2, h / 2 - 2, o.t || 16, o.c || ENCRE, { ax: 0.5, max: w - 12 }); return c; }
    cout(p, c, x, y, o = {}) { // suite « icône nombre » centrée sur x
      const g = new PIXI.Container(); let cx = 0; const s = this.jeu.sim, seul = Object.keys(c).length === 1 ? 4 : 0, t = (o.t || 14) + seul; for (const k of Object.keys(c)) if (c[k]) { this.icone(g, this.ic(k === 'coins' ? 'coin' : k), cx + 8, 0, 17 + seul * 1.5); const a = k === 'coins' ? s.coins : s.res[k]; const tx = this.txt(g, fmt(c[k]), cx + 19 + seul, 0, t, a >= c[k] ? ENCRE : 0xb3261e); cx += 19 + seul + tx.width + 7; }
      const w = cx - 7; const m = o.max && w > o.max ? o.max / w : 1; g.scale.set(m); g.position.set(x - (w * m) / 2, y); p.addChild(g); return g;
    }
    _vide(c) { c.removeChildren().forEach((e) => e.destroy({ children: true })); }

    // ---------- Toujours visible ----------
    _hud(sim) {
      const P = sim.periode, rares = Object.values(BYK.BIOMES).map((b) => b.res).filter((r) => sim.res[r] > 0), rare = rares.includes(this.rare) ? this.rare : rares[0], ress = ['food', 'wood', 'iron', ...(rare ? [rare] : [])], actif = sim.temps >= BYK.CFG.debutPeriodes && sim.periodesActives, r = actif && P !== 'calme' ? this.jeu.reel(sim.resteePeriode()) : 0, min = (n) => Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0');
      const sig = [fmt(this.affiche), ...ress.map((k) => k + sim.res[k]), sim.stockMax, P, r, sim.options.vitesse].join('|'); if (sig === this.sig.hud) return;
      this.sig.hud = sig; const c = this.cHud; this._vide(c); const X = this.X + 8, y = this.haut + 8, L = this.L - 16;
      const b = this.zone(c, X, y, 116, 38, () => this.ouvrir('boutique')); this.cadre(b, 'brun', 0, 0, 116, 38); this.icone(b, 'I_GoldCoin', 20, 18, 26); this.txt(b, fmt(this.affiche), 38, 18, 20, CREME, { max: 70 });
      if (actif && P !== 'calme') { const e = this.zone(c, X + 124, y, 76, 38, () => this.bandeau(BYK.PERIODES[P].nom, BYK.PERIODES[P].desc, PERI[P])); this.icone(e, PERI[P], 16, 18, 26); this.txt(e, min(r), 32, 18, 16, CREME, { bord: ENCRE }); }
      const re = this.bouton(c, 'brun', X + L - 42, y, 42, 38, () => this.ouvrir('reglages')); { const g = new PIXI.Graphics(); for (let i = 0; i < 3; i++) g.beginFill(CREME).drawRect(11, 10 + i * 7, 20, 3).endFill(); re.dedans.addChild(g); }
      { const v = sim.options.vitesse, bv = this.bouton(c, v ? 'brun' : 'jaune', X + L - 100, y, 50, 38, () => this.jeu.changerVitesse()), g = new PIXI.Graphics(), co = v ? CREME : ENCRE; if (v) for (let i = 0; i < v; i++) g.beginFill(co).drawPolygon([9 + i * 8, 12, 17 + i * 8, 18, 9 + i * 8, 24]).endFill(); else g.beginFill(co).drawRect(9, 12, 4, 12).drawRect(16, 12, 4, 12).endFill(); bv.dedans.addChild(g); this.txt(bv.dedans, 'x' + v, 45, 18, 16, co, { ax: 1 }); this.posVitesse = { x: X + L - 100, y, w: 50, h: 38 }; }
      // Ressources posées directement sur le décor, sans cadre : elles restent lisibles sans alourdir l'écran
      this.posRes = {}; this.puces = {}; ress.forEach((k, i) => { const w = Math.min(84, L / 4), z = this.zone(c, X + i * w, y + 46, w, 34, () => this.ouvrir('marche')), plein = sim.res[k] >= sim.stockMax; this.posRes[k] = { x: X + i * w + 19, y: y + 63, w }; this.puces[k] = z; this.icone(z, this.ic(k), 16, 17, 27); this.txt(z, fmt(sim.res[k]), 34, 17, 18, plein ? 0xffa58a : CREME, { max: w - 38, bord: ENCRE }); });
    }
    _barre(sim) {
      const inv = Object.keys(BYK.ITEMS).filter((k) => sim.inv[k] > 0), m = this.mode, pr = sim.pretes(), npr = pr.aventure + pr.jour + pr.semaine, appel = sim.quete >= 6 && sim.nids.length > 0, cd = sim.cdAppel > 0 ? this.jeu.reel(sim.cdAppel) : 0, sig = inv.map((k) => k + sim.inv[k]).join() + (m ? m.type + m.k : '') + (appel ? 'A' + cd : '') + 'Q' + npr + (this.feuille ? 'F' : '') + (m && this.jeu.cases && this.jeu.cases.some((c) => c[2]) ? 'D' : ''); if (sig === this.sig.bas) return; this.sig.bas = sig;
      const c = this.cBas; this._vide(c); c.visible = !this.feuille; const L = this.L - 16, X = this.X + 8, yb = this.H - this.bas - 60; this.posInv = {}; const pas = Math.min(96, L / 4), w3 = Math.min(74, pas - 10), xn = X + (L - pas * 4) / 2 + (pas - w3) / 2;
      const nav = (i, coul, ic, t, f) => { const b = this.bouton(c, coul, xn + i * pas, yb, w3, 52, f); this.icone(b.dedans, ic, w3 / 2, 18, 27); this.txt(b.dedans, t, w3 / 2, 40, 13, ENCRE, { ax: 0.5, max: w3 - 8 }); return b; };
      { const q = nav(0, 'beige', 'I_Scroll', 'Quêtes', () => { this.ongletQ = pr.aventure || !npr ? 'aventure' : pr.jour ? 'jour' : 'semaine'; this.ouvrir('quetes'); }); if (npr) { const g = new PIXI.Graphics(); g.beginFill(ENCRE).drawRect(w3 - 24, -4, 24, 20).endFill().beginFill(0xe0503a).drawRect(w3 - 22, -2, 20, 16).endFill(); q.dedans.addChild(g); this.txt(q.dedans, String(npr), w3 - 12, 6, 14, CREME, { ax: 0.5 }); } }
      nav(1, 'beige', 'I_GoldCoin', 'Marché', () => this.ouvrir('marche')); nav(2, 'jaune', 'I_Chest01', 'Boutique', () => this.ouvrir('boutique')); nav(3, 'beige', 'S_Bow10', 'Royaume', () => this.ouvrir('royaume'));
      this.posAppel = null; if (appel) { const w = 104, h = 38, y = yb - (inv.length ? 118 : 54) - (m ? 44 : 0), b = this.bouton(c, cd ? 'gris' : 'rouge', X, y, w, h, () => (sim.appeler() ? 0 : this.jeu.son('non'))); this.posAppel = { x: X, y, w, h }; this.icone(b.dedans, IC.appat, 19, 17, 25).alpha = cd ? 0.5 : 1; this.txt(b.dedans, cd ? cd + ' s' : 'Appâter', 35, 17, 15.5, cd ? 0x5b5148 : CREME, { max: w - 42 }); }
      this.posNav = [0, 1, 2, 3].map((i) => ({ x: xn + i * pas, y: yb, w: w3, h: 52 }));
      if (m) { // consigne de pose
        const y = yb - 68 - 44, t = m.type === 'depl' ? 'Touche la nouvelle case' : BYK.ITEMS[m.k].sur === 'path' ? 'Touche un chemin' : BYK.ITEMS[m.k].sur === 'vide' ? 'Touche une tuile ou le vide' : BYK.TAILLE(m.k) > 1 ? 'Il faut 4 tuiles libres' : this.jeu.cases && this.jeu.cases.some((c) => c[2]) ? 'Case dorée = bonus' : 'Touche une tuile libre'; const z = this.zone(c, X, y, L, 34, () => {}); this.cadre(z, 'brun', 0, 0, L, 34); this.icone(z, 'v_' + m.k, 20, 15, 28); this.txt(z, BYK.ITEMS[m.k].nom + ' : ' + t.toLowerCase(), 38, 16, 14, CREME, { max: L - 124 }); this.bouton(z, 'rouge', L - 78, 2, 74, 29, () => this.annuler(), { txt: 'Annuler', t: 13, c: CREME });
      }
      if (inv.length) {
        const y = yb - 66, z = this.zone(c, X, y, Math.min(L, inv.length * 58 + 4), 58, () => {}); const fen = new PIXI.Container(); z.addChild(fen); const mk = new PIXI.Graphics(); mk.beginFill(0xffffff).drawRect(0, 0, L, 60).endFill(); z.addChild(mk); fen.mask = mk; const tot = inv.length * 58; this.defilMax = { ...(this.defilMax || {}), inv: Math.max(0, tot - L + 4) }; this.defil.inv = Math.min(this.defil.inv, this.defilMax.inv); fen.x = -this.defil.inv; this.fenInv = fen; z.defil = 'inv'; z.clip = true;
        inv.forEach((k, i) => { const sel = m && m.type === 'pose' && m.k === k; const b = this.bouton(fen, sel ? 'jaune' : 'beige', i * 58, 3, 50, 50, () => this.choisir(k)); this.icone(b.dedans, 'v_' + k, 25, 21, 36); this.txt(b.dedans, 'x' + sim.inv[k], 46, 40, 14, CREME, { ax: 1, bord: ENCRE }); this.posInv[k] = { x: X + i * 58 - this.defil.inv, y: y + 3, w: 50, h: 50 }; });
      }
    }

    // ---------- Feuilles ----------
    ouvrir(n, d) { this.jeu.son('ouvre'); this.feuille = n; this.fiche = d; this.mode = null; this.defil.liste = 0; this.sig = {}; this.tF = this.t; }
    fermer(muet) { if (!this.feuille) return; if (!muet) this.jeu.son('ferme'); const n = this.feuille; this.feuille = null; this.fiche = null; this.sig = {}; }
    choisir(k, muet) { if (this.mode && this.mode.k === k) { this.annuler(); return; } if (!muet) this.jeu.son('clic'); this.mode = { type: 'pose', k }; this.cadrerSur(k); }
    cadrerSur() { this.jeu.casesSig = null; }
    annuler() { this.jeu.son('ferme'); this.mode = null; }
    _feuille(sim) {
      const f = this.feuille, c = this.cFeuille; if (!f) { if (c.children.length) this._vide(c); this.sig.f = null; return; }
      const cs = f === 'fiche' ? sim.case(this.fiche.x, this.fiche.z) : null; if (f === 'fiche' && (!cs || (!cs.o && cs.t === 'castle' && !this.fiche))) { this.fermer(true); return; }
      const sig = [f, this.onglet, Math.floor(sim.coins / Math.max(1, Math.pow(10, Math.floor(Math.log10(sim.coins + 1)) - 2))), ...Object.values(sim.res), sim.nbTuiles, JSON.stringify(sim.inv), JSON.stringify(sim.amel), sim.chateau, cs && (cs.o || '') + cs.n + (cs.liens || []) + !!cs.suiv, JSON.stringify(sim.options), sim.periodesActives, this.confirme, this.ongletQ, sim.siege ? 1 : 0, Object.keys(sim.trouves) + '/' + Object.keys(sim.biomes), f === 'quetes' ? [sim.quete, (sim.queteCourante() || {}).val, sim.jour.coffre, ...[...sim.jour.l, ...sim.semaine.l].map((m) => sim.avance(m) + '' + m.pris), Object.values(sim.vus)].join() : ''].join('|');
      if (sig !== this.sig.f) {
        this.sig.f = sig; this._vide(c); const v = this.zone(c, 0, 0, this.W, this.H, () => this.fermer()); const n = new PIXI.Graphics(); n.beginFill(0x1d120c, 0.32).drawRect(0, 0, this.W, this.H).endFill(); v.addChild(n); v.muet = true; this.fen = null; this['_' + f](sim, c, cs || this.fiche);
      }
      const k = Math.min(1, (this.t - this.tF) / 0.18), e = 1 - (1 - k) ** 3; if (c.children[1]) c.children[1].y = c.children[1].y0 + (1 - e) * 220; c.children[0].alpha = e; if (this.fen) this.fen.y = -this.defil.liste;
    }
    _panneau(c, titre, ic, h) { // panneau du bas : renvoie [zone, y du contenu]
      const L = this.L - 8, y = this.H - this.bas - h - 4, p = this.zone(c, this.X + 4, y, L, h + this.bas, () => {}); p.y0 = y; p.muet = true; this.cadre(p, 'brun', 0, 0, L, h); this.icone(p, ic, 26, 25, 32); this.txt(p, titre, 48, 25, 22, CREME); this.bouton(p, 'rouge', L - 48, 7, 40, 36, () => this.fermer(), { txt: 'X', t: 18, c: CREME }); return p;
    }
    _liste(p, y, h, n, hl) { const L = this.L - 8, z = this.zone(p, 8, y, L - 16, h, () => {}); z.muet = true; z.clip = true; z.defil = 'liste'; const m = new PIXI.Graphics(); m.beginFill(0xffffff).drawRect(0, 0, L - 16, h).endFill(); z.addChild(m); const f = new PIXI.Container(); f.mask = m; z.addChild(f); this.fen = f; this.defilMax = { ...(this.defilMax || {}), liste: Math.max(0, n * hl - h) }; this.defil.liste = Math.min(this.defil.liste, this.defilMax.liste); return [f, L - 16]; }
    _boutique(sim, c) {
      const l = Object.entries(BYK.ITEMS).filter(([, i]) => i.cat === this.onglet && (!i.bio || sim.biomes[i.bio])), bio = this.onglet === 'biomes', hl = 82, h = Math.min(122 + Math.max(bio ? 4 : 2, l.length) * hl, 450, this.H - 190), p = this._panneau(c, 'Boutique', 'I_Chest01', h), L = this.L - 8; this.icone(p, 'I_GoldCoin', L - 132, 25, 24); this.txt(p, fmt(sim.coins), L - 118, 25, 18, 0xffdf6b, { max: 64 });
      const T = [['tuiles', 'Tuiles', 'v_grass'], ['nature', 'Nature', 'v_tree'], ['combat', 'Combat', 'v_tower'], ['biomes', 'Biomes', 'v_sakura']], w = (L - 16 - 12) / 4;
      T.forEach(([k, t, ic], i) => { const b = this.bouton(p, this.onglet === k ? 'jaune' : 'beige', 8 + i * (w + 4), 50, w, 50, () => { this.onglet = k; this.defil.liste = 0; this.jeu.son('clic'); }); this.icone(b.dedans, ic, w / 2, 17, 28); this.txt(b.dedans, t, w / 2, 38, 13, ENCRE, { ax: 0.5 }); });
      const [f, W] = this._liste(p, 112, h - 122, bio ? 4 : l.length, hl); if (bio) { Object.keys(BYK.BIOMES).forEach((b, j) => this._ligneBiome(sim, f, W, b, j * hl, hl)); return; }
      l.forEach(([k], j) => this._ligneAchat(sim, f, W, k, j * hl, hl, (n) => this.acheter(k, n)));
    }
    _ligneBiome(sim, f, W, b, y, hl) {
      const B = BYK.BIOMES[b], a = sim.biomes[b], t = sim.trouves[b], px = sim.prixBiome(), ok = t && !a && sim.coins >= px; this.cadre(f, 'beige', 0, y, W, hl - 12); this.cadre(f, 'beige_creux', 8, y + 8, 52, 52); const v = this.icone(f, 'v_' + B.vig, 34, y + 32, 46); if (!t && !a) { v.tint = 0x4a4038; v.alpha = 0.7; }
      this.txt(f, B.nom, 68, y + 17, 17); this.txt(f, a ? 'Ses tuiles et objets sont en vente' : t ? 'Nouvelles tuiles, ressource et objets' : 'Envahis sa tour abandonnée', 68, y + 29, 12.5, 0x7a5233, { large: W - 182, ay: 0 });
      const c = this.bouton(f, ok ? 'vert' : 'gris', W - 106, y + 11, 98, 44, () => { if (!sim.acheterBiome(b)) this.jeu.son('non'); }); if (a || !t) this.txt(c.dedans, a ? 'Débloqué' : 'À trouver', 49, 20, 14, 0x5b5148, { ax: 0.5 }); else { this.icone(c.dedans, 'I_GoldCoin', 19, 20, 23); this.txt(c.dedans, fmt(px), 34, 20, 17, ok ? ENCRE : 0x8a4a3a, { max: 58 }); }
    }
    // Boutique : l'achat va dans le stock, la feuille reste ouverte. On pose ensuite depuis la barre du bas.
    acheter(k, n = 1) { if (!this.jeu.sim.acheter(k, n)) this.jeu.son('non'); }
    _ligneAchat(sim, f, W, k, y, hl, tap) {
      const i = BYK.ITEMS[k], ok = sim.debloque(k), px = sim.prix(k), a = sim.coins >= px, n = sim.inv[k] || 0; this.cadre(f, 'beige', 0, y, W, hl - 12); this.cadre(f, 'beige_creux', 8, y + 8, 52, 52); const v = this.icone(f, 'v_' + k, 34, y + 32, 44); if (!ok) { v.tint = 0x4a4038; v.alpha = 0.7; }
      if (n) this.txt(f, 'x' + n, 57, y + 49, 17, CREME, { ax: 1, bord: ENCRE }); // déjà en stock
      const lot = i.cat === 'tuiles', lt = W - 60 - (lot ? 172 : 118); this.txt(f, i.nom, 68, y + 17, 17, ENCRE, { max: lt }); this.txt(f, i.desc, 68, y + 29, 12.5, 0x7a5233, { large: lt, ay: 0, gras: false });
      if (lot) { // tuiles : à l'unité ou par 5
        [1, 5].forEach((q, j) => { const p = sim.prixLot(k, q), v = sim.coins >= p, b = this.bouton(f, v ? 'vert' : 'gris', W - 160 + j * 78, y + 7, 74, 52, () => tap(q)); this.txt(b.dedans, 'x' + q, 37, 13, 16, v ? ENCRE : 0x5b5148, { ax: 0.5 }); this.icone(b.dedans, 'I_GoldCoin', 17, 33, 18); this.txt(b.dedans, fmt(p), 29, 33, 15, v ? ENCRE : 0x8a4a3a, { max: 40 }); }); return;
      }
      const b = this.bouton(f, ok && a ? 'vert' : 'gris', W - 106, y + 11, 98, 44, () => (ok ? tap(1) : this.jeu.son('non'))); if (ok) { this.icone(b.dedans, 'I_GoldCoin', 19, 20, 23); this.txt(b.dedans, fmt(px), 34, 20, 17, a ? ENCRE : 0x8a4a3a, { max: 58 }); } else { this.txt(b.dedans, 'À ' + i.need + ' tuiles', 49, 20, 13, 0x5b5148, { ax: 0.5, max: 88 }); }
    }
    _marche(sim, c) {
      const K = ['food', 'wood', 'iron', ...Object.values(BYK.BIOMES).map((b) => b.res).filter((r) => sim.res[r] > 0)], hl = 74, vis = Math.min(K.length * hl, Math.max(3 * hl, Math.min(4 * hl, this.H - 320))), p = this._panneau(c, 'Marché', 'I_GoldCoin', vis + 132), L = this.L - 8, [f, W] = this._liste(p, 52, vis, K.length, hl); let tot = 0; K.forEach((k, j) => {
        const y = j * hl, n = sim.res[k], v = Math.floor(n * sim.prixVente(k)); tot += v; this.cadre(f, 'beige', 0, y, W, 61); this.icone(f, this.ic(k), 30, y + 28, 38); this.txt(f, BYK.RES[k], 58, y + 17, 17); this.txt(f, fmt(n) + ' / ' + fmt(sim.stockMax), 58, y + 36, 14, n >= sim.stockMax ? 0xb3261e : 0x7a5233);
        const g = new PIXI.Graphics(); g.beginFill(0xb08a5c).drawRect(58, y + 47, W - 182, 5).endFill().beginFill(0xe2a93b).drawRect(58, y + 47, (W - 182) * Math.min(1, n / sim.stockMax), 5).endFill(); f.addChild(g); const b = this.bouton(f, n ? 'vert' : 'gris', W - 106, y + 8, 98, 44, () => (sim.vendre(k) ? 0 : this.jeu.son('non'))); this.icone(b.dedans, 'I_GoldCoin', 19, 20, 23); this.txt(b.dedans, '+' + fmt(v), 34, 20, 17, ENCRE, { max: 58 });
      });
      const b = this.bouton(p, tot ? 'jaune' : 'gris', 8, vis + 56, W, 48, () => { let v = 0; for (const k in sim.res) v += sim.vendre(k); if (!v) this.jeu.son('non'); }); this.txt(b.dedans, 'Tout vendre  +' + fmt(tot), W / 2, 22, 19, ENCRE, { ax: 0.5 }); this.txt(p, 'Réserve pleine : le surplus est vendu tout seul.', L / 2, vis + 117, 12.5, 0xe9cfa4, { ax: 0.5 });
    }
    // Un seul écran pour tout suivre : aventure (tutoriel compris), missions du jour, de la semaine, carnet
    _quetes(sim, c) {
      const O = this.ongletQ, pr = sim.pretes(), h = Math.min(420, this.H - 190), p = this._panneau(c, 'Quêtes', 'I_Scroll', h), L = this.L - 8, T = [['aventure', 'Aventure'], ['jour', 'Jour'], ['semaine', 'Semaine'], ['carnet', 'Carnet']], w = (L - 16 - 12) / 4;
      T.forEach(([k, t], i) => { const b = this.bouton(p, O === k ? 'jaune' : 'beige', 8 + i * (w + 4), 50, w, 38, () => { this.ongletQ = k; this.defil.liste = 0; this.jeu.son('clic'); }, { txt: t, t: 14 }); if (pr[k]) { const g = new PIXI.Graphics(); g.beginFill(ENCRE).drawRect(w - 13, -3, 13, 13).endFill().beginFill(0xe0503a).drawRect(w - 11, -1, 9, 9).endFill(); b.addChild(g); } });
      const y0 = 100, H = h - y0 - 12, rang = (f, W, y, ic, txt, val, but, or, fait, tap) => { // une mission : icône, texte, jauge, récompense
        const ok = val >= but && !fait; this.cadre(f, 'beige', 0, y, W, 61); this.icone(f, ic, 26, y + 28, 32); this.txt(f, txt, 50, y + 19, 15.5, ENCRE, { max: W - 166 }); const g = new PIXI.Graphics(), l = W - 236; g.beginFill(0xb08a5c).drawRect(50, y + 39, l, 7).endFill().beginFill(ok || fait ? 0x5aa845 : 0xe2a93b).drawRect(50, y + 39, l * Math.min(1, val / but), 7).endFill(); f.addChild(g); this.txt(f, fmt(val) + '/' + fmt(but), 56 + l, y + 42, 13, 0x7a5233, { max: 62 });
        const b = this.bouton(f, ok ? 'vert' : 'gris', W - 106, y + 8, 98, 44, () => (ok ? tap() : this.jeu.son('non'))); if (fait) this.txt(b.dedans, 'Reçu', 49, 20, 15, 0x5b5148, { ax: 0.5 }); else { this.icone(b.dedans, 'I_GoldCoin', 19, 20, 23); this.txt(b.dedans, fmt(or), 34, 20, 17, ENCRE, { max: 58 }); }
      };
      if (O === 'aventure') {
        const q = sim.queteCourante(), n = sim.quete, tuto = n < BYK.TUTO, suite = BYK.QUETES.slice(n + 1, n + 5), [f, W] = this._liste(p, y0, H, 1, 100 + suite.length * 40); this.txt(f, q ? (tuto ? 'Tutoriel ' + (n + 1) + '/' + BYK.TUTO : 'Étape ' + (n + 1 - BYK.TUTO) + '/' + (BYK.QUETES.length - BYK.TUTO)) : 'Aventure terminée, bravo !', 4, 11, 15, CREME);
        if (q) rang(f, W, 24, 'I_Scroll', q.txt, q.val, q.but, q.or, false, () => sim.reclamerQuete()); if (suite.length) this.txt(f, 'Ensuite', 4, 98, 13, 0xe9cfa4); suite.forEach((a, i) => { this.cadre(f, 'gris', 0, 110 + i * 40, W, 36).alpha = 0.8; this.txt(f, a.txt, 14, 126 + i * 40, 14, 0x4a4038, { max: W - 90 }); this.icone(f, 'I_GoldCoin', W - 58, 126 + i * 40, 17); this.txt(f, fmt(a.or), W - 46, 126 + i * 40, 13, 0x4a4038, { max: 40 }); });
      } else if (O === 'jour' || O === 'semaine') {
        const jour = O === 'jour', l = jour ? sim.jour.l : sim.semaine.l, IM = { tues: 'I_Bone', ramasses: 'I_Chest02', poses: 'v_grass', vagues: IC.appat, ventes: 'I_GoldCoin', ameliorations: 'S_Bow10' }, [f, W] = this._liste(p, y0, H, 1, 24 + (l.length + (jour ? 1 : 0)) * 74); let y = 0;
        if (jour) { rang(f, W, 0, 'I_Chest01', 'Coffre du jour', 1, 1, sim.coffre(), sim.jour.coffre, () => { sim.ouvrirCoffre(); }); y = 74; }
        for (const m of l) { rang(f, W, y, IM[m.k], BYK.MISSIONS.find((q) => q[0] === m.k)[1].replace('#', fmt(m.but)), sim.avance(m), m.but, m.or, m.pris, () => sim.reclamerMission(m)); y += 74; }
        const d = new Date(), min = 1440 - d.getHours() * 60 - d.getMinutes(), jr = (7 - d.getDay()) % 7; this.txt(f, jour || !jr ? 'Nouvelles missions dans ' + (min >= 60 ? Math.floor(min / 60) + ' h' : min + ' min') : 'Nouvelles missions dans ' + (jr + 1) + ' jours', W / 2, y + 10, 13, 0xe9cfa4, { ax: 0.5 });
      } else {
        const V = Object.entries(BYK.VOISINS).filter(([id, v]) => { const q = BYK.ITEMS[v.vig].bio, r = BYK.ITEMS[v.trio || v.de[0]].bio; return sim.carnet[id] || ((!q || sim.biomes[q]) && (!r || sim.biomes[r])); }).sort((a, b) => (sim.carnet[b[0]] || 0) - (sim.carnet[a[0]] || 0)), M = Object.keys(BYK.ENNEMIS), hl = 48, [f, W] = this._liste(p, y0, H, 1, 52 + (V.length + M.length) * hl);
        this.txt(f, 'Voisinages ' + Object.keys(sim.carnet).length + '/' + Object.keys(BYK.VOISINS).length, 4, 11, 15, CREME); const l = (y, ic, n, d, vu, dr) => { this.cadre(f, vu ? 'beige' : 'gris', 0, y, W, hl - 4); const i = this.icone(f, ic, 26, y + 21, 34); if (!vu) { i.tint = 0x4a4038; i.alpha = 0.6; } this.txt(f, n, 50, y + 13, 15, vu ? ENCRE : 0x4a4038); this.txt(f, d, 50, y + 29, 12.5, vu ? 0x7a5233 : 0x4a4038, { max: W - 60 }); if (dr) this.txt(f, dr, W - 12, y + 20, 15, ENCRE, { ax: 1 }); };
        const nom = (k) => BYK.ITEMS[k].nom.toLowerCase(); V.forEach(([id, v], i) => l(24 + i * hl, 'v_' + v.vig, sim.carnet[id] ? v.nom : '???', sim.carnet[id] ? (v.trio ? '3 x ' + nom(v.trio) : v.de.map(nom).slice(0, 1) + ' + ' + v.pres.map(nom).slice(0, 2).join(' ou ')) + ' : ' + v.desc : v.trio ? 'Trois fois le même, côte à côte' : 'Un bon voisin pour : ' + nom(v.de[0]), sim.carnet[id]));
        const y = 24 + V.length * hl; this.txt(f, 'Monstres', 4, y + 13, 15, CREME); const NM = { minion: 'Squelette', rogue: 'Voleur', warrior: 'Guerrier', mage: 'Mage' }; M.forEach((k, i) => { const vu = sim.vus[k] !== undefined; l(y + 28 + i * hl, 'v_m_' + k, vu ? NM[k] : '???', vu ? 'Vaincus' : 'Sort des nids de niveau ' + BYK.ENNEMIS[k].n, vu, vu ? fmt(sim.vus[k]) : ''); });
      }
    }
    _ruine(sim, c, d) {
      const r = sim.ruine(d.x, d.z); if (!r) { this.fermer(true); return; } const B = r.biome && BYK.BIOMES[r.biome], p = this._panneau(c, 'Tour abandonnée', 'v_ruine', 196), W = this.L - 24, ok = sim.accessible(r) && !sim.siege; this.cadre(p, 'beige', 8, 52, W, 74); this.icone(p, B ? 'v_' + B.vig : 'I_GoldCoin', 38, 86, B ? 48 : 34);
      this.txt(p, r.garde + ' gardiens de niveau ' + r.niv, 72, 74, 15.5, ENCRE, { max: W - 76 }); this.txt(p, B ? 'À gagner : la tour et le biome ' + B.nom : 'À gagner : la tour et un trésor', 72, 96, 14, 0x7a5233, { max: W - 76 }); this.txt(p, 'Tous tes soldats partent au combat.', 72, 113, 12.5, 0x7a5233, { max: W - 76 });
      this.bouton(p, ok ? 'rouge' : 'gris', 8, 134, W, 52, () => { if (sim.envahir(r.x, r.z)) this.fermer(true); else this.jeu.son('non'); }, { txt: ok ? 'Envahir !' : sim.siege ? 'Un combat est déjà en cours' : 'Pose une tuile à côté d’abord', t: ok ? 21 : 16, c: ok ? CREME : 0x5b5148 });
    }
    _royaume(sim, c) {
      const h = Math.min(420, this.H - 190), p = this._panneau(c, 'Royaume', 'S_Bow10', h), hl = 82, K = Object.keys(BYK.AMELIOS).filter((k) => !BYK.AMELIOS[k].bio || sim.biomes[BYK.AMELIOS[k].bio]), [f, W] = this._liste(p, 56, h - 68, K.length + 1, hl);
      const ligne = (j, ic, nom, desc, cout, tap, max) => { const y = j * hl; this.cadre(f, 'beige', 0, y, W, hl - 12); this.cadre(f, 'beige_creux', 8, y + 8, 52, 52); this.icone(f, ic, 34, y + 33, ic[0] === 'v' ? 46 : 34); this.txt(f, nom, 68, y + 19, 16, ENCRE, { max: W - 208 }); this.txt(f, desc, 68, y + 31, 12.5, 0x7a5233, { large: W - 206, ay: 0, gras: false }); const ok = !max && sim.coutOk(cout), b = this.bouton(f, max ? 'gris' : ok ? 'vert' : 'gris', W - 134, y + 11, 126, 46, () => { if (max || !tap()) this.jeu.son('non'); }); if (max) this.txt(b.dedans, 'Max', 63, 21, 16, 0x5b5148, { ax: 0.5 }); else this.cout(b.dedans, cout, 63, 21, { max: 114, t: 14 }); };
      const n = sim.chateau, S = BYK.CHATEAU[n]; ligne(0, 'v_castle' + BYK.stade(n), 'Château niv. ' + n + '/' + BYK.CHATEAU.length, S ? 'Réserve +' + fmt(S.stock - BYK.CHATEAU[n - 1].stock) + ', prix +' + Math.round((S.prix / BYK.CHATEAU[n - 1].prix - 1) * 100) + '\u00a0%' : 'Il domine la plaine', S && S.cout, () => sim.ameliorerChateau(), !S);
      K.forEach((k, j) => { const a = BYK.AMELIOS[k], ct = sim.coutAmel(k); ligne(j + 1, AMEL[k], a.nom + ' ' + sim.amel[k] + '/' + a.max, a.desc, ct, () => sim.ameliorer(k), !ct); });
    }
    _fiche(sim, c, q) {
      const k = q.o || q.t, chateau = k === 'castle', I = chateau ? { nom: 'Château' } : BYK.ITEMS[k], tour = k === 'tower', nid = k === 'nest', liens = (q.o && q.liens) || [], hv = liens.length * 24 + (liens.length ? 8 : 0), h = (tour || nid ? 258 : chateau ? 130 : 176) + hv, vig = chateau ? 'v_castle' + BYK.stade(sim.chateau) : tour && BYK.stade(q.n) > 1 ? 'v_tower' + BYK.stade(q.n) : 'v_' + k, p = this._panneau(c, I.nom + (tour || nid ? ' niv. ' + q.n : ''), vig, h), L = this.L - 8, W = L - 16; let y = 52;
      if (chateau) { this.cadre(p, 'beige', 8, y, W, 68); this.txt(p, 'Le cœur du royaume. Les monstres viennent y voler tes ressources.', 20, y + 32, 14, ENCRE, { large: W - 160, gras: false }); this.bouton(p, 'jaune', L - 140, y + 12, 122, 44, () => this.ouvrir('royaume'), { txt: 'Améliorer', t: 16 }); return; }
      if (hv) { this.cadre(p, 'blanc_creux', 8, y, W, hv - 2); liens.forEach((id, i) => { const v = BYK.VOISINS[id]; this.icone(p, 'v_' + v.vig, 26, y + 15 + i * 24, 22); this.txt(p, v.nom + ' : ' + v.desc, 44, y + 15 + i * 24, 14, 0x2f7a3c, { max: W - 50 }); }); y += hv + 4; }
      if (nid) {
        const T = BYK.NIDS[q.n - 1], N = BYK.NIDS[q.n], nb = (v) => 'x' + String(v).replace('.', ','); this.cadre(p, 'beige', 8, y, W, 72); [['Force', nb(T.f), N && nb(N.f)], ['Butin', nb(T.or), N && nb(N.or)]].forEach(([t, a, b], i) => { const x = 8 + W * (i ? 0.38 : 0.13); this.txt(p, t, x, y + 16, 13, 0x7a5233, { ax: 0.5 }); this.txt(p, a, x, y + 34, 18, ENCRE, { ax: 0.5 }); if (b) this.txt(p, '> ' + b, x, y + 54, 14, 0x2f8a3c, { ax: 0.5 }); }); this.txt(p, q.suiv ? 'Relié au château : butin +50 %, mais ils viennent voler.' : 'Sans chemin, les monstres restent ici. Relié : butin +50 %, mais ils volent.', 8 + W * 0.54, y + 35, 12.5, 0x7a5233, { large: W * 0.44 }); y += 78;
        const ok = N && sim.coutOk(N.cout), b = this.bouton(p, ok ? 'vert' : 'gris', 8, y, W, 50, () => { if (!N || !sim.ameliorerNid(q.x, q.z)) this.jeu.son('non'); }); if (N) { this.txt(b.dedans, 'Améliorer', W * 0.26, 23, 18, ENCRE, { ax: 0.5 }); this.cout(b.dedans, N.cout, W * 0.7, 23, { t: 16 }); } else this.txt(b.dedans, 'Niveau maximum', W / 2, 23, 17, 0x5b5148, { ax: 0.5 }); y += 56;
      } else if (tour) {
        const T = BYK.TOURS[q.n - 1], N = BYK.TOURS[q.n]; this.cadre(p, 'beige', 8, y, W, 72); const l = [['Soldats', T.soldats, N && N.soldats], ['Vitesse', T.vitesse, N && N.vitesse], ['Dégâts', T.degats, N && N.degats], ['Rayon', T.rayon, N && N.rayon]], w = W / 4; l.forEach(([t, a, b], i) => { this.txt(p, t, 8 + w * (i + 0.5), y + 16, 13, 0x7a5233, { ax: 0.5, gras: false }); const n = (v) => (v >= 1000 ? fmt(v) : String(v).replace('.', ',')); this.txt(p, n(a), 8 + w * (i + 0.5), y + 34, 18, ENCRE, { ax: 0.5 }); if (b) this.txt(p, '> ' + n(b), 8 + w * (i + 0.5), y + 54, 14, 0x2f8a3c, { ax: 0.5 }); }); y += 78;
        const ok = N && sim.coutOk(N.cout), b = this.bouton(p, !N ? 'gris' : ok ? 'vert' : 'gris', 8, y, W, 50, () => { if (!N || !sim.ameliorerTour(q.x, q.z)) this.jeu.son('non'); }); if (N) { this.txt(b.dedans, 'Améliorer', W * 0.26, 23, 18, ENCRE, { ax: 0.5 }); this.cout(b.dedans, N.cout, W * 0.7, 23, { t: 16 }); } else this.txt(b.dedans, 'Niveau maximum', W / 2, 23, 17, 0x5b5148, { ax: 0.5 }); y += 56;
      } else { this.cadre(p, 'beige', 8, y, W, 48); this.txt(p, I.desc, 20, y + 22, 14.5, ENCRE, { max: W - 24, gras: false }); y += 54; }
      const w = (W - 12) / 3, act = [['bleu', 'Déplacer', () => this.deplacer(q)], ['beige', 'Ranger', () => this.jeu.retirer(q, 'ranger')], ['rouge', 'Vendre ' + fmt(sim.valeur(k, q.n)), () => this.jeu.retirer(q, 'vendre')]]; act.forEach(([co, t, f], i) => this.bouton(p, !q.o && !i ? 'gris' : co, 8 + i * (w + 6), y, w, 56, !q.o && !i ? () => this.jeu.son('non') : f, { txt: t, t: 16, c: co === 'beige' ? ENCRE : !q.o && !i ? 0x5b5148 : CREME }));
    }
    deplacer(q) { this.fermer(true); this.jeu.son('clic'); this.mode = { type: 'depl', k: q.o, x: q.x, z: q.z }; }
    _reglages(sim, c) {
      const p = this._panneau(c, 'Réglages', 'E_Wood02', 316), W = this.L - 24, o = sim.options; const l = [['Bruitages', o.son, () => (o.son = o.son ? 0 : 1)], ['Musique', o.musique, () => { o.musique = o.musique ? 0 : 1; this.jeu.musique(true); }], ['Périodes (météo, nuit, famine…)', sim.periodesActives, () => (sim.periodesActives = !sim.periodesActives)]];
      l.forEach(([t, v, f], i) => { const y = 52 + i * 56; this.cadre(p, 'beige', 8, y, W, 51); this.txt(p, t, 24, y + 23, 16, ENCRE, { max: W - 120 }); this.bouton(p, v ? 'vert' : 'gris', W - 80, y + 6, 80, 37, () => { f(); this.jeu.son('clic'); this.jeu.sauver(); }, { txt: v ? 'Oui' : 'Non', t: 16 }); });
      this.bouton(p, 'rouge', 8, 226, W, 46, () => { if (this.confirme) this.jeu.recommencer(); else this.confirme = true; }, { txt: this.confirme ? 'Tout effacer ? Touche encore' : 'Recommencer à zéro', t: 16, c: CREME }); const m = Math.floor((sim.options.reel ?? sim.temps) / 60); this.txt(p, 'Temps de jeu : ' + (m >= 60 ? Math.floor(m / 60) + ' h ' : '') + (m % 60) + ' min', this.L / 2 - 4, 293, 13, 0xe9cfa4, { ax: 0.5, gras: false });
    }
    _retour(sim, c) {
      const g = sim.horsLigne; if (!g) { this.fermer(true); return; } const h = 218, bilan = g.tues > 0, p = this._panneau(c, 'Bon retour !', 'I_Clock', h), W = this.L - 24, m = Math.floor(g.duree / 60); this.cadre(p, 'beige', 8, 52, W, 96); this.txt(p, 'Tes soldats ont travaillé ' + (m >= 60 ? Math.floor(m / 60) + ' h ' + (m % 60 ? (m % 60) + ' min' : '') : m + ' min') + (g.duree >= BYK.CFG.horsLigneMax ? ' (maximum)' : ''), 8 + W / 2, 76, 14, ENCRE, { ax: 0.5, max: W - 20, gras: false }); const cx = bilan ? 8 + W * 0.28 : 8 + W / 2; this.icone(p, 'I_GoldCoin', cx - 34, 114, 34); this.txt(p, '+' + fmt(g.coins), cx - 12, 113, 22, ENCRE, { max: W * 0.28 }); if (bilan) { this.icone(p, 'I_Bone', 8 + W * 0.66 - 24, 114, 30); this.txt(p, fmt(g.tues) + ' vaincus', 8 + W * 0.66, 113, 17, ENCRE, { max: W * 0.32 }); } this.bouton(p, 'jaune', 8, 156, W, 52, () => { sim.encaisserHorsLigne(); this.jeu.son('quete'); this.fermer(true); this.jeu.sauver(); }, { txt: 'Encaisser', t: 20 });
    }

    // ---------- Retours visuels ----------
    flot(x, y, z, s, coul = 0xffffff, t = 17, vie = 0.9, ic = null, dy = 0) { // ic : icône devant le texte, dy : décalage à l'écran
      if (this.flots.length > 9) return; const b = new PIXI.Container(), n = new PIXI.BitmapText(s, { fontName: 'flot', fontSize: t, tint: coul }); n.anchor.set(0.5); b.addChild(n); if (ic) { this.icone(b, ic, -n.width / 2 - 2, 0, t * 1.35); n.x = t * 0.7; } this.cFlot.addChild(b); this.flots.push({ b, x, y, z, age: 0, vie, dy });
    }
    // Ressource reçue : le compteur rebondit et affiche ce qui vient d'entrer
    recu(k, n) { const g = this.gains[k]; if (g) { g.n += n; g.age = 0; g.b.text = '+' + fmt(g.n); } else { const b = new PIXI.BitmapText('+' + fmt(n), { fontName: 'flot', fontSize: 20, tint: 0x9dff7a }); b.anchor.set(0.5); this.cGain.addChild(b); this.gains[k] = { n, age: 0, b }; } }
    vol(k, x, y, z, n = 0) { if (this.vols.length > 5) { if (n) this.recu(k, n); return; } const s = this.icone(this.cFlot, this.ic(k), 0, 0, 20); const p = this.jeu.rendu.projeter(x, y, z); this.vols.push({ s, k, n, x0: p.u * this.W, y0: p.v * this.H, age: 0, c: (Math.random() - 0.5) * 90 }); }
    cibleVol(k) { if (k !== 'coin' && this.posRes && this.posRes[k]) return this.posRes[k]; return { x: this.X + 28, y: this.haut + 26 }; }
    bandeau(t, d, ic) { this.bandeaux.push({ t, d, ic, age: 0 }); if (this.bandeaux.length > 3) this.bandeaux.splice(1, 1); }
    _retours(dt) {
      this.flots = this.flots.filter((f) => { f.age += dt; const p = this.jeu.rendu.projeter(f.x, f.y + f.age * 0.45, f.z), k = f.age / f.vie; f.b.position.set(p.u * this.W, p.v * this.H + f.dy); f.b.scale.set(k < 0.15 ? 0.6 + k * 3 : 1.05 - (k - 0.15) * 0.1); f.b.alpha = k > 0.7 ? (1 - k) / 0.3 : 1; if (k >= 1) { f.b.destroy({ children: true }); return false; } return true; });
      this.vols = this.vols.filter((v) => { v.age += dt; const k = Math.min(1, v.age / 0.55), e = k * k * (3 - 2 * k), c = this.cibleVol(v.k); v.s.position.set(v.x0 + (c.x - v.x0) * e + Math.sin(k * 3.14) * v.c, v.y0 + (c.y - v.y0) * e); if (k >= 1) { v.s.destroy(); if (v.n) this.recu(v.k, v.n); return false; } return true; });
      for (const k in this.gains) { const g = this.gains[k], p = this.posRes[k], z = this.puces[k]; g.age += dt; g.b.visible = !!p; if (p) { const e = Math.max(0, 1 - g.age / 0.3), s = 1 + 0.16 * e; z.scale.set(s); z.position.set(p.x - 19 - (s - 1) * p.w / 2, p.y - 17 - (s - 1) * 18); g.b.position.set(p.x + 10, p.y + 31); g.b.scale.set(1 + 0.4 * e); g.b.alpha = g.age > 1.2 ? Math.max(0, 1 - (g.age - 1.2) / 0.4) : 1; } if (g.age > 1.6) { g.b.destroy(); delete this.gains[k]; } }
      const b = this.bandeaux[0], c = this.cBandeau; if (b) { if (!b.fait) { b.fait = true; this._vide(c); const w = Math.min(330, this.L - 40), x = this.W / 2 - w / 2; this.cadre(c, 'brun', x, 0, w, 66); this.cadre(c, 'beige', x + 5, 5, w - 10, 54); this.icone(c, b.ic, x + 36, 31, 40); this.txt(c, b.t, x + 64, 21, 20, ENCRE, { max: w - 80 }); this.txt(c, b.d, x + 64, 42, 13.5, 0x7a5233, { max: w - 80, gras: false }); } b.age += dt; const k = b.age, e = k < 0.25 ? 1 - (1 - k / 0.25) ** 3 : k > 2.6 ? 1 - ((k - 2.6) / 0.3) ** 2 : 1; c.y = -80 + e * (this.haut + 205); if (k > 2.9) { this._vide(c); this.bandeaux.shift(); } }
    }
    // Tour abandonnée repérée ou château hors de l'écran : une petite pastille au bord y mène
    _reperes(sim) {
      const c = this.cRepere, R = this.jeu.rendu, l = []; c.visible = !this.feuille; if (this.feuille) return; const haut = this.haut + 105, bas = this.H - this.bas - 185, mx = this.W / 2, my = (haut + bas) / 2;
      for (const [x, z, ic] of [[0, 0, 'v_castle' + BYK.stade(sim.chateau)], ...sim.ruines.filter((r) => r.etat === 1).map((r) => [r.x + 0.5, r.z + 0.5, 'v_ruine'])]) { const p = R.projeter(x, 0.4, z), u = p.u * this.W, v = p.v * this.H; if (u > -10 && u < this.W + 10 && v > haut - 60 && v < bas + 90) continue; const dx = u - mx, dy = v - my, k = Math.min((mx - 28) / Math.abs(dx || 1), (bas - haut) / 2 / Math.abs(dy || 1)); l.push([x, z, ic, mx + dx * k, my + dy * k]); }
      const sg = l.map((q) => q[2] + q[0]).join(); if (sg !== this.sig.rep) { this.sig.rep = sg; this._vide(c); for (const [x, z, ic] of l) { const b = this.bouton(c, 'beige', 0, 0, 42, 42, () => this.jeu.voir(x, z)); this.icone(b.dedans, ic, 21, 19, 32); } } l.forEach((q, i) => c.children[i].position.set(q[3] - 21, q[4] - 21));
    }
    _guide(sim) { // cadre jaune qui pulse sur la prochaine action des premières quêtes
      const c = this.cGuide, q = sim.queteCourante(); let r = null; if (q && !this.feuille && !this.mode) { if (q.val < q.but && sim.quete < BYK.TUTO) { const k = { 0: 'tower', 1: 'nest', 2: 'grass', 5: 'tree', 7: 'path' }[sim.quete]; if (k && this.posInv && this.posInv[k]) r = this.posInv[k]; else if (sim.quete === 6 && this.posAppel && sim.cdAppel <= 0) r = this.posAppel; else if (sim.quete === 4 && sim.res.food + sim.res.wood + sim.res.iron > 2) r = this.posNav && this.posNav[1]; else if (k && sim.coins >= sim.prix(k)) r = this.posNav && this.posNav[2]; } }
      if (!this.gCadre) { this.gCadre = new PIXI.Graphics(); c.addChild(this.gCadre); } this.gCadre.clear(); if (r) { const e = 2 + Math.round(2 + Math.sin(this.t * 6) * 2), x = r.x - e, y = r.y - e, w = r.w + e * 2, h = r.h + e * 2; for (const [c2, d] of [[0x3d2616, 0], [0xffd23c, 1.5]]) { const p = 6 - d * 2; this.gCadre.beginFill(c2).drawRect(x + 3, y - 3 + d, w - 6, p).drawRect(x + 3, y + h - 3 + d, w - 6, p).drawRect(x - 3 + d, y + 3, p, h - 6).drawRect(x + w - 3 + d, y + 3, p, h - 6).endFill(); } }
    }
    maj(sim, dt) {
      this.t += dt; const d = sim.coins - this.affiche; this.affiche = Math.abs(d) < 1 ? sim.coins : this.affiche + d * Math.min(1, dt * 9); if (this.feuille !== 'reglages') this.confirme = false; if (this.mode && this.mode.type === 'pose' && !(sim.inv[this.mode.k] > 0)) this.mode = null;
      this._hud(sim); this._barre(sim); this.cBas.visible = !this.feuille; this._feuille(sim); this._reperes(sim); this._guide(sim); this._retours(dt);
    }

    // ---------- Toucher ----------
    toucher(x, y, conteneur = this.base) { // élément le plus haut sous le doigt
      // positions calculées à la main : les matrices de PIXI ne sont à jour qu'après un dessin
      const cherche = (n, px, py) => {
        if (!n.visible) return null; const lx = (px - n.x) / (n.scale.x || 1), ly = (py - n.y) / (n.scale.y || 1), z = n.zone, dedans = z && lx >= 0 && ly >= 0 && lx <= z[2] && ly <= z[3]; if (n.clip && !dedans) return null;
        for (let i = n.children ? n.children.length - 1 : -1; i >= 0; i--) { const r = cherche(n.children[i], lx, ly); if (r) { if (n.defil && !r.def) r.def = n.defil; return r; } } return dedans ? { n, def: n.defil } : null;
      };
      return cherche(conteneur, x * this.S, y * this.S);
    }
    enfoncer(n, oui) { if (!n || n.destroyed || !n.fond || !this.tex['ui_' + n.coul + '_bas']) { if (n && !n.destroyed && n.dedans) n.dedans.y = oui ? 2 : 0; return; } n.fond.texture = this.tex['ui_' + n.coul + (oui ? '_bas' : '')]; n.dedans.y = oui ? 2 : 0; }
    glisser(d, v) { const m = (this.defilMax || {})[d] || 0; this.defil[d] = Math.max(0, Math.min(m, this.defil[d] + v)); if (d === 'inv' && this.fenInv && !this.fenInv.destroyed) { this.fenInv.x = -this.defil.inv; } }
  }
  BYK.UI = UI;
})();

// ==== src/05-son.js ====
// Sons et musique. Chaque nom a plusieurs fichiers, un délai minimum entre deux lectures et un volume.
(() => {
  const S = { // nom: [fichiers, volume, délai, variation de hauteur]
    clic: [['clic.mp3'], 40, 0.05, 0.04], ouvre: [['ouvre.mp3'], 40, 0.1, 0.03], ferme: [['ferme.mp3'], 36, 0.1, 0.03], non: [['non.mp3'], 40, 0.2, 0], pose: [['pose1.mp3', 'pose2.mp3'], 60, 0.05, 0.08], achat: [['achat.mp3'], 32, 0.05, 0.05],
    piece: [['piece1.mp3'], 24, 0.07, 0], bois: [['bois.mp3'], 18, 0.35, 0.1], fer: [['fer.mp3'], 14, 0.35, 0.08], miam: [['miam.mp3'], 18, 0.35, 0.12], coup: [['coup1.mp3', 'coup2.mp3'], 10, 0.22, 0.12], os: [['os1.mp3', 'os2.mp3', 'os3.mp3'], 26, 0.16, 0.12],
    canon: [['canon.mp3'], 30, 0.18, 0.08], fleche: [['fleche.mp3'], 14, 0.2, 0.1], boum: [['boum.mp3'], 46, 0.2, 0.08], niveau: [['niveau.mp3'], 55, 0.2, 0], quete: [['quete.mp3'], 55, 0.2, 0], vol: [['vol.mp3'], 30, 1.5, 0], vente: [['vente.mp3'], 50, 0.1, 0.03], periode: [['periode.mp3'], 42, 0.5, 0], appel: [['appel.mp3'], 58, 0.5, 0],
  };
  // Petits bruits de la vie du royaume : jamais deux à la suite, toujours un silence entre eux
  const DOUX = new Set(['piece', 'bois', 'fer', 'miam', 'coup', 'os', 'fleche', 'canon', 'boum']), SILENCE = 0.8;
  const GAMME = [1, 1.122, 1.26, 1.498, 1.682, 2]; // pièces enchaînées : la note monte (gamme pentatonique), puis repart
  BYK.MUSIQUES = { calme: 'musique_jour.mp3', cerisiers: 'musique_jour.mp3', pluie: 'musique_soir.mp3', nuit: 'musique_soir.mp3', famine: 'musique_soir.mp3' };
  BYK.SONS = [...new Set(Object.values(S).flatMap((s) => s[0]))];
  BYK.Son = class { constructor(scene) { this.m = scene.getGame().getSoundManager(); this.dernier = {}; this.t = 0; this.courante = null; }
    jouer(n, on) { const s = S[n]; if (!s || !on || this.t - (this.dernier[n] ?? -9) < s[2]) return; const doux = DOUX.has(n); if (doux) { if (this.t - (this.tDoux ?? -9) < (this.silence || SILENCE)) return; this.tDoux = this.t; this.silence = SILENCE * (0.8 + Math.random() * 1.2); } let h = 1 + (Math.random() - 0.5) * 2 * s[3];
      if (n === 'piece') { this.serie = this.t - (this.dernier.piece ?? -9) < 1.6 ? (this.serie + 1) % GAMME.length : 0; h = GAMME[this.serie]; } this.dernier[n] = this.t; this.m.playSound(s[0][Math.floor(Math.random() * s[0].length)], false, s[1] * (doux ? 0.65 : 1), h); }
    musique(p, on) { const f = on ? BYK.MUSIQUES[p] : null; if (f === this.courante) return; this.courante = f; const a = this.m.getMusicOnChannel(1); if (a) a.stop(); if (f) this.m.playMusicOnChannel(f, 1, true, 24, 1); } };
})();

// ==== src/06-jeu.js ====
// Assemble tout : chargement, entrées, sauvegarde, boucle.
(() => {
  const CLE = () => (globalThis.BYK_TEST ? 'royaume-appat-test' : 'royaume-appat-1');
  const D = Object.fromEntries(Object.keys(BYK.ITEMS).filter((k) => BYK.ITEMS[k].cat === 'tuiles').map((k) => [k, 1]));
  class Jeu {
    constructor(scene) {
      this.scene = scene; this.game = scene.getGame(); this.pret = false; this.input = this.game.getInputManager(); this.tSave = 0; this.ptr = null; this.pince = null;
      this._ecran(true); this.chargement = this._charger().catch((e) => { console.error('Chargement', e && e.stack); this.erreur = e; });
    }
    async _charger() {
      const L = this.game.getResourceLoader(), img = [...BYK.ICONES.map((i) => i + '.png'), ...BYK.CADRES.map((c) => 'ui_' + c + '.png')]; const noms = [...img, 'Jersey15.ttf', 'royaume.glb', ...BYK.SONS, ...new Set(Object.values(BYK.MUSIQUES))].filter((n) => this.game.getResourceLoader().getResource ? L.getResource(n) : true);
      await L.loadResources(noms, () => {}); for (let i = 0; i < 30; i++) { try { const f = await document.fonts.load('20px "' + this.game.getFontManager().getFontFamily('Jersey15.ttf') + '"'); if (f.length) break; } catch (e) { void e; } await new Promise((r) => setTimeout(r, 100)); } // la police doit être prête avant de dessiner les textes volants
      const glb = !globalThis.BYK_PRIMITIFS && this.game.getModel3DManager().getModel('royaume.glb'); this.modeles = glb && glb.scene.children.length > 5 ? (BYK._geo = BYK._geo || BYK.lireModeles(glb)) : BYK.modelesPrimitifs(); this.demarrer();
    }
    demarrer() {
      let s = null; try { s = JSON.parse(localStorage.getItem(CLE())); } catch (e) { void e; } this.sim = new BYK.Sim(s && s.v >= 1 ? s : null); this.rendu = this.rendu || new BYK.Rendu(this.scene, this.modeles); this.rendu.version = -1; this.rendu.libre = false; this.rendu.appliquerPeriode(this.sim.periode, true);
      if (this.ui) this.ui.base.destroy({ children: true }); this.ui = new BYK.UI(this.scene, this); this.audio = this.audio || new BYK.Son(this.scene); this._ecran(true); if (this.sim.horsLigne) this.ui.ouvrir('retour'); else if (!s) this.ui.ouvrir('quetes'); this.pret = true;
      if (!this._vis) { this._vis = () => { if (document.visibilityState === 'hidden') this.sauver(); }; document.addEventListener('visibilitychange', this._vis); window.addEventListener('pagehide', this._vis); }
    }
    recommencer() { try { localStorage.removeItem(CLE()); } catch (e) { void e; } this.demarrer(); }
    sauver() { if (this.pret) try { localStorage.setItem(CLE(), JSON.stringify(this.sim.exporter())); } catch (e) { void e; } }
    get vitesse() { return BYK.CFG.vitesses[this.sim.options.vitesse] ?? 0.5; }
    changerVitesse() { const o = this.sim.options; o.vitesse = (o.vitesse + 1) % 3; this.son('clic'); this.ui.sig = {}; if (!o.vitesse) this.ui.bandeau('Pause', 'Tu peux continuer à construire', 'I_Clock'); this.sauver(); }
    reel(s) { return Math.ceil(s / (this.vitesse || 0.5)); } // secondes de jeu en vraies secondes
    voir(x, z) { const R = this.rendu; R.libre = true; R.cible.x = x; R.cible.z = z; this.inertie = null; }
    son(n) { if (this.audio) this.audio.jouer(n, this.sim.options.son); }
    musique() { if (this.audio) this.audio.musique(this.sim.periode, this.sim.options.musique); }
    pluieOr(x, y, n = 8) { for (let i = 0; i < n; i++) this.ui.vols.push({ s: this.ui.icone(this.ui.cFlot, 'I_GoldCoin', x, y, 20), k: 'coin', x0: x, y0: y, age: -i * 0.05, c: (Math.random() - 0.5) * 90 }); }
    retirer(c, mode) { const { x, z } = c; if (this.sim.retirer(x, z, mode)) { this.ui.fermer(true); this.son(mode === 'vendre' ? 'vente' : 'pose'); } else this.son('non'); }

    // Résolution : celle de la fenêtre, densité plafonnée à 2 ; zones sûres de l'iPhone
    _ecran(force) {
      const w = window.innerWidth, h = window.innerHeight, dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1)), g = this.game, test = globalThis.BYK_TEST; const sg = test ? g.getGameResolutionWidth() + 'x' + g.getGameResolutionHeight() : w + 'x' + h + 'x' + dpr; if (!force && sg === this._sg) return; this._sg = sg;
      if (!this._meta) { this._meta = true; const m = document.querySelector('meta[name=viewport]'); if (m && !/viewport-fit/.test(m.content)) m.content += ', viewport-fit=cover'; const d = (this._sonde = document.createElement('div')); d.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom) 0'; document.body.appendChild(d); }
      let W = w, H = h, S = dpr; if (test) { W = 390; H = (390 * g.getGameResolutionHeight()) / g.getGameResolutionWidth(); if (H < 600) { H = 844; W = (H * g.getGameResolutionWidth()) / g.getGameResolutionHeight(); } S = g.getGameResolutionWidth() / W; } else { const k = W < 340 ? W / 340 : H < 620 ? H / 620 : 1; W /= k; H /= k; S = dpr * k; g.setAdaptGameResolutionAtRuntime(false); if (g.getGameResolutionWidth() !== Math.round(w * dpr) || g.getGameResolutionHeight() !== Math.round(h * dpr)) g.setGameResolutionSize(Math.round(w * dpr), Math.round(h * dpr)); }
      const cs = getComputedStyle(this._sonde), a = parseFloat(cs.paddingTop) || 0, b = parseFloat(cs.paddingBottom) || 0; this.S = S; this.W = W; this.H = H; if (this.ui) this.ui.dimensions(W, H, S, a, Math.max(4, b * 0.7));
    }

    // ---------- Entrées : un doigt ou la souris, deux doigts pour zoomer ----------
    _entrees(dt) {
      const I = this.input, ids = I.getAllTouchIdentifiers(), ui = this.ui, R = this.rendu, mol = I.getMouseWheelDelta(); if (mol) { const h = this.ptr ? null : ui.toucher(I.getCursorX() / this.S, I.getCursorY() / this.S); if (h && h.def) ui.glisser(h.def, -mol * 0.5); else if (!h) R.libre = true, R.dVoulu *= mol > 0 ? 0.9 : 1.11; }
      if (ids.length >= 2) { const a = [I.getTouchX(ids[0]), I.getTouchY(ids[0])], b = [I.getTouchX(ids[1]), I.getTouchY(ids[1])], d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (this.pince) R.libre = true, R.dVoulu *= this.pince / Math.max(20, d); this.pince = Math.max(20, d); if (this.ptr) { ui.enfoncer(this.ptr.n, false); this.ptr = null; } this.bloque = true; return; } this.pince = null;
      const bas = I.isMouseButtonPressed(0) || ids.length > 0; const x = (ids.length ? I.getTouchX(ids[0]) : I.getCursorX()) / this.S, y = (ids.length ? I.getTouchY(ids[0]) : I.getCursorY()) / this.S;
      if (this.bloque) { if (!bas) this.bloque = false; return; }
      if (bas && !this.ptr) { const h = ui.toucher(x, y); this.ptr = { x0: x, y0: y, x, y, t: 0, h, n: h && h.n, bouge: false, vx: 0, vz: 0 }; if (h) ui.enfoncer(h.n, true); else this.ptr.sol = R.viser(x / this.W, y / this.H); this.inertie = null; return; }
      const p = this.ptr; if (!p) { if (this.inertie) { const k = Math.exp(-dt * 6); R.cible.x += this.inertie.x * dt; R.cible.z += this.inertie.z * dt; this.inertie.x *= k; this.inertie.z *= k; if (Math.hypot(this.inertie.x, this.inertie.z) < 0.05) this.inertie = null; } return; }
      if (bas) {
        p.t += dt; const dx = x - p.x, dy = y - p.y; if (!p.bouge && Math.hypot(x - p.x0, y - p.y0) > 9) { p.bouge = true; if (p.n) ui.enfoncer(p.n, false); }
        if (p.bouge) { if (p.h) { if (p.h.def) ui.glisser(p.h.def, p.h.def === 'inv' ? -dx : -dy); } else { const s = R.viser(x / this.W, y / this.H), mx = p.sol.x - s.x, mz = p.sol.z - s.z; R.libre = true; R.cible.x += mx; R.cible.z += mz; R._camera(0, this.sim); p.sol = R.viser(x / this.W, y / this.H); p.vx = p.vx * 0.7 + (mx / Math.max(dt, 0.008)) * 0.3; p.vz = p.vz * 0.7 + (mz / Math.max(dt, 0.008)) * 0.3; } } p.x = x; p.y = y; return;
      }
      this.ptr = null; if (p.n) ui.enfoncer(p.n, false);
      if (p.bouge) { if (!p.h) this.inertie = { x: Math.max(-8, Math.min(8, p.vx)), z: Math.max(-8, Math.min(8, p.vz)) }; return; }
      if (p.h) { if (p.n && !p.n.destroyed && p.n.tap) p.n.tap(); else { const h = ui.toucher(p.x, p.y); if (h && h.n.tap && h.n.coul) h.n.tap(); } return; } this._sol(p.x, p.y);
    }
    _sol(x, y) {
      const R = this.rendu, S = this.sim, m = this.ui.mode, g = R.viser(x / this.W, y / this.H), cx = Math.round(g.x), cz = Math.round(g.z);
      if (m) {
        if (m.type === 'pose') { if (S.peutPoser(m.k, cx, cz) && S.poser(m.k, cx, cz)) { if (!(S.inv[m.k] > 0)) this.ui.mode = null; } else { const c = S.case(cx, cz); this.son('non'); this.ui.flot(g.x, 0.2, g.z, c && c.o && BYK.ITEMS[m.k].sur === 'vide' ? 'Retire l’objet d’abord' : BYK.TAILLE(m.k) > 1 ? 'Il faut 4 tuiles libres' : 'Impossible', 0xff8a70, 15); } }
        else if ((S.ancre(cx, cz) !== S.case(m.x, m.z) || BYK.TAILLE(m.k) > 1) && S.deplacer(m.x, m.z, cx, cz)) this.ui.mode = null; else if (cx === m.x && cz === m.z) this.ui.mode = null; else { this.son('non'); this.ui.flot(g.x, 0.2, g.z, 'Impossible', 0xff8a70, 15); } return;
      }
      { const r = S.ruine(cx, cz) || S.ruines.find((q) => q.etat === 1 && (() => { const p = R.projeter(q.x + 0.5, 0.7, q.z + 0.5); return Math.hypot(p.u * this.W - x, p.v * this.H - y) < 30; })()); if (r && r.etat === 1) { this.ui.ouvrir('ruine', { x: r.x, z: r.z }); return; } if (r) return; }
      const pres = (px, py, pz) => { const q = R.projeter(px, py, pz); return Math.hypot(q.u * this.W - x, q.v * this.H - y); }; let c = null, d = 24; // les objets au sol ne se touchent pas : ce sont les soldats qui ramassent
      for (const q of S.cases.values()) if ((q.o && q.o !== 'partie') || (q.t === 'castle' && !q.x && !q.z)) { const gr = q.o === 'tower' || q.t === 'castle', e = pres(q.cx, gr ? 0.8 : 0.2, q.cz) * (gr ? 0.7 : 1.2); if (e < d) { d = e; c = q; } } c = S.ancre(cx, cz) || c; if (c && !c.o && c.t !== 'castle') { let b = null, bd = 16; for (const q of S.cases.values()) if (q.o === 'tower') { const e = pres(q.cx, 1.1, q.cz); if (e < bd) { bd = e; b = q; } } c = b || c; } if (c) this.ui.ouvrir('fiche', { x: c.x, z: c.z });
    }

    // ---------- Événements de la simulation : son, particules, textes ----------
    _evenements() {
      const R = this.rendu, U = this.ui, OR = ['#ffd84a', '#ffb52e', '#fff2a8'], T = { food: ['#e8505b', '#7ccf5a'], wood: ['#b9783f', '#8a5429'], iron: ['#dfe6f2', '#98a4ba'], champi: ['#e8505b', '#ffffff'], cerise: ['#e0355a', '#ff9fc4'], glace: ['#bfefff', '#ffffff'], coco: ['#8a5a34', '#ffffff'], coin: OR };
      for (const e of this.sim.ev) { const mi = this.sim.ancre(e.x, e.z), px = mi ? mi.cx : e.x, pz = mi ? mi.cz : e.z; switch (e.t) {
        case 'pose': R.naitre(e.x, e.z); R.particule(px, 0.03, pz, 10, D[e.k] ? ['#8fd977', '#d9a066', '#ffffff'] : ['#ffffff', '#ffe7a8', '#d8c3a0'], { v: 2, h: 1.1, t: 0.055, vie: 0.5 }); this.son('pose'); this.tSave = Math.min(this.tSave, 1); break;
        case 'retire': R.particule(e.x, 0.05, e.z, 12, ['#d8c3a0', '#ffffff'], { v: 1.6, h: 1.3 }); R.sale = true; this.tSave = Math.min(this.tSave, 1); break;
        case 'vente': U.flot(e.x, 0.3, e.z, '+' + BYK.fmt(e.v), 0xffe066, 20); U.vol('coin', e.x, 0.3, e.z); break;
        case 'achat': this.son('achat'); break; case 'sortie': break;
        case 'porte': R.particule(e.x, 0.05, e.z, 2, ['#8b6cff', '#4a3a86'], { v: 0.7, h: 1.6, t: 0.035, vie: 0.5, g: 2 }); break;
        case 'touche': R.particule(e.x, 0.12, e.z, 1, ['#ffffff', '#ffe08a'], { v: 0.8, h: 0.8, t: 0.03, vie: 0.28 }); if (e.par === 'soldat') this.son('coup'); break;
        case 'mort': R.particule(e.x, 0.1, e.z, 4, ['#f4ecd8', '#d9cdb0', '#8f8674'], { v: 1.3, h: 1.7, t: 0.045, vie: 0.6 }); this.son('os'); break;
        case 'tir': R.particule(e.x + Math.sin(e.a) * 0.3, 0.22, e.z + Math.cos(e.a) * 0.3, e.k === 'ballista' ? 1 : 3, ['#ffffff', '#ffd27a', '#8b8b8b'], { v: 0.9, h: 0.7, t: 0.05, vie: 0.3, g: 1 }); this.son(e.k === 'ballista' ? 'fleche' : 'canon'); break;
        case 'explosion': R.particule(e.x, 0.06, e.z, 11, ['#ff8a2a', '#ffd04a', '#5b4a45', '#ffffff'], { v: 2.6 * e.r + 0.6, h: 2.1, t: 0.075, vie: 0.6 }); this.son('boum'); break;
        case 'piques': R.particule(e.x, 0.1, e.z, 5, ['#dfe6f2', '#ffffff'], { v: 0.9, h: 1.2, t: 0.03, vie: 0.3 }); break;
        case 'ramasse': R.particule(e.x, 0.1, e.z, 1, T[e.k], { v: 0.5, h: 1.2, t: 0.03, vie: 0.35 }); break;
        case 'appel': U.bandeau('Ils arrivent !', e.n + ' monstres, butin +50 %', 'I_C_RawMeat'); this.son('appel'); for (const p of this.sim.nids) R.particule(p.x, 0.05, p.z, 14, ['#8b6cff', '#ff6b57', '#ffffff'], { v: 1.6, h: 2.8, t: 0.06, vie: 0.9 }); break;
        case 'gain': if (BYK.CFG.prix[e.k] > 6) U.rare = e.k; if (e.k !== 'coin') U.vol(e.k, e.x, 1.1, e.z, e.n); if (e.k === 'coin') { U.flot(e.x, 1.5, e.z, '+' + BYK.fmt(e.n), 0xffe066, 16); this.son('piece'); } else { U.flot(e.x, 1.75, e.z, '+' + BYK.fmt(e.n), 0xffffff, 20, 1.5, U.ic(e.k), -(e.i || 0) * 24); this.son({ food: 'miam', wood: 'bois', iron: 'fer' }[e.k] || 'miam'); } break;
        case 'vol': if (e.n > 0) { U.flot(e.x, 0.5, e.z, 'Vol ! -' + BYK.fmt(e.n), 0xff7a66, 18, 1.4); this.son('vol'); R.particule(e.x, 0.15, e.z, 8, ['#ff6b57', '#7a2f2a'], { v: 1.2, h: 1.4 }); } break;
        case 'ko': R.particule(e.x, 0.12, e.z, 9, ['#7fb0ff', '#ffffff'], { v: 1, h: 1.6 }); break;
        case 'niveau': R.naitre(e.x, e.z); R.particule(px, 1, pz, 30, ['#ffd84a', '#ff7ab0', '#6fd3ff', '#8fe37a', '#ffffff'], { v: 2.2, h: 3, t: 0.06, vie: 1.1, g: 4.5 }); U.flot(px, 1.7, pz, 'Niveau ' + e.n + ' !', 0xffe066, 24, 1.5); this.son('niveau'); this.tSave = 1; break;
        case 'amel': this.son('niveau'); break; case 'marche': this.son('vente'); { for (let i = 0; i < 6; i++) this.ui.vols.push({ s: this.ui.icone(this.ui.cFlot, 'I_GoldCoin', 0, 0, 20), k: 'coin', x0: this.W / 2 + (Math.random() - 0.5) * 120, y0: this.H - 200, age: -i * 0.04, c: (Math.random() - 0.5) * 90 }); } break;
        case 'quete': this.son('quete'); this.pluieOr(this.W / 2, this.H - 260); this.tSave = Math.min(this.tSave, 1); break;
        case 'etape': { const q = this.sim.queteCourante(); U.bandeau(e.n >= BYK.TUTO ? 'Tutoriel terminé !' : 'Bien joué ! +' + e.or, (e.n >= BYK.TUTO ? 'La suite est dans Quêtes' : q.txt), 'I_Scroll'); break; }
        case 'lien': R.particule(e.x, 0.15, e.z, 10, ['#ffd84a', '#ffffff'], { v: 0.9, h: 1.8, t: 0.04, vie: 0.7, g: 2.5 }); break;
        case 'voisinage': { const v = BYK.VOISINS[e.id]; U.bandeau('Voisinage : ' + v.nom + ' ! +' + BYK.fmt(e.v), v.desc, 'v_' + v.vig); R.particule(e.x, 0.15, e.z, 26, ['#ffd84a', '#8fe37a', '#ffffff'], { v: 1.4, h: 2.6, t: 0.05, vie: 0.9, g: 3 }); this.son('niveau'); break; }
        case 'reperee': U.bandeau('Tour abandonnée !', e.biome ? 'Un biome inconnu : ' + BYK.BIOMES[e.biome].nom : 'Envahis-la pour la garder', 'v_ruine'); R.particule(e.x, 0.3, e.z, 14, ['#ffffff', '#cfd3e0'], { v: 1.2, h: 1.6, t: 0.05, vie: 0.8 }); this.son('periode'); break;
        case 'siege': U.bandeau('À l’attaque !', e.n + ' gardiens à vaincre', 'S_Bow10'); this.son('appel'); break;
        case 'prise': R.naitre(e.x, e.z); R.particule(px, 1, pz, 36, ['#ffd84a', '#ff7ab0', '#6fd3ff', '#8fe37a', '#ffffff'], { v: 2.2, h: 3.4, t: 0.06, vie: 1.1, g: 4.5 }); U.bandeau('Tour conquise !', e.biome ? 'Biome ' + BYK.BIOMES[e.biome].nom + ' en vente en boutique' : 'Trésor : +' + BYK.fmt(e.v), e.biome ? 'v_' + BYK.BIOMES[e.biome].vig : 'v_tower'); this.son('niveau'); this.tSave = 1; break;
        case 'biome': U.bandeau('Biome ' + BYK.BIOMES[e.b].nom + ' !', '5 tuiles offertes, nouveaux objets en vente', 'v_' + BYK.BIOMES[e.b].vig); this.son('niveau'); this.tSave = 1; break;
        case 'periode': R.appliquerPeriode(e.p); { const P = BYK.PERIODES[e.p]; U.bandeau(P.nom, P.desc, { calme: 'S_Light02', pluie: 'S_Water01', nuit: 'S_Light03', cerisiers: 'I_C_Cherry', famine: 'I_Bone' }[e.p]); } this.son('periode'); break;
      } }
      this.sim.ev.length = 0;
    }
    image() {
      if (!this.pret) return; const dt = Math.min(0.1, this.scene.getElapsedTime() / 1000); this._ecran(); this.audio.t += dt; this._entrees(dt); if (!this.pret) return; const S = this.sim, U = this.ui; S.options.reel = (S.options.reel ?? S.temps) + dt; this.rendu.flux = this.vitesse;
      let r = dt * this.vitesse; while (r > 1e-6) { S.tick(Math.min(r, 0.05)); r -= 0.05; } this._evenements(); if (this.input.anyMouseButtonPressed() || this.input.getAllTouchIdentifiers().length) this.touche = true; if (this.touche) this.musique();
      let vue = null; const m = U.mode; if (m) { const sg = m.k + S.version; if (sg !== this.casesSig) { this.casesSig = sg; this.cases = S.casesValides(m.k, m.type === 'depl' ? S.case(m.x, m.z) : null).map(([x, z]) => [x, z, BYK.ITEMS[m.k].sur === 'sol' && S.lierait(m.k, x, z)]); } vue = { cases: this.cases, vide: BYK.ITEMS[m.k].sur === 'vide' }; if (m.type === 'depl') vue.sel = S.case(m.x, m.z); } else if (U.fiche) { const c = S.case(U.fiche.x, U.fiche.z); if (!c) vue = { sel: U.fiche }; if (c) { vue = { sel: c }; const ry = c.o === 'tower' ? BYK.TOURS[c.n - 1].rayon : BYK.ARMES[c.o] && BYK.ARMES[c.o].rayon; if (ry) vue.rayon = { x: c.cx, z: c.cz, r: ry }; } }
      this.rendu.maj(S, dt, vue); U.maj(S, dt); this.tSave = (this.tSave ?? 8) - dt; if (this.tSave <= 0) { this.tSave = 8; this.sauver(); }
    }
  }
  BYK.Jeu = Jeu;
})();

}
if (!runtimeScene.__byk) runtimeScene.__byk = globalThis.__byk = new BYK.Jeu(runtimeScene);
runtimeScene.__byk.image();
};
gdjs.RoyaumeCode.eventsList0 = function(runtimeScene) {

{


gdjs.RoyaumeCode.userFunc0x959d80(runtimeScene);

}


{


gdjs.RoyaumeCode.userFunc0x914d88(runtimeScene);

}


{


gdjs.RoyaumeCode.userFunc0x913830(runtimeScene);

}


};

gdjs.RoyaumeCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.RoyaumeCode.GDModelesObjects1.length = 0;

gdjs.RoyaumeCode.eventsList0(runtimeScene);
gdjs.RoyaumeCode.GDModelesObjects1.length = 0;


return;

}

gdjs['RoyaumeCode'] = gdjs.RoyaumeCode;
