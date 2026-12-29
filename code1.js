gdjs.RoyaumeCode = {};
gdjs.RoyaumeCode.localVariables = [];
gdjs.RoyaumeCode.idToCallbackMap = new Map();
gdjs.RoyaumeCode.GDModelesObjects1= [];


gdjs.RoyaumeCode.userFunc0x964a60 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Généré par tools/injecter.mjs à partir de src/ : ne pas modifier ici.
if (globalThis.__BYK_V !== 'my94onfg') { globalThis.__BYK_V = 'my94onfg'; globalThis.BYK = {}; }
if (!globalThis.BYK.lot0) { globalThis.BYK.lot0 = true;
// ==== src/01-regles.js ====
// Royaume Appât : règles et équilibrage. Aucune dépendance au moteur, testable avec Node (tools/simuler.mjs).
const BYK = (globalThis.BYK = globalThis.BYK || {});

BYK.CFG = {
  rayonMax: 7, debutPeriodes: 600, dureePeriode: 180, horsLigneMax: 7200, horsLigneTaux: 0.6, delaiAppel: 30, butinAppel: 1.5,
  maxEnnemis: 70, maxObjetsSol: 130, prix: { food: 3, wood: 4, iron: 6 }, stockBase: 60,
};

// sur : 'vide' (tuile), 'grass', 'path' | need : nombre de tuiles pour débloquer
BYK.ITEMS = {
  grass: { nom: 'Herbe', cat: 'tuiles', sur: 'vide', prix: 8, x: 1.085, appat: 0.5, desc: 'Fait pousser des ressources' },
  path: { nom: 'Chemin', cat: 'tuiles', sur: 'vide', prix: 14, x: 1.13, appat: 1.5, desc: 'Les monstres arrivent au bout' },
  tower: { nom: 'Tour', cat: 'tours', sur: 'grass', prix: 120, x: 1.7, appat: 2, desc: 'Envoie des soldats' },
  tree: { nom: 'Sapins', cat: 'nature', sur: 'grass', prix: 24, x: 1.17, appat: 0.5, desc: 'Donne du bois', prod: ['wood', 0.055, 1] },
  wheat: { nom: 'Blé', cat: 'nature', sur: 'grass', prix: 30, x: 1.17, appat: 0.5, need: 8, desc: 'Donne de la nourriture', prod: ['food', 0.075, 1] },
  rocks: { nom: 'Rochers', cat: 'nature', sur: 'grass', prix: 45, x: 1.17, appat: 0.5, need: 10, desc: 'Donne du fer', prod: ['iron', 0.06, 1] },
  bigtree: { nom: 'Grands arbres', cat: 'nature', sur: 'grass', prix: 160, x: 1.22, appat: 1, need: 22, desc: 'Beaucoup de bois', prod: ['wood', 0.07, 3] },
  pumpkin: { nom: 'Citrouilles', cat: 'nature', sur: 'grass', prix: 190, x: 1.22, appat: 1, need: 26, desc: 'Beaucoup de nourriture', prod: ['food', 0.08, 4] },
  crystal: { nom: 'Cristal', cat: 'nature', sur: 'grass', prix: 320, x: 1.24, appat: 2, need: 32, desc: 'Beaucoup de fer', prod: ['iron', 0.065, 3] },
  spikes: { nom: 'Piques', cat: 'armes', sur: 'path', prix: 70, x: 1.3, appat: 2, need: 9, desc: 'Blessent et ralentissent' },
  mine: { nom: 'Mine', cat: 'armes', sur: 'path', prix: 95, x: 1.3, appat: 2.5, need: 12, desc: 'Explose puis se réarme' },
  ballista: { nom: 'Arbalète', cat: 'armes', sur: 'grass', prix: 210, x: 1.4, appat: 3, need: 14, desc: 'Tire vite, vise loin' },
  cannon: { nom: 'Canon', cat: 'armes', sur: 'grass', prix: 340, x: 1.42, appat: 4, need: 20, desc: 'Boulets en zone' },
  catapult: { nom: 'Catapulte', cat: 'armes', sur: 'grass', prix: 1100, x: 1.5, appat: 7, need: 36, desc: 'Écrase les foules' },
};

BYK.TOURS = [
  { soldats: 2, vitesse: 0.9, stock: 30, rayon: 2.6, degats: 5, pv: 30 },
  { soldats: 3, vitesse: 1.05, stock: 70, rayon: 3.3, degats: 8, pv: 55, cout: { coins: 260, wood: 30, iron: 15 } },
  { soldats: 5, vitesse: 1.2, stock: 140, rayon: 4.2, degats: 13, pv: 95, cout: { coins: 1100, wood: 110, iron: 70 } },
];
BYK.CHATEAU = [
  { stock: 0, prix: 1 },
  { stock: 80, prix: 1.25, cout: { coins: 600, wood: 60, iron: 40 } },
  { stock: 220, prix: 1.6, cout: { coins: 3200, wood: 180, iron: 130 } },
];
BYK.ARMES = {
  ballista: { rayon: 2.6, degats: 13, zone: 0, cd: 1.3, vit: 5 },
  cannon: { rayon: 2.1, degats: 18, zone: 0.55, cd: 2.4, vit: 3.4 },
  catapult: { rayon: 3.4, degats: 55, zone: 0.85, cd: 4.2, vit: 2.2 },
};
BYK.ENNEMIS = {
  minion: { pv: 12, vit: 0.4, or: 4, coup: 3, t: 0 },
  rogue: { pv: 9, vit: 0.66, or: 5, coup: 3, t: 14 },
  warrior: { pv: 46, vit: 0.26, or: 11, coup: 7, t: 28 },
  mage: { pv: 28, vit: 0.33, or: 16, coup: 9, t: 48 },
};
BYK.AMELIOS = {
  epee: { nom: 'Épées', desc: 'Dégâts +15 %', max: 10, cout: { wood: 10, iron: 20 } },
  bottes: { nom: 'Bottes', desc: 'Vitesse +8 %', max: 10, cout: { wood: 25, iron: 8 } },
  sac: { nom: 'Sacs', desc: '1 objet porté en plus', max: 5, cout: { wood: 40, iron: 15 } },
  butin: { nom: 'Butin', desc: 'Pièces +10 %', max: 10, cout: { wood: 20, iron: 30 } },
};
BYK.PERIODES = {
  calme: { nom: 'Calme', desc: 'Tout est normal', res: 1, monstres: 1, vit: 1, cueillette: 1, gain: 1, soldats: 1 },
  pluie: { nom: 'Pluie', desc: 'Plus de ressources, récolte lente', res: 1.9, monstres: 1, vit: 1, cueillette: 0.45, gain: 1, soldats: 1 },
  nuit: { nom: 'Nuit', desc: 'Les monstres affluent', res: 1, monstres: 2.1, vit: 1, cueillette: 1, gain: 1, soldats: 1 },
  cerisiers: { nom: 'Cerisiers', desc: 'Tout va plus vite, récoltes doublées', res: 1.3, monstres: 1.2, vit: 1.5, cueillette: 1.6, gain: 2, soldats: 1 },
  famine: { nom: 'Famine', desc: 'Peu de ressources, moins de soldats', res: 0.35, monstres: 1, vit: 1, cueillette: 1, gain: 1, soldats: 0.6 },
};
BYK.CYCLE = ['pluie', 'nuit', 'calme', 'cerisiers', 'famine'];

BYK.QUETES = [
  { txt: 'Pose ta tour sur l’herbe', but: 1, val: (s) => s.compte('tower'), or: 20 },
  { txt: 'Pose 3 chemins depuis le château', but: 3, val: (s) => s.compte('path'), or: 25 },
  { txt: 'Pose 4 herbes', but: 6, val: (s) => s.compte('grass'), or: 30 },
  { txt: 'Élimine 5 monstres', but: 5, val: (s) => s.stats.tues, or: 40 },
  { txt: 'Appâte une vague de monstres', but: 1, val: (s) => s.stats.vagues, or: 50 },
  { txt: 'Vends des ressources au marché', but: 1, val: (s) => s.stats.ventes, or: 40 },
  { txt: 'Plante 2 sapins', but: 2, val: (s) => s.compte('tree'), or: 60 },
  { txt: 'Agrandis : 14 tuiles', but: 14, val: (s) => s.nbTuiles, or: 90 },
  { txt: 'Pose une arme ou un piège', but: 1, val: (s) => s.nbArmes(), or: 120 },
  { txt: 'Construis une 2e tour', but: 2, val: (s) => s.compte('tower'), or: 160 },
  { txt: 'Améliore une tour au niveau 2', but: 2, val: (s) => s.niveauTour(), or: 250 },
  { txt: 'Agrandis : 25 tuiles', but: 25, val: (s) => s.nbTuiles, or: 350 },
  { txt: 'Atteins 40 d’appât', but: 40, val: (s) => Math.floor(s.appat), or: 450 },
  { txt: 'Élimine 200 monstres', but: 200, val: (s) => s.stats.tues, or: 600 },
  { txt: 'Améliore le château', but: 2, val: (s) => s.chateau, or: 900 },
  { txt: 'Une tour au niveau 3', but: 3, val: (s) => s.niveauTour(), or: 1500 },
  { txt: 'Agrandis : 50 tuiles', but: 50, val: (s) => s.nbTuiles, or: 2500 },
  { txt: 'Atteins 100 d’appât', but: 100, val: (s) => Math.floor(s.appat), or: 4000 },
  { txt: 'Château au niveau 3', but: 3, val: (s) => s.chateau, or: 6000 },
  { txt: 'Élimine 2 000 monstres', but: 2000, val: (s) => s.stats.tues, or: 9000 },
  { txt: 'Un royaume de 100 tuiles', but: 100, val: (s) => s.nbTuiles, or: 20000 },
];

// ==== src/02-simulation.js ====
// Simulation complète du royaume. Produit des événements (this.ev) lus par le rendu, l'interface et le son.
(() => {
  const C = BYK.CFG, I = BYK.ITEMS, D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const key = (x, z) => x + ',' + z, rnd = (a, b) => a + Math.random() * (b - a), dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  BYK.key = key;

  class Sim {
    constructor(save) {
      this.ev = []; this.ennemis = []; this.soldats = []; this.sol = []; this.tirs = []; this.id = 1; this.cases = new Map();
      this.coins = 30; this.res = { food: 0, wood: 0, iron: 0 }; this.inv = { grass: 6, path: 4, tower: 1 }; this.achats = {};
      this.temps = 0; this.chateau = 1; this.amel = { epee: 0, bottes: 0, sac: 0, butin: 0 }; this.quete = 0; this.periodesActives = true;
      this.stats = { tues: 0, ventes: 0, gagne: 0, voles: 0, ramasses: 0, vagues: 0 }; this.cdAppel = 0; this._file = 0; this._tFile = 0; this.revenu = 0; this._gain = 0; this._tGain = 0; this._tSpawn = 3;
      this.options = { son: 1, musique: 1, ombres: true };
      if (save) this.charger(save);
      else { this._poserCase(0, 0, 'castle'); this._poserCase(1, 0, 'grass'); this._poserCase(-1, 0, 'grass'); }
      this.recalculer();
      if (save) for (const c of this.cases.values()) if (c.o === 'tower') this._recruter(c);
    }
    emit(t, d) { this.ev.push(Object.assign({ t }, d)); }

    // ---------- Sauvegarde ----------
    exporter() {
      return { v: 1, date: Date.now(), coins: Math.floor(this.coins), res: this.res, inv: this.inv, achats: this.achats, temps: Math.round(this.temps), chateau: this.chateau,
        amel: this.amel, quete: this.quete, periodesActives: this.periodesActives, stats: this.stats, revenu: this.revenu, options: this.options, tuto: this.tuto,
        cases: [...this.cases.values()].map((c) => [c.x, c.z, c.t, c.o || 0, c.n || 0, c.r || 0]) };
    }
    charger(s) {
      for (const k of ['coins', 'temps', 'chateau', 'quete', 'periodesActives', 'revenu', 'tuto']) if (s[k] !== undefined) this[k] = s[k];
      for (const k of ['res', 'amel', 'stats', 'options']) Object.assign(this[k], s[k]);
      if (s.stats && s.stats.vagues === undefined && this.quete >= 4) this.quete++; // quête « Appâte une vague » ajoutée après le Build v1
      this.inv = s.inv || {}; this.achats = s.achats || {};
      for (const [x, z, t, o, n, r] of s.cases) { this._poserCase(x, z, t); const c = this.cases.get(key(x, z)); if (o) { c.o = o; c.n = n || 1; c.r = r; c.cd = 1; } }
      const abs = Math.min(C.horsLigneMax, (Date.now() - (s.date || Date.now())) / 1000);
      if (abs > 60 && this.revenu > 0) this.horsLigne = { duree: abs, coins: Math.floor(abs * this.revenu * C.horsLigneTaux) };
    }
    encaisserHorsLigne() { if (this.horsLigne) { this.gagner(this.horsLigne.coins, false); this.horsLigne = null; } }

    // ---------- Royaume ----------
    _poserCase(x, z, t) { this.cases.set(key(x, z), { x, z, t, o: null, n: 0, r: 0, cd: 0, prod: rnd(4, 14), h: Math.abs((x * 73856093) ^ (z * 19349663)) % 1000 }); }
    case(x, z) { return this.cases.get(key(x, z)); }
    compte(k) { let n = 0; for (const c of this.cases.values()) if (c.t === k || c.o === k) n++; return n; }
    nbArmes() { let n = 0; for (const c of this.cases.values()) if (c.o && I[c.o].cat === 'armes') n++; return n; }
    niveauTour() { let n = 0; for (const c of this.cases.values()) if (c.o === 'tower') n = Math.max(n, c.n); return n; }
    recalculer() {
      this.nbTuiles = this.cases.size; let a = 0, stock = C.stockBase + BYK.CHATEAU[this.chateau - 1].stock;
      for (const c of this.cases.values()) { if (I[c.t]) a += I[c.t].appat; if (c.o) { a += I[c.o].appat * (c.n || 1); if (c.o === 'tower') stock += BYK.TOURS[c.n - 1].stock; } }
      this.appat = a; this.stockMax = stock; this.version = (this.version || 0) + 1;
      // Chemins : parcours en largeur depuis le château
      for (const c of this.cases.values()) { c.d = -1; c.suiv = null; }
      const ch = this.case(0, 0); ch.d = 0; const q = [ch];
      while (q.length) { const c = q.shift(); for (const [dx, dz] of D4) { const v = this.case(c.x + dx, c.z + dz); if (v && v.t === 'path' && v.d < 0) { v.d = c.d + 1; v.suiv = c; q.push(v); } } }
      const relies = [...this.cases.values()].filter((c) => c.t === 'path' && c.d > 0);
      const voisins = (c) => D4.filter(([dx, dz]) => { const v = this.case(c.x + dx, c.z + dz); return v && (v.t === 'path' || v.t === 'castle'); }).length;
      this.portes = relies.filter((c) => voisins(c) === 1);
      if (!this.portes.length && relies.length) this.portes = [relies.reduce((m, c) => (c.d > m.d ? c : m))];
    }
    // Case valide pour cet objet ?
    peutPoser(k, x, z) {
      const c = this.case(x, z), it = I[k];
      if (Math.max(Math.abs(x), Math.abs(z)) > C.rayonMax) return false;
      if (it.sur === 'vide' && c) return c.t !== 'castle' && c.t !== k && !c.o; // herbe et chemin se remplacent si la case est nue
      if (it.sur === 'vide') return D4.some(([dx, dz]) => this.case(x + dx, z + dz));
      return !!c && c.t === it.sur && !c.o;
    }
    casesValides(k) {
      const out = [], R = C.rayonMax;
      for (let x = -R; x <= R; x++) for (let z = -R; z <= R; z++) if (this.peutPoser(k, x, z)) out.push([x, z]);
      return out;
    }
    poser(k, x, z, gratuit) {
      if (!this.peutPoser(k, x, z) || (!gratuit && !(this.inv[k] > 0))) return false;
      if (!gratuit) this.inv[k]--;
      const avant = I[k].sur === 'vide' && this.case(x, z);
      if (avant) { this.inv[avant.t] = (this.inv[avant.t] || 0) + 1; avant.t = k; avant.prod = rnd(4, 14); } // l'ancienne tuile revient dans l'inventaire
      else if (I[k].sur === 'vide') this._poserCase(x, z, k);
      else { const c = this.case(x, z); c.o = k; c.n = 1; c.cd = 1; if (k === 'tower') this._recruter(c); this.sol = this.sol.filter((s) => !(Math.round(s.x) === x && Math.round(s.z) === z && s.res === 0 && Math.hypot(s.x - x, s.z - z) < 0.22)); }
      this.recalculer(); this.emit('pose', { k, x, z }); return true;
    }
    // Retire l'objet, ou la tuile si elle est nue. mode 'vendre' rend 50 %, 'ranger' remet dans l'inventaire.
    peutRetirer(x, z) { const c = this.case(x, z); return !!c && c.t !== 'castle'; }
    retirer(x, z, mode) {
      const c = this.case(x, z); if (!this.peutRetirer(x, z)) return false;
      const k = c.o || c.t; const n = c.n;
      if (c.o) { if (k === 'tower') this.soldats = this.soldats.filter((s) => s.c !== c || (this._lacher(s), false)); c.o = null; c.n = 0; }
      else { this.cases.delete(key(x, z)); this.sol = this.sol.filter((s) => !(Math.round(s.x) === x && Math.round(s.z) === z)); }
      if (mode === 'ranger') this.inv[k] = (this.inv[k] || 0) + 1;
      else if (mode === 'vendre') { const v = this.valeur(k, n); this.coins += v; this.achats[k] = Math.max(0, (this.achats[k] || 0) - 1); this.emit('vente', { x, z, v }); }
      this.recalculer(); this.emit('retire', { k, x, z }); return { k, n };
    }
    deplacer(x, z, x2, z2) {
      const c = this.case(x, z); if (!c || !c.o) return false; const { o, n, r } = c;
      if (!this.peutPoser(o, x2, z2)) return false;
      this.retirer(x, z, 'rien'); this.poser(o, x2, z2, true); const d = this.case(x2, z2); d.n = n; d.r = r; if (o === 'tower') this._recruter(d); this.recalculer(); return true;
    }

    // ---------- Économie ----------
    prix(k) { return Math.round(I[k].prix * Math.pow(I[k].x, this.achats[k] || 0)); }
    valeur(k, n = 1) { let v = I[k].prix * Math.pow(I[k].x, Math.max(0, (this.achats[k] || 0) - 1)); if (k === 'tower') for (let i = 1; i < n; i++) v += BYK.TOURS[i].cout.coins; return Math.floor(v / 2); }
    debloque(k) { return this.nbTuiles >= (I[k].need || 0); }
    acheter(k) {
      const p = this.prix(k); if (!this.debloque(k) || this.coins < p) return false;
      this.coins -= p; this.achats[k] = (this.achats[k] || 0) + 1; this.inv[k] = (this.inv[k] || 0) + 1; this.emit('achat', { k }); return true;
    }
    gagner(v, compte = true) { this.coins += v; this.stats.gagne += v; if (compte) this._gain += v; }
    prixVente(k) { return C.prix[k] * BYK.CHATEAU[this.chateau - 1].prix; }
    vendre(k) { const n = this.res[k]; if (n <= 0) return 0; const v = Math.floor(n * this.prixVente(k)); this.res[k] = 0; this.coins += v; this.stats.gagne += v; this.stats.ventes++; this.emit('marche', { k, v }); return v; }
    crediter(k, n, x, z) {
      this.stats.ramasses++;
      if (k === 'coin') { this.gagner(n); this.emit('gain', { k, n, x, z }); return; }
      const p = Math.max(0, Math.min(n, this.stockMax - this.res[k])); this.res[k] += p; this._gain += n * this.prixVente(k);
      if (p > 0) this.emit('gain', { k, n: p, x, z });
      if (n > p) { const v = Math.max(1, Math.floor((n - p) * this.prixVente(k))); this.coins += v; this.stats.gagne += v; this.emit('gain', { k: 'coin', n: v, x, z, plein: k }); }
    }
    coutOk(c) { return c && (c.coins || 0) <= this.coins && (c.wood || 0) <= this.res.wood && (c.iron || 0) <= this.res.iron; }
    _payer(c) { this.coins -= c.coins || 0; this.res.wood -= c.wood || 0; this.res.iron -= c.iron || 0; }
    ameliorerTour(x, z) {
      const c = this.case(x, z); if (!c || c.o !== 'tower' || c.n >= 3) return false; const cout = BYK.TOURS[c.n].cout; if (!this.coutOk(cout)) return false;
      this._payer(cout); c.n++; this._recruter(c); this.recalculer(); this.emit('niveau', { x, z, n: c.n }); return true;
    }
    ameliorerChateau() { if (this.chateau >= 3) return false; const cout = BYK.CHATEAU[this.chateau].cout; if (!this.coutOk(cout)) return false; this._payer(cout); this.chateau++; this.recalculer(); this.emit('niveau', { x: 0, z: 0, n: this.chateau }); return true; }
    coutAmel(k) { const a = BYK.AMELIOS[k], f = Math.pow(1.45, this.amel[k]); return this.amel[k] >= a.max ? null : { coins: Math.round(60 * Math.pow(1.7, this.amel[k])), wood: Math.min(420, Math.round(a.cout.wood * f)), iron: Math.min(420, Math.round(a.cout.iron * f)) }; }
    ameliorer(k) { const c = this.coutAmel(k); if (!this.coutOk(c)) return false; this._payer(c); this.amel[k]++; this.emit('amel', { k }); return true; }
    queteCourante() { const q = BYK.QUETES[this.quete]; return q ? { txt: q.txt, but: q.but, val: Math.min(q.but, q.val(this)), or: q.or } : null; }
    reclamerQuete() { const q = this.queteCourante(); if (!q || q.val < q.but) return false; this.gagner(q.or, false); this.quete++; this.emit('quete', { or: q.or }); return true; }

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
      for (let i = deja.length; i < max; i++) this.soldats.push({ id: this.id++, c, i, x: c.x, z: c.z, a: 0, etat: 'dedans', att: 0.4 + i * 0.7, pv: this._pvSoldat(c), sac: [], but: null, route: null, voie: rnd(-0.2, 0.2), cd: 0, an: 'idle' });
    }
    _pvSoldat(c) { return BYK.TOURS[c.n - 1].pv * (1 + 0.1 * this.amel.epee); }
    _lacher(s) { if (s.but && s.but.res === s.id) s.but.res = 0; s.but = null; s.route = null; }
    // Route case par case ; les points contournent l'objet posé au centre
    route(a, b, voie) {
      const ax = Math.round(a.x), az = Math.round(a.z), bx = Math.round(b.x), bz = Math.round(b.z);
      if (ax === bx && az === bz) return [{ x: b.x, z: b.z }];
      const prev = new Map([[key(ax, az), null]]), q = [[ax, az]]; let ok = false;
      while (q.length) {
        const [x, z] = q.shift(); if (x === bx && z === bz) { ok = true; break; }
        for (const [dx, dz] of D4) { const k = key(x + dx, z + dz); if (!prev.has(k) && this.cases.has(k)) { prev.set(k, [x, z]); q.push([x + dx, z + dz]); } }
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
      const T = BYK.TOURS[s.c.n - 1], vit = T.vitesse * (1 + 0.08 * this.amel.bottes) * P.vit, cap = 2 + s.c.n + this.amel.sac;
      s.cd -= dt * P.vit; s.an = 'idle';
      if (s.etat === 'dedans') {
        const repos = s.i >= Math.ceil(T.soldats * P.soldats); s.att -= dt; if (s.att > 0 || repos) return;
        const v = D4.map(([dx, dz]) => this.case(s.c.x + dx, s.c.z + dz)).find((c) => c); const a = rnd(0, 6.28);
        s.pv = this._pvSoldat(s.c); s.etat = 'libre'; s.x = s.c.x + Math.sin(a) * 0.36; s.z = s.c.z + Math.cos(a) * 0.36; s.t0 = this.temps; void v; this.emit('sortie', { x: s.x, z: s.z }); return;
      }
      if (s.etat === 'libre') {
        s.pense = (s.pense || 0) - dt;
        if (s.pense <= 0) {
          s.pense = 0.3; let best = null, bd = 1e9;
          if (s.sac.length < cap) {
            for (const e of this.ennemis) { if (e.mort) continue; const d0 = dist(e, s.c); if (d0 > T.rayon) continue; const d = dist(e, s) + (e.assaillants || 0) * 1.2 - 0.6; if (d < bd) { bd = d; best = e; s.vise = 'ennemi'; } }
            for (const o of this.sol) { if (o.res) continue; const d = dist(o, s) + (dist(o, s.c) > T.rayon ? 3 : 0); // hors du rayon : ramassé aussi, mais en dernier
              if (d < bd) { bd = d; best = o; s.vise = 'objet'; } }
          }
          if (best) { const r = this.route(s, best, s.voie); if (r) { s.but = best; s.route = r; s.etat = s.vise; if (s.vise === 'objet') best.res = s.id; else best.assaillants = (best.assaillants || 0) + 1; return; } }
          if (s.sac.length) { s.route = this.route(s, { x: s.c.x + s.voie, z: s.c.z + 0.3 }, s.voie); s.etat = 'retour'; return; }
          if (Math.random() < 0.12) { const a = rnd(0, 6.28); s.route = this.route(s, { x: s.c.x + Math.sin(a) * 0.4, z: s.c.z + Math.cos(a) * 0.4 }, s.voie); }
        }
        if (s.route && s.route.length) { this._marcher(s, vit * 0.5 * dt); s.an = 'walk'; }
        return;
      }
      if (s.etat === 'objet') {
        const o = s.but; if (!o || o.pris) { s.but = null; s.etat = 'libre'; s.pense = 0; return; }
        s.an = 'walk'; this._glaner(s, cap - 1, 0.3); if (this._marcher(s, vit * dt)) { s.etat = 'cueille'; s.att = 0.45; } return;
      }
      if (s.etat === 'cueille') {
        s.an = 'pick'; s.att -= dt * P.cueillette; const o = s.but; if (!o || o.pris) { s.but = null; s.etat = 'libre'; return; }
        if (s.att <= 0) { o.pris = true; s.sac.push({ k: o.k, n: o.n }); this._glaner(s, cap, 0.5); s.but = null; s.etat = 'libre'; s.pense = 0; this.emit('ramasse', { k: o.k, x: o.x, z: o.z }); }
        return;
      }
      if (s.etat === 'retour') {
        s.an = 'walk'; this._glaner(s, cap, 0.3); if (this._marcher(s, vit * dt)) { for (const b of s.sac) this.crediter(b.k, b.n, s.c.x, s.c.z); s.sac = []; s.etat = 'libre'; s.pense = 0; this.emit('depot', { x: s.c.x, z: s.c.z }); } return;
      }
      if (s.etat === 'ennemi') {
        const e = s.but; if (!e || e.mort || dist(e, s.c) > T.rayon + 0.8) { if (e) e.assaillants = Math.max(0, (e.assaillants || 1) - 1); s.but = null; s.route = null; s.etat = 'libre'; s.pense = 0; return; }
        const d = dist(e, s);
        if (d > 0.24) { s.suivi = (s.suivi || 0) - dt; if (d < 0.8) s.route = [{ x: e.x, z: e.z }]; else if (s.suivi <= 0 || !s.route || !s.route.length) { s.suivi = 0.5; s.route = this.route(s, e, s.voie); } this._marcher(s, vit * 1.15 * dt); s.an = 'walk'; }
        else { s.a = Math.atan2(e.x - s.x, e.z - s.z); s.an = 'attack'; if (!e.cible || e.cible.etat === 'ko') e.cible = s; if (s.cd <= 0) { s.cd = 0.75; s.frappe = this.temps; this._blesser(e, T.degats * (1 + 0.15 * this.amel.epee), 'soldat'); } }
        return;
      }
    }

    // ---------- Monstres ----------
    // Vague appelée par le joueur : plus de monstres d'un coup, butin majoré
    tailleVague() { return Math.min(26, 5 + Math.floor(this.appat / 9)); }
    appeler() { if (this.cdAppel > 0 || !this.portes.length) return false; this._file = this.tailleVague(); this._tFile = 0; this.cdAppel = C.delaiAppel; this.stats.vagues++; this.emit('appel', { n: this._file }); return true; }
    _monstre(P, vague) {
      if (!this.portes.length || this.ennemis.length >= C.maxEnnemis) return;
      const p = this.portes[Math.floor(Math.random() * this.portes.length)], A = this.appat;
      const dispo = Object.entries(BYK.ENNEMIS).filter(([, e]) => A >= e.t); const poids = { minion: 10, rogue: 5, warrior: 3, mage: 2 };
      let r = Math.random() * dispo.reduce((s, [k]) => s + poids[k], 0), k = 'minion'; for (const [n] of dispo) { r -= poids[n]; if (r <= 0) { k = n; break; } }
      const b = BYK.ENNEMIS[k], pv = b.pv * (1 + A / 55);
      this.ennemis.push({ id: this.id++, k, x: p.x, z: p.z, c: p, vers: p.suiv, pv, pvMax: pv, vit: b.vit * rnd(0.9, 1.12), or: b.or * (vague ? C.butinAppel : 1), coup: b.coup * (1 + A / 90), a: Math.atan2(p.suiv.x - p.x, p.suiv.z - p.z), voie: rnd(-0.17, 0.17), ne: this.temps, cd: 0, an: 'walk', lent: 0 });
      this.emit('porte', { x: p.x, z: p.z });
    }
    _blesser(e, d, par) {
      if (e.mort) return; e.pv -= d; e.touche = this.temps; this.emit('touche', { x: e.x, z: e.z, d, par });
      if (e.pv <= 0) {
        e.mort = this.temps; this.stats.tues++; const gain = Math.max(1, Math.round(e.or * (1 + this.appat / 110) * (1 + 0.1 * this.amel.butin) * BYK.PERIODES[this.periode].gain));
        this.emit('mort', { x: e.x, z: e.z, k: e.k }); const n = e.or > 8 ? 3 : e.or > 3 ? 2 : 1;
        for (let i = 0; i < n; i++) { const g = i ? Math.floor(gain / n) : gain - Math.floor(gain / n) * (n - 1); if (g > 0) this._deposer('coin', g, e.x + rnd(-0.16, 0.16), e.z + rnd(-0.16, 0.16)); }
      }
    }
    _zone(x, z, r, d, par) { for (const e of this.ennemis) if (!e.mort && Math.hypot(e.x - x, e.z - z) <= r) this._blesser(e, d, par); }
    _ennemi(e, dt, P) {
      e.cd -= dt; e.lent = Math.max(0, e.lent - dt); const s = e.cible;
      if (s && s.etat === 'ennemi' && s.but === e && dist(s, e) < 0.4) {
        e.an = 'attack'; e.a = Math.atan2(s.x - e.x, s.z - e.z);
        if (e.cd <= 0) { e.cd = 1.1; e.frappe = this.temps; s.pv -= e.coup; if (s.pv <= 0) this._ko(s); } return;
      }
      e.cible = null; e.an = 'walk'; const n = e.vers;
      if (!n || this.case(n.x, n.z) !== n || n.d < 0) { // le chemin a changé : rejoindre la case reliée la plus proche du château, sinon partir
        const x = Math.round(e.x), z = Math.round(e.z), ici = this.case(x, z), v = ici && ici.suiv ? ici.suiv : D4.map(([a, b]) => this.case(x + a, z + b)).filter((c) => c && c.d >= 0).sort((a, b) => a.d - b.d)[0]; if (v) { e.vers = v; if (ici) e.c = ici; } else { e.mort = this.temps; e.fui = true; } return; }
      let px = n.x, pz = n.z; const dx0 = n.x - e.c.x, dz0 = n.z - e.c.z; px += -dz0 * e.voie; pz += dx0 * e.voie; if (n.t === 'castle') { px -= dx0 * 0.45; pz -= dz0 * 0.45; }
      const dx = px - e.x, dz = pz - e.z, d = Math.hypot(dx, dz), pas = e.vit * P.vit * (e.lent > 0 ? 0.45 : 1) * dt;
      if (d <= pas) {
        e.x = px; e.z = pz;
        if (n.t === 'castle') { this._voler(e); return; }
        e.c = n; e.vers = n.suiv;
      } else { e.x += (dx / d) * pas; e.z += (dz / d) * pas; e.a = Math.atan2(dx, dz); }
    }
    _ko(s) { this.emit('ko', { x: s.x, z: s.z }); for (const b of s.sac) this._deposer(b.k, b.n, s.x + rnd(-0.1, 0.1), s.z + rnd(-0.1, 0.1)); s.sac = []; if (s.but && s.but.assaillants) s.but.assaillants--; this._lacher(s); s.etat = 'dedans'; s.att = 7; }
    _voler(e) {
      e.mort = this.temps; e.fui = true; const veut = Math.ceil(3 + this.appat / 12); const k = Object.keys(this.res).reduce((a, b) => (this.res[b] > this.res[a] ? b : a));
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
      if (c.t !== 'grass' || c.o === 'tower') return; c.prod -= dt * P.res * P.vit; if (c.prod > 0) return;
      const it = c.o && I[c.o].prod; const taux = it ? it[1] : c.o ? 0.012 : 0.03; c.prod = rnd(0.7, 1.3) / taux;
      let n = 0; for (const s of this.sol) if (Math.round(s.x) === c.x && Math.round(s.z) === c.z && s.k !== 'coin') n++; if (n >= 2) return;
      const r = Math.random(), k = it ? it[0] : r < 0.5 ? 'food' : r < 0.78 ? 'wood' : 'iron', a = rnd(0, 6.28), d = c.o ? 0.4 : rnd(0.1, 0.36);
      const x = Math.max(-0.42, Math.min(0.42, Math.sin(a) * d * 1.1)), z = Math.max(-0.42, Math.min(0.42, Math.cos(a) * d * 1.1));
      this._deposer(k, Math.round((it ? it[2] : 1) * P.gain), c.x + x, c.z + z); this.emit('pousse', { k, x: c.x + x, z: c.z + z });
    }
    _arme(c, dt, P) {
      c.cd -= dt * P.vit; const f = 1 + 0.15 * this.amel.epee + this.appat / 200;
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
      this._tSpawn -= dt * (0.12 + 0.019 * Math.pow(this.appat, 0.87)) * P.monstres * P.vit; if (this._tSpawn <= 0) { this._tSpawn = rnd(0.6, 1.4); this._monstre(P); }
      this.cdAppel = Math.max(0, this.cdAppel - dt); if (this._file > 0 && (this._tFile -= dt) <= 0) { this._tFile = 0.22; this._file--; this._monstre(P, true); }
      for (const c of this.cases.values()) { if (c.t === 'grass') this._produire(c, dt, P); if (c.o && I[c.o].cat === 'armes') this._arme(c, dt, P); }
      for (const e of this.ennemis) if (!e.mort) this._ennemi(e, dt, P);
      for (const s of this.soldats) this._soldat(s, dt, P);
      for (const t of this.tirs) { t.t += dt; if (t.t >= t.duree) { t.fini = true; if (t.zone) { this.emit('explosion', { x: t.x, z: t.z, r: t.zone }); this._zone(t.x, t.z, t.zone, t.d, t.k); } else if (t.cible && !t.cible.mort) this._blesser(t.cible, t.d, t.k); } else if (!t.zone && t.cible) { t.x = t.cible.x; t.z = t.cible.z; } }
      if (this.tirs.length) this.tirs = this.tirs.filter((t) => !t.fini);
      this.ennemis = this.ennemis.filter((e) => !e.mort || this.temps - e.mort < 0.9); this.sol = this.sol.filter((o) => !o.pris);
      this._tGain += dt; if (this._tGain >= 10) { const r = this._gain / this._tGain; this.revenu = this.revenu ? this.revenu * 0.9 + r * 0.1 : r; this._gain = 0; this._tGain = 0; }
    }
  }
  BYK.Sim = Sim;
})();

}
};
gdjs.RoyaumeCode.userFunc0x9c7ab8 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Généré par tools/injecter.mjs à partir de src/ : ne pas modifier ici.
if (!globalThis.BYK.lot1) { globalThis.BYK.lot1 = true;
// ==== src/03-rendu.js ====
// Rendu 3D : tout est instancié (un appel de dessin par modèle). 1 unité = 1 tuile, Y vers le haut.
(() => {
  const D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]], PI = Math.PI;
  const TAILLE = 0.088; // échelle des personnages : environ un cinquième de tuile
  const OBJ = 0.105; // taille des ressources au sol
  // Morceaux posés pour chaque objet : [modèle, dx, dz, échelle, rotation]
  const PIECES = {
    tree: [['tree', -0.2, -0.16, 0.62, 0], ['tree', 0.2, -0.08, 0.5, 1], ['tree', -0.02, 0.2, 0.56, 2]],
    bigtree: [['bigtree', -0.14, -0.14, 0.8, 0], ['bigtree', 0.22, 0.02, 0.62, 2], ['tree', -0.1, 0.24, 0.55, 1]],
    wheat: [['wheat', 0, 0, 0.78, 0]],
    pumpkin: [['pumpkin', -0.2, -0.12, 0.27, 0], ['pumpkin', 0.18, -0.18, 0.22, 2], ['pumpkin', 0.06, 0.18, 0.31, 4]],
    rocks: [['pebble', -0.12, -0.1, 0.95, 0], ['pebble', 0.2, 0.04, 0.7, 2], ['pebble', -0.1, 0.24, 0.5, 4]], crystal: [['crystal', 0, 0, 0.55, 0]],
    spikes: [['spikes', 0, 0, 0.42, 0]], mine: [['bomb', 0, 0, 0.2, 0]],
  };
  const TOURS = [['tower1', 0.55], ['tower2', 0.62], ['tower3', 0.66]], CHATEAU = [['castle1', 0.78], ['castle2', 0.84], ['castle3', 0.92]];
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
      this.cible = { x: 0.45, z: 0.45 }; this.d = 15; this.dVoulu = 15; this.yaw = PI / 4; this.pitch = 0.88; this.t = 0; this.secousse = 0;
      this.geo = modeles; this.lots = new Map(); this.naissances = new Map(); this.version = -1; this.parts = [];
      this.u = { herbe: { value: col('#7fcf6a') }, herbeF: { value: 0.5 }, arbre: { value: col('#4fae62') }, arbreF: { value: 0.3 } };
      this.mat = this._matiere(null); this.matHerbe = this._matiere('herbe'); this.matArbre = this._matiere('arbre');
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
      const sol = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.ShadowMaterial({ opacity: 0.13, color: '#3a4a50' })); sol.rotation.x = -PI / 2; sol.position.y = -0.205; sol.receiveShadow = true; this.root.add(sol);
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
      if (couleur) l.mesh.setColorAt(l.n, couleur); return l.n++;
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
      const v = D4.map(([dx, dz]) => { const q = sim.case(c.x + dx, c.z + dz); return q && (q.t === 'path' || q.t === 'castle'); }), n = v.filter(Boolean).length;
      const T = { 1: ['tile-end', [2]], 3: ['tile-split', [0, 1, 2]], 4: ['tile-crossing', [0, 1, 2, 3]] }; let [nom, base] = n === 0 ? ['tile-dirt', []] : n === 2 ? ((v[0] && v[1]) || (v[2] && v[3]) ? ['tile-straight', [2, 3]] : ['tile-corner', [0, 2]]) : T[n];
      for (let r = 0; r < 4; r++) { const a = (r * PI) / 2, ok = base.every((i) => { const [dx, dz] = D4[i], x = Math.round(dx * Math.cos(a) + dz * Math.sin(a)), z = Math.round(-dx * Math.sin(a) + dz * Math.cos(a)); return v[D4.findIndex(([p, q]) => p === x && q === z)]; }); if (ok) return [nom, a]; }
      return [nom, 0];
    }
    _royaume(sim) {
      if (!this.statiques) this.statiques = new Set(); this.vider(this.statiques); this.clair = this.clair || col('#ffffff'); this.sombre = this.sombre || col('#e9efe4'); this.armes = []; let anime = false;
      const mets = (nom, mat, ...a) => { const l = this.lot(nom, mat); this.statiques.add(l); this.ajouter(l, ...a); };
      const cache = this.enMain;
      for (const c of sim.cases.values()) {
        const nk = BYK.key(c.x, c.z), nt = this.naissances.get(nk); let e = 1, chute = 0;
        if (nt !== undefined) { const k = (this.t - nt) / 0.45; if (k >= 1) this.naissances.delete(nk); else { anime = true; e = 1 + Math.sin(k * PI * 1.5) * (1 - k) * 0.45 - (1 - k) * (1 - k); chute = (1 - k) * (1 - k) * 0.5; } }
        const tuileNeuve = !c.o && nt !== undefined, et = tuileNeuve ? Math.max(0.05, e) : 1, yt = -0.2 - (tuileNeuve ? chute * 0.4 : 0);
        if (c.t === 'path') { const [n, a] = this._chemin(sim, c); mets(n, this.matHerbe, c.x, yt, c.z, a, et, 1, et); }
        else mets('tile', this.matHerbe, c.x, yt, c.z, 0, et, 1, et, (c.x + c.z) & 1 ? this.clair : this.sombre);
        if (c.t === 'grass' && !c.o && c.h % 3 === 0) { const a = c.h; mets(c.h % 2 ? 'rocks' : 'pebble', c.h % 2 ? this.matArbre : null, c.x + Math.sin(a) * 0.25, 0, c.z + Math.cos(a) * 0.25, a, (c.h % 2 ? 0.26 : 0.4) * et); }
        if (c.t === 'castle') { const [m, s] = CHATEAU[sim.chateau - 1]; const k = Math.max(0.1, e); mets(m, null, c.x, 0, c.z, 0, s * (2 - k), s * k, s * (2 - k)); }
        if (!c.o || cache === c) continue; const ob = Math.max(0.05, e), y = chute * 0.8;
        if (c.o === 'tower') { const [m, s] = TOURS[c.n - 1]; mets(m, null, c.x, y, c.z, 0, s * (2 - ob), s * ob, s * (2 - ob)); }
        else if (ARME[c.o]) this.armes.push(c);
        else for (const [m, dx, dz, s, r] of PIECES[c.o]) { if (c.o === 'mine') { this.armes.push(c); break; } mets(m, /tree/.test(m) ? this.matArbre : null, c.x + dx, y, c.z + dz, r + (c.h % 4) * (c.o === 'spikes' ? 0 : 1.57), s * (2 - ob) * (0.92 + (c.h % 7) * 0.025), s * ob, s * (2 - ob)); }
      }
      for (const p of sim.portes) { const d = p.suiv; mets('gate', null, p.x - (d.x - p.x) * 0.05, 0.005, p.z - (d.z - p.z) * 0.05, 0, 0.62); }
      this.finir(this.statiques); this.lHalo.n = 0; for (const c of sim.cases.values()) if (c.o === 'tower' || c.t === 'castle') this.ajouter(this.lHalo, c.x, 0.012, c.z, 0, c.t === 'castle' ? 1.5 : 1.05); this.finir([this.lHalo]);
      // La carte d'ombres suit la taille du royaume et n'est recalculée qu'ici
      let r = 2; for (const c of sim.cases.values()) r = Math.max(r, Math.hypot(c.x, c.z) + 1.2); const sc = this.soleil.shadow.camera; if (Math.abs(sc.right - r) > 0.01) { sc.left = sc.bottom = -r; sc.right = sc.top = r; sc.near = 0.5; sc.far = 32; sc.updateProjectionMatrix(); }
      this.ombresSales = 2; return anime;
    }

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
        if (s.etat === 'dedans') continue; const ne = Math.min(1, (T - s.t0) * 4), e = TAILLE * (0.3 + 0.7 * ne) * (1 + (s.c.n - 1) * 0.07);
        const ph = s.an === 'attack' ? (T - (s.frappe ?? -9)) / 0.6 : s.an === 'pick' ? 1 - Math.min(1, s.att / 0.45) : (T + s.id * 0.37) * (s.an === 'walk' ? 1.25 : 0.6);
        this.perso('knight', s.x, 0, s.z, s.a, e, s.an, ph); this.ajouter(this.lOmbre, s.x, 0.014, s.z, 0, 0.06);
        s.sac.forEach((b, i) => this._objet(lot, b.k, s.x - Math.sin(s.a) * 0.045, 0.2 + i * 0.05 + Math.abs(Math.sin(T * 9 + s.id)) * 0.012, s.z - Math.cos(s.a) * 0.045, s.a + 1.57, 0.6));
      }
      for (const m of sim.ennemis) {
        const age = T - m.ne, e = TAILLE * (m.k === 'warrior' ? 1.22 : m.k === 'mage' ? 1.1 : 1) * Math.min(1, 0.2 + age * 2.5), touche = Math.max(0, 1 - (T - (m.touche ?? -9)) * 7) * 0.85; let y = 0, an = m.an, ph = (T + m.id * 0.31) * m.vit * 3.1;
        if (m.mort) { const k = (T - m.mort) / 0.9; if (m.fui) { this.perso(m.k, m.x, 0, m.z, m.a, e * Math.max(0.01, 1 - k * 3), 'walk', ph); continue; } an = 'death'; ph = k * 1.6; y = -Math.max(0, k - 0.65) * 0.3; }
        else if (an === 'attack') ph = (T - (m.frappe ?? -9)) / 0.8;
        this.perso(m.k, m.x, y, m.z, m.a, e, an, ph, touche); if (!m.mort) this.ajouter(this.lOmbre, m.x, 0.014, m.z, 0, 0.06);
      }
      for (const o of sim.sol) { const a = T - o.ne, k = Math.min(1, a * 3.5), saut = Math.sin(Math.min(1, a * 2.2) * PI) * 0.16; this._objet(lot, o.k, o.x, saut + (o.k === 'coin' ? 0.02 + Math.abs(Math.sin(T * 2.4 + o.id)) * 0.025 : 0), o.z, o.k === 'coin' ? T * 2.6 + o.id : o.id, k); this.ajouter(this.lOmbre, o.x, 0.013, o.z, 0, 0.045 * k); }
      for (const t of sim.tirs) { const k = t.t / t.duree, x = t.x0 + (t.x - t.x0) * k, z = t.z0 + (t.z - t.z0) * k, a = Math.atan2(t.x - t.x0, t.z - t.z0); if (t.k === 'ballista') this.ajouter(lot('arrow', this.mat), x, 0.24 - k * 0.12, z, a, 0.5); else this.ajouter(lot(t.k === 'cannon' ? 'ball' : 'boulder', this.mat), x, 0.2 + Math.sin(k * PI) * (t.k === 'cannon' ? 0.22 : 0.8) - k * 0.12, z, T * 5, t.k === 'cannon' ? 0.45 : 0.5); }
      // Particules
      const P = this.parts; for (let i = P.length - 1; i >= 0; i--) { const p = P[i]; p.age += dt; if (p.age >= p.vie) { P[i] = P[P.length - 1]; P.pop(); continue; } p.vy -= p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y < 0.01) { p.y = 0.01; p.vy *= -0.35; p.vx *= 0.6; p.vz *= 0.6; } const s = p.t * (1 - (p.age / p.vie) ** 2); this.ajouter(this.lCube, p.x, p.y, p.z, p.r + p.age * 4, s, s, s, p.c); }
      const L = this.d * 0.36; if (this.forcePluie > 0.05) for (const g of this.gouttes) { g.y -= dt * 1.7 * g.v; if (g.y < 0) { g.y += 1; g.x = Math.random(); g.z = Math.random(); } if (g.x > this.forcePluie) continue; this.ajouter(this.lPluie, this.cible.x + (g.x - 0.5) * 2 * L, g.y * 5, this.cible.z + (g.z - 0.5) * 2 * L, 0.7, 0.008, 0.26, 0.008); }
      if (this.forcePetales > 0.05) { const roses = (this.roses = this.roses || [col('#ffb7d2'), col('#ff94bd'), col('#ffe0ec')]); this.gouttes.forEach((g, i) => { if (i > 80) return; g.y -= dt * 0.12 * g.v; if (g.y < 0) { g.y += 1; g.x = Math.random(); g.z = Math.random(); } if (g.x > this.forcePetales) return; this.ajouter(this.lCube, this.cible.x + (g.x - 0.5) * 2 * L + Math.sin(this.t * 0.9 + i) * 0.25, g.y * 4, this.cible.z + (g.z - 0.5) * 2 * L, this.t * 2 + i, 0.04, 0.008, 0.03, roses[i % 3]); }); }
      // Cases proposées
      const cs = ui && ui.cases; if (cs) { const p = 0.5 + Math.sin(this.t * 5) * 0.5; this.lCase.mat.opacity = 0.32 + p * 0.25; for (const [x, z] of cs) { /* petit carré : tuile à remplacer */ const change = ui.vide && sim.case(x, z); this.ajouter(this.lCase, x, ui.vide && !change ? -0.12 : 0.02, z, 0, change ? 0.4 + p * 0.06 : 0.92 + p * 0.06); } }
      const sel = ui && ui.sel; if (sel) this.ajouter(lot('select', this.mat), sel.x, 0.02 + Math.sin(this.t * 4) * 0.015, sel.z, 0, 1); this.anneau.visible = !!(ui && ui.rayon); if (this.anneau.visible) { this.anneau.position.set(ui.rayon.x, 0.03, ui.rayon.z); this.anneau.scale.setScalar(ui.rayon.r); }
      this.finir(dyn); for (const k in this.persos) { const l = this.persos[k]; l.anim.needsUpdate = true; this.finir([l]); }
      if (this.ombresSales > 0) { this.three.shadowMap.needsUpdate = true; this.ombresSales--; }
      this._camera(dt, sim);
    }
    _objet(lot, k, x, y, z, a, f) { const nom = { food: 'apple', wood: 'log', iron: 'iron', coin: 'coin' }[k], s = OBJ * f * (k === 'wood' ? 1.35 : k === 'coin' ? 0.95 : 1); this.ajouter(lot(nom, this.mat), x, y, z, a, s, s, s, k === 'iron' ? (this.acier = this.acier || new THREE.Color(2.2, 2.3, 2.6)) : undefined); }

    // ---------- Caméra ----------
    _camera(dt, sim) {
      if (this.version !== this._vCadre) { this._vCadre = this.version; let u0 = 0, u1 = 0, v0 = 0, v1 = 0; for (const c of sim.cases.values()) { const u = c.x - c.z, v = c.x + c.z; u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); } // largeur et hauteur à l'écran (vue en losange)
        const J = globalThis.__byk, cu = (u0 + u1) / 2, cv = (v0 + v1) / 2; this.vue = { x: (cv + cu) / 2 + 0.3, z: (cv - cu) / 2 + 0.3, d: Math.max(13, Math.min(29, Math.max((u1 - u0 + 2) * 1.25 * (J.H / J.W), (v1 - v0 + 2) * 1.8))) }; }
      if (!this.libre && this.vue) { const k = Math.min(1, dt * 2.5); this.cible.x += (this.vue.x - this.cible.x) * k; this.cible.z += (this.vue.z - this.cible.z) * k; this.dVoulu += (this.vue.d - this.dVoulu) * k; } // cadrage automatique tant que le joueur n'a pas bougé la caméra
      this.dVoulu = Math.max(6, Math.min(42, this.dVoulu)); this.d += (this.dVoulu - this.d) * Math.min(1, dt * 10); let lim = 2; for (const c of sim.cases.values()) lim = Math.max(lim, Math.abs(c.x) + 0.5, Math.abs(c.z) + 0.5);
      this.cible.x = Math.max(-lim, Math.min(lim, this.cible.x)); this.cible.z = Math.max(-lim, Math.min(lim, this.cible.z)); this.secousse = Math.max(0, this.secousse - dt * 2.5); const q = this.secousse * this.secousse * 0.09;
      const L = this.layer, h = this.d * Math.sin(this.pitch), r = this.d * Math.cos(this.pitch), x = this.cible.x + Math.sin(this.yaw) * r + (Math.random() - 0.5) * q, z = this.cible.z + Math.cos(this.yaw) * r + (Math.random() - 0.5) * q;
      L.setCamera3DFieldOfView(34); L.setCamera3DNearPlaneDistance(50); L.setCamera3DFarPlaneDistance(6000); L.setCameraX(x * 100); L.setCameraY(z * 100); L.setCameraZ(h * 100, 34); L.setCameraRotation(-(this.yaw * 180) / PI); L.setCameraRotationX(90 - (this.pitch * 180) / PI);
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
        const g = new THREE.Group(); for (const [m, dx, dz, s, r] of pieces) { const geo = this.geo.get(m); if (!geo) return; const q = new THREE.Mesh(geo, /^tile/.test(m) ? this.matHerbe : /tree/.test(m) ? this.matArbre : this.mat); q.position.set(dx, /^tile/.test(m) ? -0.2 : 0, dz); q.scale.setScalar(s); q.rotation.y = r; g.add(q); }
        const b = new THREE.Box3().setFromObject(g), c = b.getCenter(V()), s = b.getSize(V()); g.position.sub(c); const w = new THREE.Group(); w.add(g); w.scale.setScalar(1.02 / Math.max(s.y * 0.8 + (s.x + s.z) * 0.3, (s.x + s.z) * 0.72)); sc.add(w); cam.lookAt(0, 0, 0);
        rd.setRenderTarget(rt); rd.setClearColor('#000', 0); rd.clear(); rd.render(sc, cam); rd.readRenderTargetPixels(rt, 0, 0, taille, taille, px); sc.remove(w); void tuile;
        const cv = document.createElement('canvas'); cv.width = cv.height = taille; const cx = cv.getContext('2d'), im = cx.createImageData(taille, taille); const seuil = (i) => px[i + 3] > 127;
        for (let y = 0; y < taille; y++) for (let x = 0; x < taille; x++) { const i = ((taille - 1 - y) * taille + x) * 4, o = (y * taille + x) * 4; if (seuil(i)) { im.data[o] = px[i]; im.data[o + 1] = px[i + 1]; im.data[o + 2] = px[i + 2]; im.data[o + 3] = 255; } }
        const plein = (x, y) => x >= 0 && y >= 0 && x < taille && y < taille && seuil(((taille - 1 - y) * taille + x) * 4); // contour d'un pixel comme les icônes du pack
        for (let y = 0; y < taille; y++) for (let x = 0; x < taille; x++) if (!plein(x, y) && (plein(x + 1, y) || plein(x - 1, y) || plein(x, y + 1) || plein(x, y - 1))) { const o = (y * taille + x) * 4; im.data[o] = 48; im.data[o + 1] = 34; im.data[o + 2] = 40; im.data[o + 3] = 255; }
        cx.putImageData(im, 0, 0); out[nom] = cv;
      };
      voir('grass', [['tile', 0, 0, 1, 0]]); voir('path', [['tile-straight', 0, 0, 1, 0]]); TOURS.forEach(([m], i) => voir('tower' + (i ? i + 1 : ''), [[m, 0, 0, 1, 0]])); CHATEAU.forEach(([m], i) => voir('castle' + (i + 1), [[m, 0, 0, 1, 0]]));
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
    m.set('log', boite(1, 0.35, 0.35, '#9a6236')); m.set('iron', boite(0.8, 0.6, 0.8, '#b7c0cf')); m.set('coin', boite(0.8, 0.8, 0.2, '#ffcf3a')); m.set('apple', boite(0.8, 0.8, 0.8, '#e5484d'));
    m.set('char-knight', cyl(0.55, 2.2, '#3f7be0')); [['minion', '#efe7d2'], ['rogue', '#9c2f45'], ['warrior', '#6f6a63'], ['mage', '#7a4fc9']].forEach(([k, c]) => m.set('char-' + k, cone(0.7, 2.2, c, 6))); return m;
  };
  BYK.Rendu = Rendu;
})();

}
};
gdjs.RoyaumeCode.userFunc0x95a890 = function GDJSInlineCode(runtimeScene) {
"use strict";
// Généré par tools/injecter.mjs à partir de src/ : ne pas modifier ici.
if (!globalThis.BYK.lot2) { globalThis.BYK.lot2 = true;
// ==== src/04-interface.js ====
// Interface 2D pixel, dessinée sur le calque « UI ». Unités : points d'écran, comme en CSS.
(() => {
  const ENCRE = 0x3d2616, CREME = 0xfff3d6, IC = { food: 'I_C_Bread', iron: 'I_SilverBar', coin: 'I_GoldCoin', appat: 'I_C_RawMeat' };
  const PERI = { calme: 'S_Light02', pluie: 'S_Water01', nuit: 'S_Light03', cerisiers: 'I_C_Cherry', famine: 'I_Bone' };
  const AMEL = { epee: 'W_Sword001', bottes: 'A_Shoes02', sac: 'I_Chest02', butin: 'I_Ruby' };
  const fmt = (n) => { n = Math.floor(n); if (n < 10000) return String(n).replace(/\B(?=(\d{3})+$)/g, ' '); for (const [d, s] of [[1e9, 'G'], [1e6, 'M'], [1e3, 'k']]) if (n >= d) return (n / d).toFixed(n / d < 100 ? 1 : 0).replace('.', ',') + s; };
  BYK.fmt = fmt; BYK.ICONES = [...new Set([...Object.values(IC), ...Object.values(PERI), ...Object.values(AMEL), 'I_Chest01', 'I_Scroll', 'S_Bow10', 'E_Wood02', 'I_Clock'])];
  BYK.CADRES = ['brun', 'brun_creux', 'beige', 'beige_creux', 'blanc_creux', 'vert', 'vert_bas', 'jaune', 'jaune_bas', 'rouge', 'rouge_bas', 'gris', 'gris_bas', 'bleu', 'bleu_bas'];

  class UI {
    constructor(scene, jeu) {
      this.jeu = jeu; this.scene = scene; this.base = new PIXI.Container(); this.base.sortableChildren = false; scene.getLayer('UI').getRenderer().getRendererObject().addChild(this.base);
      this.im = scene.getGame().getImageManager(); this.police = scene.getGame().getFontManager().getFontFamily('Jersey15.ttf'); this.tex = {};
      const v = jeu.rendu.vignettes(40); for (const k in v) { this.tex['v_' + k] = PIXI.Texture.from(v[k], { scaleMode: PIXI.SCALE_MODES.NEAREST }); }
      for (const n of [...BYK.ICONES.map((i) => i + '.png'), ...BYK.CADRES.map((c) => 'ui_' + c + '.png')]) { const t = this.im.getPIXITexture(n); t.baseTexture.scaleMode = PIXI.SCALE_MODES.NEAREST; this.tex[n.replace('.png', '')] = t; }
      this.mode = null; this.feuille = null; this.onglet = 'tuiles'; this.defil = { inv: 0, liste: 0 }; this.flots = []; this.vols = []; this.t = 0; this.affiche = jeu.sim.coins; this.bandeaux = [];
      this.cHud = new PIXI.Container(); this.cBas = new PIXI.Container(); this.cGuide = new PIXI.Container(); this.cFlot = new PIXI.Container(); this.cFeuille = new PIXI.Container(); this.cBandeau = new PIXI.Container();
      this.base.addChild(this.cFlot, this.cHud, this.cBas, this.cGuide, this.cFeuille, this.cBandeau); this.sig = {};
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
    ic(k) { return k === 'wood' ? 'v_wood' : IC[k]; }
    zone(p, x, y, w, h, tap) { const c = new PIXI.Container(); c.position.set(x, y); c.zone = [0, 0, w, h]; c.tap = tap; p.addChild(c); return c; }
    bouton(p, coul, x, y, w, h, tap, o = {}) { const c = this.zone(p, x, y, w, h, tap); c.fond = this.cadre(c, coul, 0, 0, w, h); c.coul = coul; c.dedans = new PIXI.Container(); c.addChild(c.dedans); c.son = o.son; if (o.txt) this.txt(c.dedans, o.txt, w / 2, h / 2 - 2, o.t || 16, o.c || ENCRE, { ax: 0.5, max: w - 12 }); return c; }
    cout(p, c, x, y, o = {}) { // suite « icône nombre » centrée sur x
      const g = new PIXI.Container(); let cx = 0; const s = this.jeu.sim, t = o.t || 14; for (const k of ['coins', 'wood', 'iron']) if (c[k]) { this.icone(g, this.ic(k === 'coins' ? 'coin' : k), cx + 8, 0, 17); const a = k === 'coins' ? s.coins : s.res[k]; const tx = this.txt(g, fmt(c[k]), cx + 19, 0, t, a >= c[k] ? ENCRE : 0xb3261e); cx += 19 + tx.width + 7; }
      const w = cx - 7; const m = o.max && w > o.max ? o.max / w : 1; g.scale.set(m); g.position.set(x - (w * m) / 2, y); p.addChild(g); return g;
    }
    _vide(c) { c.removeChildren().forEach((e) => e.destroy({ children: true })); }

    // ---------- Toujours visible ----------
    _hud(sim) {
      const P = sim.periode, q = sim.queteCourante(), qf = q && q.val >= q.but, sig = [fmt(this.affiche), sim.res.food, sim.res.wood, sim.res.iron, sim.stockMax, Math.floor(sim.appat), P, sim.temps >= BYK.CFG.debutPeriodes && sim.periodesActives ? Math.ceil(sim.resteePeriode() / 1) : 0, q && q.txt + q.val].join('|');
      if (sig !== this.sig.hud) {
        this.sig.hud = sig; const c = this.cHud; this._vide(c); const X = this.X + 8, y = this.haut + 8, L = this.L - 16;
        const b = this.zone(c, X, y, 128, 38, () => this.ouvrir('boutique')); this.cadre(b, 'brun', 0, 0, 128, 38); this.icone(b, 'I_GoldCoin', 20, 18, 28); this.txt(b, fmt(this.affiche), 38, 18, 21, CREME, { max: 82 }); this.posOr = { x: X + 20, y: y + 18 };
        const ap = this.zone(c, X + 134, y, 76, 38, () => this.ouvrir('appat')); this.cadre(ap, 'brun', 0, 0, 76, 38); this.icone(ap, IC.appat, 19, 18, 26); this.txt(ap, fmt(sim.appat), 36, 18, 18, 0xffb39a, { max: 34 });
        const actif = sim.temps >= BYK.CFG.debutPeriodes && sim.periodesActives; if (actif || P !== 'calme') { const e = this.zone(c, X + 216, y, 78, 38, () => this.bandeau(BYK.PERIODES[P].nom, BYK.PERIODES[P].desc, PERI[P])); this.cadre(e, 'brun', 0, 0, 78, 38); this.icone(e, PERI[P], 18, 18, 24); const r = Math.ceil(sim.resteePeriode()); this.txt(e, Math.floor(r / 60) + ':' + String(r % 60).padStart(2, '0'), 34, 18, 15, CREME); }
        const re = this.bouton(c, 'brun', X + L - 40, y, 40, 38, () => this.ouvrir('reglages')); { const g = new PIXI.Graphics(); for (let i = 0; i < 3; i++) g.beginFill(CREME).drawRect(10, 10 + i * 7, 20, 3).endFill(); re.dedans.addChild(g); }
        ['food', 'wood', 'iron'].forEach((k, i) => { const w = 78, z = this.zone(c, X + i * (w + 4), y + 43, w, 28, () => this.ouvrir('marche')); this.cadre(z, 'beige', 0, 0, w, 28); const f = Math.min(1, sim.res[k] / sim.stockMax); const j = new PIXI.Graphics(); j.beginFill(f >= 1 ? 0xe0603f : 0xe2a93b, 0.75).drawRect(5, 20, (w - 10) * f, 3).endFill(); z.addChild(j); this.icone(z, this.ic(k), 15, 13, 21); this.txt(z, fmt(sim.res[k]), 29, 12, 14, ENCRE, { max: 44 }); });
        if (q) { const w = Math.min(L, 300), z = this.zone(c, X, y + 76, w, 32, qf ? () => this.jeu.reclamer() : () => {}); this.cadre(z, qf ? 'jaune' : 'blanc_creux', 0, 0, w, 32); this.icone(z, 'I_Scroll', 17, 15, 22); this.txt(z, q.txt, 33, 15, 13, ENCRE, { max: w - 118 }); if (!qf) this.txt(z, fmt(q.val) + '/' + fmt(q.but), w - 62, 15, 13, 0x7a5a3a, { ax: 1 }); this.icone(z, 'I_GoldCoin', w - 48, 15, 17); this.txt(z, fmt(q.or), w - 37, 15, 13, ENCRE, { max: 32 }); this.posQuete = { x: X, y: y + 76, w, h: 32 }; this.zQuete = z; }
      }
      if (this.zQuete && !this.zQuete.destroyed && qf) this.zQuete.y = this.haut + 84 + Math.sin(this.t * 5) * 2;
    }
    _barre(sim) {
      const tuile = (k) => BYK.ITEMS[k].sur === 'vide', inv = Object.keys(BYK.ITEMS).filter((k) => tuile(k) || sim.inv[k] > 0), m = this.mode, /* herbe et chemin toujours là : sans stock, on les paie en posant */ appel = sim.quete >= 4 && sim.portes.length > 0, cd = Math.ceil(sim.cdAppel), sig = inv.map((k) => k + (sim.inv[k] > 0 ? sim.inv[k] : '$' + sim.prix(k) + (sim.coins >= sim.prix(k)))).join() + (m ? m.type + m.k + sim.prix(m.k) : '') + (appel ? 'A' + cd + '/' + sim.tailleVague() : '') + (this.feuille ? 'F' : ''); if (sig === this.sig.bas) return; this.sig.bas = sig;
      const c = this.cBas; this._vide(c); c.visible = !this.feuille; const L = this.L - 16, X = this.X + 8, yb = this.H - this.bas - 62; this.posInv = {}; const w3 = (L - 12) / 3;
      const nav = (i, coul, ic, t, f) => { const b = this.bouton(c, coul, X + i * (w3 + 6), yb, w3, 54, f); this.icone(b.dedans, ic, w3 / 2, 19, 30); this.txt(b.dedans, t, w3 / 2, 41, 13, ENCRE, { ax: 0.5 }); return b; };
      nav(0, 'beige', 'I_GoldCoin', 'Marché', () => this.ouvrir('marche')); nav(1, 'jaune', 'I_Chest01', 'Boutique', () => this.ouvrir('boutique')); nav(2, 'beige', 'S_Bow10', 'Royaume', () => this.ouvrir('royaume')); { const y = yb - (inv.length ? 164 : 92) - (m ? 38 : 0); [['+', 0.8], ['-', 1.25]].forEach(([t, k], i) => { const b = this.bouton(c, 'beige', X + L - 40, y + i * 44, 40, 40, () => { this.jeu.rendu.libre = true; this.jeu.rendu.dVoulu *= k; this.jeu.son('clic'); }); const g = new PIXI.Graphics(); g.beginFill(ENCRE).drawRect(12, 17, 16, 4); if (!i) g.drawRect(18, 11, 4, 16); g.endFill(); b.dedans.addChild(g); }); }
      this.posAppel = null; if (appel) { const y = yb - (inv.length ? 128 : 56) - (m ? 38 : 0), w = 136, b = this.bouton(c, cd ? 'gris' : 'rouge', X, y, w, 48, () => (sim.appeler() ? 0 : this.jeu.son('non'))); this.posAppel = { x: X, y, w, h: 48 }; this.icone(b.dedans, IC.appat, 23, 22, 32).alpha = cd ? 0.5 : 1; this.txt(b.dedans, 'Appâter', 44, 15, 17, cd ? 0x5b5148 : CREME); this.txt(b.dedans, cd ? 'dans ' + cd + ' s' : sim.tailleVague() + ' monstres', 44, 32, 12.5, cd ? 0x5b5148 : CREME, { max: w - 50 }); }
      this.posNav = [0, 1, 2].map((i) => ({ x: X + i * (w3 + 6), y: yb, w: w3, h: 54 }));
      if (m) { // consigne de pose
        const y = yb - 74 - 38, t = m.type === 'depl' ? 'Touche la nouvelle case' : BYK.ITEMS[m.k].sur === 'path' ? 'Touche un chemin' : m.k === 'path' ? 'Touche une herbe ou le vide' : m.k === 'grass' ? 'Touche un chemin ou le vide' : 'Touche une herbe libre'; const z = this.zone(c, X, y, L, 34, () => {}); this.cadre(z, 'brun', 0, 0, L, 34); this.icone(z, 'v_' + m.k, 20, 15, 28); const paye = m.achat && !(sim.inv[m.k] > 0); if (paye) this.icone(z, 'I_GoldCoin', 46, 16, 18); this.txt(z, (paye ? fmt(sim.prix(m.k)) + ' : ' : BYK.ITEMS[m.k].nom + ' : ') + t.toLowerCase(), paye ? 58 : 38, 16, 14, CREME, { max: L - 124 }); this.bouton(z, 'rouge', L - 78, 2, 74, 29, () => this.annuler(), { txt: 'Annuler', t: 13, c: CREME });
      }
      if (inv.length) {
        const y = yb - 70, z = this.zone(c, X, y, L, 64, () => {}); this.cadre(z, 'brun', 0, 0, L, 64); const fen = new PIXI.Container(); z.addChild(fen); const mk = new PIXI.Graphics(); mk.beginFill(0xffffff).drawRect(5, 0, L - 10, 64).endFill(); z.addChild(mk); fen.mask = mk; const tot = inv.length * 58; this.defilMax = { ...(this.defilMax || {}), inv: Math.max(0, tot - (L - 14)) }; this.defil.inv = Math.min(this.defil.inv, this.defilMax.inv); fen.x = -this.defil.inv; this.fenInv = fen; z.defil = 'inv'; z.clip = true;
        inv.forEach((k, i) => { const sel = m && m.type === 'pose' && m.k === k; const b = this.bouton(fen, sel ? 'jaune' : 'beige', 7 + i * 58, 5, 54, 53, () => this.choisir(k)); this.icone(b.dedans, 'v_' + k, 27, 22, 40); if (sim.inv[k] > 0) this.txt(b.dedans, 'x' + sim.inv[k], 49, 43, 14, CREME, { ax: 1, bord: ENCRE }); else { this.icone(b.dedans, 'I_GoldCoin', 14, 42, 14); this.txt(b.dedans, fmt(sim.prix(k)), 49, 43, 14, sim.coins >= sim.prix(k) ? CREME : 0xffa08a, { ax: 1, bord: ENCRE, max: 28 }); } this.posInv[k] = { x: X + 7 + i * 58 - this.defil.inv, y: y + 5, w: 54, h: 53 }; });
      }
    }

    // ---------- Feuilles ----------
    ouvrir(n, d) { this.jeu.son('ouvre'); this.feuille = n; this.fiche = d; this.mode = null; this.defil.liste = 0; this.sig = {}; this.tF = this.t; }
    fermer(muet) { if (!this.feuille) return; if (!muet) this.jeu.son('ferme'); const n = this.feuille; this.feuille = null; this.fiche = null; this.sig = {}; }
    choisir(k, muet) { if (this.mode && this.mode.k === k) { this.annuler(); return; } const s = this.jeu.sim, achat = BYK.ITEMS[k].sur === 'vide'; if (achat && !(s.inv[k] > 0) && s.coins < s.prix(k)) { this.jeu.son('non'); return; } if (!muet) this.jeu.son('clic'); this.mode = { type: 'pose', k, achat }; this.cadrerSur(k); }
    cadrerSur() { this.jeu.casesSig = null; }
    annuler() { this.jeu.son('ferme'); this.mode = null; }
    _feuille(sim) {
      const f = this.feuille, c = this.cFeuille; if (!f) { if (c.children.length) this._vide(c); this.sig.f = null; return; }
      const ici = f === 'poser'; if (ici && this.fiche.v !== this._etatCase(this.fiche.x, this.fiche.z)) { this.fermer(true); return; } const cs = f === 'fiche' ? sim.case(this.fiche.x, this.fiche.z) : null; if (f === 'fiche' && (!cs || (!cs.o && cs.t === 'castle' && !this.fiche))) { this.fermer(true); return; }
      const sig = [f, this.onglet, Math.floor(sim.coins / Math.max(1, Math.pow(10, Math.floor(Math.log10(sim.coins + 1)) - 2))), ...Object.values(sim.res), sim.nbTuiles, JSON.stringify(sim.inv), JSON.stringify(sim.amel), sim.chateau, cs && (cs.o || '') + cs.n, JSON.stringify(sim.options), sim.periodesActives, this.confirme].join('|');
      if (sig !== this.sig.f) {
        this.sig.f = sig; this._vide(c); const v = this.zone(c, 0, 0, this.W, this.H, () => this.fermer()); const n = new PIXI.Graphics(); n.beginFill(0x1d120c, 0.32).drawRect(0, 0, this.W, this.H).endFill(); v.addChild(n); v.muet = true; this.fen = null; this['_' + f](sim, c, cs);
      }
      const k = Math.min(1, (this.t - this.tF) / 0.18), e = 1 - (1 - k) ** 3; if (c.children[1]) c.children[1].y = c.children[1].y0 + (1 - e) * 220; c.children[0].alpha = e; if (this.fen) this.fen.y = -this.defil.liste;
    }
    _panneau(c, titre, ic, h) { // panneau du bas : renvoie [zone, y du contenu]
      const L = this.L - 8, y = this.H - this.bas - h - 4, p = this.zone(c, this.X + 4, y, L, h + this.bas, () => {}); p.y0 = y; p.muet = true; this.cadre(p, 'brun', 0, 0, L, h); this.icone(p, ic, 26, 25, 32); this.txt(p, titre, 48, 25, 22, CREME); this.bouton(p, 'rouge', L - 48, 7, 40, 36, () => this.fermer(), { txt: 'X', t: 18, c: CREME }); return p;
    }
    _liste(p, y, h, n, hl) { const L = this.L - 8, z = this.zone(p, 8, y, L - 16, h, () => {}); z.muet = true; z.clip = true; z.defil = 'liste'; const m = new PIXI.Graphics(); m.beginFill(0xffffff).drawRect(0, 0, L - 16, h).endFill(); z.addChild(m); const f = new PIXI.Container(); f.mask = m; z.addChild(f); this.fen = f; this.defilMax = { ...(this.defilMax || {}), liste: Math.max(0, n * hl - h) }; this.defil.liste = Math.min(this.defil.liste, this.defilMax.liste); return [f, L - 16]; }
    _boutique(sim, c) {
      const l = Object.entries(BYK.ITEMS).filter(([, i]) => i.cat === this.onglet), hl = 72, h = Math.min(116 + Math.max(3, l.length) * hl, 468, this.H - 150), p = this._panneau(c, 'Boutique', 'I_Chest01', h), L = this.L - 8; this.icone(p, 'I_GoldCoin', L - 132, 25, 24); this.txt(p, fmt(sim.coins), L - 118, 25, 18, 0xffdf6b, { max: 64 });
      const T = [['tuiles', 'Tuiles', 'v_grass'], ['tours', 'Tours', 'v_tower'], ['nature', 'Nature', 'v_tree'], ['armes', 'Armes', 'v_cannon']], w = (L - 16 - 12) / 4;
      T.forEach(([k, t, ic], i) => { const b = this.bouton(p, this.onglet === k ? 'jaune' : 'beige', 8 + i * (w + 4), 50, w, 50, () => { this.onglet = k; this.defil.liste = 0; this.jeu.son('clic'); }); this.icone(b.dedans, ic, w / 2, 17, 28); this.txt(b.dedans, t, w / 2, 38, 13, ENCRE, { ax: 0.5 }); });
      const [f, W] = this._liste(p, 106, h - 114, l.length, hl);
      l.forEach(([k], j) => this._ligneAchat(sim, f, W, k, j * hl, hl, () => this.acheter(k)));
    }
    // Boutique : on choisit, la feuille se ferme, chaque case touchée achète et pose
    acheter(k) { const s = this.jeu.sim; if (!(s.inv[k] > 0) && (!s.debloque(k) || s.coins < s.prix(k))) { this.jeu.son('non'); return; } this.fermer(true); this.jeu.son('clic'); this.mode = { type: 'pose', k, achat: true }; this.cadrerSur(k); }
    // Case touchée : tout ce qui peut aller là, acheté et posé d'un seul geste
    _etatCase(x, z) { const c = this.jeu.sim.case(x, z); return c ? c.t + '/' + (c.o || '') : 'vide'; }
    ouvrirIci(x, z) { this.ouvrir('poser', { x, z, v: this._etatCase(x, z) }); }
    acheterIci(k, x, z) { const s = this.jeu.sim; if (!(s.inv[k] > 0) && !s.acheter(k)) { this.jeu.son('non'); return; } s.poser(k, x, z); this.fermer(true); }
    _poser(sim, c) {
      const { x, z } = this.fiche, q = sim.case(x, z), autre = q && (q.t === 'grass' ? 'path' : 'grass'), l = Object.keys(BYK.ITEMS).filter((k) => k !== autre && sim.peutPoser(k, x, z)).sort((a, b) => sim.debloque(b) - sim.debloque(a)), hl = 72, pied = q ? 50 : 0, h = Math.min(62 + l.length * hl + pied, 440, this.H - 200);
      const p = this._panneau(c, 'Poser ici', q ? 'v_' + q.t : 'v_grass', h), L = this.L - 8; this.icone(p, 'I_GoldCoin', L - 132, 25, 24); this.txt(p, fmt(sim.coins), L - 118, 25, 18, 0xffdf6b, { max: 64 });
      const [f, W] = this._liste(p, 52, h - 60 - pied, l.length, hl); l.forEach((k, j) => this._ligneAchat(sim, f, W, k, j * hl, hl, () => this.acheterIci(k, x, z)));
      if (q) { // changer la nature de la tuile, ou la vendre
        const n = sim.inv[autre] || 0, px = sim.prix(autre), ok = n > 0 || sim.coins >= px, w = Math.round((L - 22) * 0.6), b = this.bouton(p, ok ? 'vert' : 'gris', 8, h - 52, w, 42, () => this.acheterIci(autre, x, z)); this.icone(b.dedans, 'v_' + autre, 20, 18, 30); this.txt(b.dedans, autre === 'path' ? 'En chemin' : 'En herbe', 38, 19, 16, ENCRE, { max: w - 98 });
        if (n) this.txt(b.dedans, 'x' + n, w - 12, 19, 15, ENCRE, { ax: 1 }); else { this.icone(b.dedans, 'I_GoldCoin', w - 46, 19, 18); this.txt(b.dedans, fmt(px), w - 35, 19, 15, ok ? ENCRE : 0x8a4a3a, { max: 30 }); }
        this.bouton(p, 'beige', 14 + w, h - 52, L - 22 - w, 42, () => this.jeu.retirer(q, 'vendre'), { txt: 'Vendre  +' + fmt(sim.valeur(q.t)), t: 15 });
      }
    }
    _ligneAchat(sim, f, W, k, y, hl, tap) {
      const i = BYK.ITEMS[k], ok = sim.debloque(k), px = sim.prix(k), stock = sim.inv[k] > 0, a = stock || sim.coins >= px; this.cadre(f, 'beige', 0, y, W, hl - 5); this.cadre(f, 'beige_creux', 8, y + 7, 52, 52); const v = this.icone(f, 'v_' + k, 34, y + 32, 44); if (!ok) { v.tint = 0x4a4038; v.alpha = 0.7; }
      const lt = W - 60 - 118; this.txt(f, i.nom, 68, y + 17, 17, ENCRE, { max: lt }); this.txt(f, i.desc, 68, y + 29, 12.5, 0x7a5233, { large: lt, ay: 0, gras: false });
      const b = this.bouton(f, (ok || stock) && a ? 'vert' : 'gris', W - 106, y + 11, 98, 44, () => (ok || stock ? tap() : this.jeu.son('non'))); if (stock) this.txt(b.dedans, 'Poser x' + sim.inv[k], 49, 20, 15, ENCRE, { ax: 0.5, max: 88 }); else if (ok) { this.icone(b.dedans, 'I_GoldCoin', 19, 20, 23); this.txt(b.dedans, fmt(px), 34, 20, 17, a ? ENCRE : 0x8a4a3a, { max: 58 }); } else { this.txt(b.dedans, 'À ' + i.need + ' tuiles', 49, 20, 13, 0x5b5148, { ax: 0.5, max: 88 }); }
    }
    _marche(sim, c) {
      const p = this._panneau(c, 'Marché', 'I_GoldCoin', 330), L = this.L - 8, W = L - 16; let tot = 0; ['food', 'wood', 'iron'].forEach((k, j) => {
        const y = 52 + j * 66, n = sim.res[k], v = Math.floor(n * sim.prixVente(k)); tot += v; this.cadre(p, 'beige', 8, y, W, 61); this.icone(p, this.ic(k), 38, y + 28, 38); this.txt(p, { food: 'Nourriture', wood: 'Bois', iron: 'Fer' }[k], 66, y + 17, 17); this.txt(p, fmt(n) + ' / ' + fmt(sim.stockMax), 66, y + 36, 14, n >= sim.stockMax ? 0xb3261e : 0x7a5233, { gras: false });
        const g = new PIXI.Graphics(); g.beginFill(0xb08a5c).drawRect(66, y + 47, W - 190, 5).endFill().beginFill(0xe2a93b).drawRect(66, y + 47, (W - 190) * Math.min(1, n / sim.stockMax), 5).endFill(); p.addChild(g); const b = this.bouton(p, n ? 'vert' : 'gris', L - 116, y + 8, 98, 44, () => (sim.vendre(k) ? 0 : this.jeu.son('non'))); this.icone(b.dedans, 'I_GoldCoin', 19, 20, 23); this.txt(b.dedans, '+' + fmt(v), 34, 20, 17, ENCRE, { max: 58 });
      });
      const b = this.bouton(p, tot ? 'jaune' : 'gris', 8, 254, W, 48, () => { let v = 0; for (const k in sim.res) v += sim.vendre(k); if (!v) this.jeu.son('non'); }); this.txt(b.dedans, 'Tout vendre  +' + fmt(tot), W / 2, 22, 19, ENCRE, { ax: 0.5 }); this.txt(p, 'Réserve pleine : le surplus est vendu tout seul.', L / 2, 315, 12.5, 0xe9cfa4, { ax: 0.5, gras: false });
    }
    _royaume(sim, c) {
      const h = Math.min(438, this.H - 150), p = this._panneau(c, 'Royaume', 'S_Bow10', h), hl = 74, K = Object.keys(BYK.AMELIOS), [f, W] = this._liste(p, 52, h - 60, K.length + 1, hl);
      const ligne = (j, ic, nom, desc, cout, tap, max) => { const y = j * hl; this.cadre(f, 'beige', 0, y, W, hl - 5); this.cadre(f, 'beige_creux', 8, y + 8, 52, 52); this.icone(f, ic, 34, y + 33, ic[0] === 'v' ? 46 : 34); this.txt(f, nom, 68, y + 19, 16, ENCRE, { max: W - 208 }); this.txt(f, desc, 68, y + 31, 12.5, 0x7a5233, { large: W - 206, ay: 0, gras: false }); const ok = !max && sim.coutOk(cout), b = this.bouton(f, max ? 'gris' : ok ? 'vert' : 'gris', W - 134, y + 11, 126, 46, () => { if (max || !tap()) this.jeu.son('non'); }); if (max) this.txt(b.dedans, 'Max', 63, 21, 16, 0x5b5148, { ax: 0.5 }); else this.cout(b.dedans, cout, 63, 21, { max: 114, t: 14 }); };
      const n = sim.chateau, S = BYK.CHATEAU[n]; ligne(0, 'v_castle' + n, 'Château niv. ' + n, S ? 'Réserve +' + (S.stock - BYK.CHATEAU[n - 1].stock) + ', prix +' + Math.round((S.prix / BYK.CHATEAU[n - 1].prix - 1) * 100) + '\u00a0%' : 'Il domine la plaine', S && S.cout, () => sim.ameliorerChateau(), !S);
      K.forEach((k, j) => { const a = BYK.AMELIOS[k], ct = sim.coutAmel(k); ligne(j + 1, AMEL[k], a.nom + ' ' + sim.amel[k] + '/' + a.max, a.desc, ct, () => sim.ameliorer(k), !ct); });
    }
    _appat(sim, c) {
      const p = this._panneau(c, 'Appât : ' + fmt(sim.appat), IC.appat, 196), L = this.L - 8; this.cadre(p, 'beige', 8, 52, L - 16, 134); const l = [['v_path', 'Plus ton royaume est grand et armé, plus il attire.'], ['E_Wood02', 'Plus d’appât : des monstres plus nombreux et plus forts.'], ['I_GoldCoin', 'Butin par monstre : +' + Math.round(sim.appat / 1.1) + ' %']]; l.forEach(([i, t], j) => { this.icone(p, i, 32, 78 + j * 41, 30); this.txt(p, t, 56, 78 + j * 41, 14, ENCRE, { large: L - 84, gras: false }); });
    }
    _fiche(sim, c, q) {
      const k = q.o || q.t, chateau = k === 'castle', I = chateau ? { nom: 'Château' } : BYK.ITEMS[k], tour = k === 'tower', h = tour ? 258 : chateau ? 130 : 176, vig = chateau ? 'v_castle' + sim.chateau : tour && q.n > 1 ? 'v_tower' + q.n : 'v_' + k, p = this._panneau(c, I.nom + (tour ? ' niv. ' + q.n : ''), vig, h), L = this.L - 8, W = L - 16; let y = 52;
      if (chateau) { this.cadre(p, 'beige', 8, y, W, 68); this.txt(p, 'Le cœur du royaume. Les monstres viennent y voler tes ressources.', 20, y + 32, 14, ENCRE, { large: W - 160, gras: false }); this.bouton(p, 'jaune', L - 140, y + 12, 122, 44, () => this.ouvrir('royaume'), { txt: 'Améliorer', t: 16 }); return; }
      if (tour) {
        const T = BYK.TOURS[q.n - 1], N = BYK.TOURS[q.n]; this.cadre(p, 'beige', 8, y, W, 72); const l = [['Soldats', T.soldats, N && N.soldats], ['Vitesse', T.vitesse, N && N.vitesse], ['Réserve', T.stock, N && N.stock], ['Rayon', T.rayon, N && N.rayon]], w = W / 4; l.forEach(([t, a, b], i) => { this.txt(p, t, 8 + w * (i + 0.5), y + 16, 13, 0x7a5233, { ax: 0.5, gras: false }); const n = (v) => String(v).replace('.', ','); this.txt(p, n(a), 8 + w * (i + 0.5), y + 34, 18, ENCRE, { ax: 0.5 }); if (b) this.txt(p, '> ' + n(b), 8 + w * (i + 0.5), y + 54, 14, 0x2f8a3c, { ax: 0.5 }); }); y += 78;
        const ok = N && sim.coutOk(N.cout), b = this.bouton(p, !N ? 'gris' : ok ? 'vert' : 'gris', 8, y, W, 50, () => { if (!N || !sim.ameliorerTour(q.x, q.z)) this.jeu.son('non'); }); if (N) { this.txt(b.dedans, 'Améliorer', W * 0.26, 23, 18, ENCRE, { ax: 0.5 }); this.cout(b.dedans, N.cout, W * 0.7, 23, { t: 16 }); } else this.txt(b.dedans, 'Niveau maximum', W / 2, 23, 17, 0x5b5148, { ax: 0.5 }); y += 56;
      } else { this.cadre(p, 'beige', 8, y, W, 48); this.txt(p, I.desc + (I.appat ? '. Appât +' + String(I.appat).replace('.', ',') : ''), 20, y + 22, 14.5, ENCRE, { max: W - 24, gras: false }); y += 54; }
      const w = (W - 12) / 3, act = [['bleu', 'Déplacer', () => this.deplacer(q)], ['beige', 'Ranger', () => this.jeu.retirer(q, 'ranger')], ['rouge', 'Vendre ' + fmt(sim.valeur(k, q.n)), () => this.jeu.retirer(q, 'vendre')]]; act.forEach(([co, t, f], i) => this.bouton(p, !q.o && !i ? 'gris' : co, 8 + i * (w + 6), y, w, 56, !q.o && !i ? () => this.jeu.son('non') : f, { txt: t, t: 16, c: co === 'beige' ? ENCRE : !q.o && !i ? 0x5b5148 : CREME }));
    }
    deplacer(q) { this.fermer(true); this.jeu.son('clic'); this.mode = { type: 'depl', k: q.o, x: q.x, z: q.z }; }
    _reglages(sim, c) {
      const p = this._panneau(c, 'Réglages', 'E_Wood02', 316), W = this.L - 24, o = sim.options; const l = [['Bruitages', o.son, () => (o.son = o.son ? 0 : 1)], ['Musique', o.musique, () => { o.musique = o.musique ? 0 : 1; this.jeu.musique(true); }], ['Périodes (météo, nuit, famine…)', sim.periodesActives, () => (sim.periodesActives = !sim.periodesActives)]];
      l.forEach(([t, v, f], i) => { const y = 52 + i * 56; this.cadre(p, 'beige', 8, y, W, 51); this.txt(p, t, 24, y + 23, 16, ENCRE, { max: W - 120 }); this.bouton(p, v ? 'vert' : 'gris', W - 80, y + 6, 80, 37, () => { f(); this.jeu.son('clic'); this.jeu.sauver(); }, { txt: v ? 'Oui' : 'Non', t: 16 }); });
      this.bouton(p, 'rouge', 8, 226, W, 46, () => { if (this.confirme) this.jeu.recommencer(); else this.confirme = true; }, { txt: this.confirme ? 'Tout effacer ? Touche encore' : 'Recommencer à zéro', t: 16, c: CREME }); const m = Math.floor(sim.temps / 60); this.txt(p, 'Temps de jeu : ' + (m >= 60 ? Math.floor(m / 60) + ' h ' : '') + (m % 60) + ' min', this.L / 2 - 4, 293, 13, 0xe9cfa4, { ax: 0.5, gras: false });
    }
    _retour(sim, c) {
      const g = sim.horsLigne; if (!g) { this.fermer(true); return; } const h = 218, p = this._panneau(c, 'Bon retour !', 'I_Clock', h), W = this.L - 24, m = Math.floor(g.duree / 60); this.cadre(p, 'beige', 8, 52, W, 96); this.txt(p, 'Tes soldats ont travaillé ' + (m >= 60 ? Math.floor(m / 60) + ' h ' + (m % 60 ? (m % 60) + ' min' : '') : m + ' min') + (g.duree >= BYK.CFG.horsLigneMax ? ' (maximum)' : ''), 8 + W / 2, 76, 14, ENCRE, { ax: 0.5, max: W - 20, gras: false }); this.icone(p, 'I_GoldCoin', 8 + W / 2 - 44, 114, 38); this.txt(p, '+' + fmt(g.coins), 8 + W / 2 - 18, 113, 26); this.bouton(p, 'jaune', 8, 156, W, 52, () => { sim.encaisserHorsLigne(); this.jeu.son('quete'); this.fermer(true); this.jeu.sauver(); }, { txt: 'Encaisser', t: 20 });
    }

    // ---------- Retours visuels ----------
    flot(x, y, z, s, coul = 0xffffff, t = 17, vie = 0.9) { if (this.flots.length > 26) return; const b = new PIXI.BitmapText(s, { fontName: 'flot', fontSize: t, tint: coul }); b.anchor.set(0.5); this.cFlot.addChild(b); this.flots.push({ b, x, y, z, age: 0, vie }); }
    vol(k, x, y, z) { if (this.vols.length > 14) return; const s = this.icone(this.cFlot, this.ic(k), 0, 0, 20); const p = this.jeu.rendu.projeter(x, y, z); this.vols.push({ s, k, x0: p.u * this.W, y0: p.v * this.H, age: 0, c: (Math.random() - 0.5) * 90 }); }
    cibleVol(k) { const X = this.X + 8, y = this.haut + 8; return k === 'coin' ? { x: X + 20, y: y + 18 } : { x: X + { food: 0, wood: 1, iron: 2 }[k] * 82 + 15, y: y + 56 }; }
    bandeau(t, d, ic) { this.bandeaux.push({ t, d, ic, age: 0 }); if (this.bandeaux.length > 3) this.bandeaux.splice(1, 1); }
    _retours(dt) {
      this.flots = this.flots.filter((f) => { f.age += dt; const p = this.jeu.rendu.projeter(f.x, f.y + f.age * 0.45, f.z), k = f.age / f.vie; f.b.position.set(p.u * this.W, p.v * this.H); f.b.scale.set(k < 0.15 ? 0.6 + k * 3 : 1.05 - (k - 0.15) * 0.1); f.b.alpha = k > 0.7 ? (1 - k) / 0.3 : 1; if (k >= 1) { f.b.destroy(); return false; } return true; });
      this.vols = this.vols.filter((v) => { v.age += dt; const k = Math.min(1, v.age / 0.55), e = k * k * (3 - 2 * k), c = this.cibleVol(v.k); v.s.position.set(v.x0 + (c.x - v.x0) * e + Math.sin(k * 3.14) * v.c, v.y0 + (c.y - v.y0) * e); if (k >= 1) { v.s.destroy(); return false; } return true; });
      const b = this.bandeaux[0], c = this.cBandeau; if (b) { if (!b.fait) { b.fait = true; this._vide(c); const w = Math.min(330, this.L - 40), x = this.W / 2 - w / 2; this.cadre(c, 'brun', x, 0, w, 66); this.cadre(c, 'beige', x + 5, 5, w - 10, 54); this.icone(c, b.ic, x + 36, 31, 40); this.txt(c, b.t, x + 64, 21, 20, ENCRE, { max: w - 80 }); this.txt(c, b.d, x + 64, 42, 13.5, 0x7a5233, { max: w - 80, gras: false }); } b.age += dt; const k = b.age, e = k < 0.25 ? 1 - (1 - k / 0.25) ** 3 : k > 2.6 ? 1 - ((k - 2.6) / 0.3) ** 2 : 1; c.y = -80 + e * (this.haut + 205); if (k > 2.9) { this._vide(c); this.bandeaux.shift(); } }
    }
    _guide(sim) { // cadre jaune qui pulse sur la prochaine action des premières quêtes
      const c = this.cGuide, q = sim.queteCourante(); let r = null; if (q && !this.feuille && !this.mode) { if (q.val < q.but) { const k = { 0: 'tower', 1: 'path', 2: 'grass', 6: 'tree' }[sim.quete]; if (k && this.posInv && this.posInv[k]) r = this.posInv[k]; else if (sim.quete === 4 && this.posAppel && sim.cdAppel <= 0) r = this.posAppel; else if (sim.quete === 5 && sim.res.food + sim.res.wood + sim.res.iron > 4) r = this.posNav && this.posNav[0]; else if (sim.quete === 6 && sim.coins >= sim.prix('tree')) r = this.posNav && this.posNav[1]; } }
      if (!this.gCadre) { this.gCadre = new PIXI.Graphics(); c.addChild(this.gCadre); } this.gCadre.clear(); if (r) { const e = 2 + Math.round(2 + Math.sin(this.t * 6) * 2), x = r.x - e, y = r.y - e, w = r.w + e * 2, h = r.h + e * 2; for (const [c2, d] of [[0x3d2616, 0], [0xffd23c, 1.5]]) { const p = 6 - d * 2; this.gCadre.beginFill(c2).drawRect(x + 3, y - 3 + d, w - 6, p).drawRect(x + 3, y + h - 3 + d, w - 6, p).drawRect(x - 3 + d, y + 3, p, h - 6).drawRect(x + w - 3 + d, y + 3, p, h - 6).endFill(); } }
    }
    maj(sim, dt) {
      this.t += dt; const d = sim.coins - this.affiche; this.affiche = Math.abs(d) < 1 ? sim.coins : this.affiche + d * Math.min(1, dt * 9); if (this.feuille !== 'reglages') this.confirme = false; if (this.mode && this.mode.type === 'pose' && !(sim.inv[this.mode.k] > 0) && !(this.mode.achat && sim.coins >= sim.prix(this.mode.k))) this.mode = null;
      this._hud(sim); this._barre(sim); this.cBas.visible = !this.feuille; this._feuille(sim); this._guide(sim); this._retours(dt);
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
  const GAMME = [1, 1.122, 1.26, 1.498, 1.682, 2]; // pièces enchaînées : la note monte (gamme pentatonique), puis repart
  BYK.MUSIQUES = { calme: 'musique_jour.mp3', cerisiers: 'musique_jour.mp3', pluie: 'musique_soir.mp3', nuit: 'musique_soir.mp3', famine: 'musique_soir.mp3' };
  BYK.SONS = [...new Set(Object.values(S).flatMap((s) => s[0]))];
  BYK.Son = class { constructor(scene) { this.m = scene.getGame().getSoundManager(); this.dernier = {}; this.t = 0; this.courante = null; }
    jouer(n, on) { const s = S[n]; if (!s || !on || this.t - (this.dernier[n] ?? -9) < s[2]) return; let h = 1 + (Math.random() - 0.5) * 2 * s[3];
      if (n === 'piece') { this.serie = this.t - (this.dernier.piece ?? -9) < 0.9 ? (this.serie + 1) % GAMME.length : 0; h = GAMME[this.serie]; } this.dernier[n] = this.t; this.m.playSound(s[0][Math.floor(Math.random() * s[0].length)], false, s[1], h); }
    musique(p, on) { const f = on ? BYK.MUSIQUES[p] : null; if (f === this.courante) return; this.courante = f; const a = this.m.getMusicOnChannel(1); if (a) a.stop(); if (f) this.m.playMusicOnChannel(f, 1, true, 24, 1); } };
})();

// ==== src/06-jeu.js ====
// Assemble tout : chargement, entrées, sauvegarde, boucle.
(() => {
  const CLE = () => (globalThis.BYK_TEST ? 'royaume-appat-test' : 'royaume-appat-1');
  const D = { grass: 'pose', path: 'pose' };
  class Jeu {
    constructor(scene) {
      this.scene = scene; this.game = scene.getGame(); this.pret = false; this.input = this.game.getInputManager(); this.vitesse = 1; this.tSave = 0; this.ptr = null; this.pince = null;
      this._ecran(true); this.chargement = this._charger().catch((e) => { console.error('Chargement', e && e.stack); this.erreur = e; });
    }
    async _charger() {
      const L = this.game.getResourceLoader(), img = [...BYK.ICONES.map((i) => i + '.png'), ...BYK.CADRES.map((c) => 'ui_' + c + '.png')]; const noms = [...img, 'Jersey15.ttf', 'royaume.glb', ...BYK.SONS, ...new Set(Object.values(BYK.MUSIQUES))].filter((n) => this.game.getResourceLoader().getResource ? L.getResource(n) : true);
      await L.loadResources(noms, () => {}); try { await document.fonts.load('20px "' + this.game.getFontManager().getFontFamily('Jersey15.ttf') + '"'); } catch (e) { void e; }
      const glb = !globalThis.BYK_PRIMITIFS && this.game.getModel3DManager().getModel('royaume.glb'); this.modeles = glb && glb.scene.children.length > 5 ? (BYK._geo = BYK._geo || BYK.lireModeles(glb)) : BYK.modelesPrimitifs(); this.demarrer();
    }
    demarrer() {
      let s = null; try { s = JSON.parse(localStorage.getItem(CLE())); } catch (e) { void e; } this.sim = new BYK.Sim(s && s.v === 1 ? s : null); this.rendu = this.rendu || new BYK.Rendu(this.scene, this.modeles); this.rendu.version = -1; this.rendu.libre = false; this.rendu.appliquerPeriode(this.sim.periode, true);
      if (this.ui) this.ui.base.destroy({ children: true }); this.ui = new BYK.UI(this.scene, this); this.audio = this.audio || new BYK.Son(this.scene); this._ecran(true); if (this.sim.horsLigne) this.ui.ouvrir('retour'); this.pret = true;
      if (!this._vis) { this._vis = () => { if (document.visibilityState === 'hidden') this.sauver(); }; document.addEventListener('visibilitychange', this._vis); window.addEventListener('pagehide', this._vis); }
    }
    recommencer() { try { localStorage.removeItem(CLE()); } catch (e) { void e; } this.demarrer(); }
    sauver() { if (this.pret) try { localStorage.setItem(CLE(), JSON.stringify(this.sim.exporter())); } catch (e) { void e; } }
    son(n) { if (this.audio) this.audio.jouer(n, this.sim.options.son); }
    musique() { if (this.audio) this.audio.musique(this.sim.periode, this.sim.options.musique); }
    reclamer() { const p = this.ui.posQuete; if (this.sim.reclamerQuete()) for (let i = 0; i < 8; i++) this.ui.vols.push({ s: this.ui.icone(this.ui.cFlot, 'I_GoldCoin', p.x, p.y, 20), k: 'coin', x0: p.x + p.w - 40, y0: p.y + 14, age: -i * 0.05, c: (Math.random() - 0.5) * 70 }); }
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
        if (m.type === 'pose') { if (S.peutPoser(m.k, cx, cz) && (S.inv[m.k] > 0 || (m.achat && S.acheter(m.k))) && S.poser(m.k, cx, cz)) { if (!m.achat && !(S.inv[m.k] > 0)) this.ui.mode = null; } else { const c = S.case(cx, cz); this.son('non'); this.ui.flot(g.x, 0.2, g.z, c && c.o && BYK.ITEMS[m.k].sur === 'vide' ? 'Retire l’objet d’abord' : 'Impossible', 0xff8a70, 15); } }
        else if (S.deplacer(m.x, m.z, cx, cz)) this.ui.mode = null; else if (cx === m.x && cz === m.z) this.ui.mode = null; else { this.son('non'); this.ui.flot(g.x, 0.2, g.z, 'Impossible', 0xff8a70, 15); } return;
      }
      const pres = (px, py, pz) => { const q = R.projeter(px, py, pz); return Math.hypot(q.u * this.W - x, q.v * this.H - y); }; let c = null, d = 24; // les objets au sol ne se touchent pas : ce sont les soldats qui ramassent
      for (const q of S.cases.values()) if (q.o || q.t === 'castle') { const e = pres(q.x, q.o === 'tower' || q.t === 'castle' ? 0.45 : 0.2, q.z); if (e < d) { d = e; c = q; } } c = c || S.case(cx, cz); if (c && (c.o || c.t === 'castle')) this.ui.ouvrir('fiche', { x: c.x, z: c.z }); else if (c || S.peutPoser('grass', cx, cz)) this.ui.ouvrirIci(cx, cz);
    }

    // ---------- Événements de la simulation : son, particules, textes ----------
    _evenements() {
      const R = this.rendu, U = this.ui, OR = ['#ffd84a', '#ffb52e', '#fff2a8'], T = { food: ['#e8505b', '#7ccf5a'], wood: ['#b9783f', '#8a5429'], iron: ['#dfe6f2', '#98a4ba'], coin: OR };
      for (const e of this.sim.ev) switch (e.t) {
        case 'pose': R.naitre(e.x, e.z); R.particule(e.x, 0.03, e.z, 14, D[e.k] ? ['#8fd977', '#d9a066', '#ffffff'] : ['#ffffff', '#ffe7a8', '#d8c3a0'], { v: 2, h: 1.1, t: 0.055, vie: 0.5 }); this.son('pose'); this.tSave = Math.min(this.tSave, 1); break;
        case 'retire': R.particule(e.x, 0.05, e.z, 12, ['#d8c3a0', '#ffffff'], { v: 1.6, h: 1.3 }); R.sale = true; this.tSave = Math.min(this.tSave, 1); break;
        case 'vente': U.flot(e.x, 0.3, e.z, '+' + BYK.fmt(e.v), 0xffe066, 20); U.vol('coin', e.x, 0.3, e.z); break;
        case 'achat': this.son('achat'); break; case 'sortie': R.particule(e.x, 0.02, e.z, 3, ['#ffffff'], { v: 0.6, h: 0.5, t: 0.03, vie: 0.35 }); break;
        case 'porte': R.particule(e.x, 0.05, e.z, 5, ['#8b6cff', '#4a3a86'], { v: 0.7, h: 1.6, t: 0.035, vie: 0.5, g: 2 }); break;
        case 'touche': R.particule(e.x, 0.12, e.z, 3, ['#ffffff', '#ffe08a'], { v: 1.1, h: 1, t: 0.03, vie: 0.28 }); if (e.par === 'soldat') this.son('coup'); break;
        case 'mort': R.particule(e.x, 0.1, e.z, 9, ['#f4ecd8', '#d9cdb0', '#8f8674'], { v: 1.3, h: 1.7, t: 0.045, vie: 0.6 }); this.son('os'); break;
        case 'tir': R.particule(e.x + Math.sin(e.a) * 0.3, 0.22, e.z + Math.cos(e.a) * 0.3, e.k === 'ballista' ? 2 : 6, ['#ffffff', '#ffd27a', '#8b8b8b'], { v: 0.9, h: 0.7, t: 0.05, vie: 0.3, g: 1 }); this.son(e.k === 'ballista' ? 'fleche' : 'canon'); break;
        case 'explosion': R.particule(e.x, 0.06, e.z, 22, ['#ff8a2a', '#ffd04a', '#5b4a45', '#ffffff'], { v: 2.6 * e.r + 0.6, h: 2.1, t: 0.075, vie: 0.6 }); R.secousse = Math.min(1, R.secousse + 0.45); this.son('boum'); break;
        case 'piques': R.particule(e.x, 0.1, e.z, 5, ['#dfe6f2', '#ffffff'], { v: 0.9, h: 1.2, t: 0.03, vie: 0.3 }); break;
        case 'pousse': R.particule(e.x, 0.03, e.z, 3, T[e.k], { v: 0.5, h: 1, t: 0.03, vie: 0.4 }); break;
        case 'ramasse': R.particule(e.x, 0.1, e.z, 3, T[e.k], { v: 0.5, h: 1.2, t: 0.03, vie: 0.35 }); break;
        case 'appel': U.bandeau('Ils arrivent !', e.n + ' monstres, butin +50 %', 'I_C_RawMeat'); this.son('appel'); for (const p of this.sim.portes) R.particule(p.x, 0.05, p.z, 26, ['#8b6cff', '#ff6b57', '#ffffff'], { v: 1.6, h: 2.8, t: 0.06, vie: 0.9 }); R.secousse = Math.min(1, R.secousse + 0.4); break;
        case 'gain': U.vol(e.k, e.x, 0.45, e.z); if (e.k === 'coin') { U.flot(e.x, 0.62, e.z, '+' + BYK.fmt(e.n), 0xffe066, 16); this.son('piece'); } else this.son({ food: 'miam', wood: 'bois', iron: 'fer' }[e.k]); break;
        case 'vol': if (e.n > 0) { U.flot(e.x, 0.5, e.z, 'Vol ! -' + BYK.fmt(e.n), 0xff7a66, 18, 1.4); this.son('vol'); R.particule(e.x, 0.15, e.z, 8, ['#ff6b57', '#7a2f2a'], { v: 1.2, h: 1.4 }); } break;
        case 'ko': R.particule(e.x, 0.12, e.z, 9, ['#7fb0ff', '#ffffff'], { v: 1, h: 1.6 }); break;
        case 'niveau': R.naitre(e.x, e.z); R.particule(e.x, 0.5, e.z, 46, ['#ffd84a', '#ff7ab0', '#6fd3ff', '#8fe37a', '#ffffff'], { v: 2.2, h: 3.4, t: 0.06, vie: 1.1, g: 4.5 }); U.flot(e.x, 0.9, e.z, 'Niveau ' + e.n + ' !', 0xffe066, 24, 1.5); this.son('niveau'); this.tSave = 1; break;
        case 'amel': this.son('niveau'); break; case 'marche': this.son('vente'); { for (let i = 0; i < 6; i++) this.ui.vols.push({ s: this.ui.icone(this.ui.cFlot, 'I_GoldCoin', 0, 0, 20), k: 'coin', x0: this.W / 2 + (Math.random() - 0.5) * 120, y0: this.H - 200, age: -i * 0.04, c: (Math.random() - 0.5) * 90 }); } break;
        case 'quete': this.son('quete'); break;
        case 'periode': R.appliquerPeriode(e.p); { const P = BYK.PERIODES[e.p]; U.bandeau(P.nom, P.desc, { calme: 'S_Light02', pluie: 'S_Water01', nuit: 'S_Light03', cerisiers: 'I_C_Cherry', famine: 'I_Bone' }[e.p]); } this.son('periode'); break;
      }
      this.sim.ev.length = 0;
    }
    image() {
      if (!this.pret) return; const dt = Math.min(0.1, this.scene.getElapsedTime() / 1000); this._ecran(); this.audio.t += dt; this._entrees(dt); if (!this.pret) return; const S = this.sim, U = this.ui;
      let r = dt * this.vitesse; while (r > 1e-6) { S.tick(Math.min(r, 0.05)); r -= 0.05; } this._evenements(); if (this.input.anyMouseButtonPressed() || this.input.getAllTouchIdentifiers().length) this.touche = true; if (this.touche) this.musique();
      let vue = null; const m = U.mode; if (m) { const sg = m.k + S.version; if (sg !== this.casesSig) { this.casesSig = sg; this.cases = S.casesValides(m.k); } vue = { cases: this.cases, vide: BYK.ITEMS[m.k].sur === 'vide' }; if (m.type === 'depl') vue.sel = m; } else if (U.fiche) { const c = S.case(U.fiche.x, U.fiche.z); if (!c) vue = { cases: [[U.fiche.x, U.fiche.z]], vide: true }; if (c) { vue = { sel: c }; const ry = c.o === 'tower' ? BYK.TOURS[c.n - 1].rayon : BYK.ARMES[c.o] && BYK.ARMES[c.o].rayon; if (ry) vue.rayon = { x: c.x, z: c.z, r: ry }; } }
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


gdjs.RoyaumeCode.userFunc0x964a60(runtimeScene);

}


{


gdjs.RoyaumeCode.userFunc0x9c7ab8(runtimeScene);

}


{


gdjs.RoyaumeCode.userFunc0x95a890(runtimeScene);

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
