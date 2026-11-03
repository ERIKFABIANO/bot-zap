/**
 * Metadados offline de golpes (PP, categoria, efeitos).
 *
 * Antes, getMove() inferia por palavra-chave e devolvia qualquer golpe desconhecido como
 * ataque físico de poder 65. Golpes de status (Growl, Recover, Swords Dance...) causavam dano
 * e nunca aplicavam o efeito. Esta tabela cobre os golpes de status/cura/estágio mais comuns
 * com os valores oficiais (geração atual); golpes de dano seguem em KNOWN_MOVES.
 *
 * Formato de cada entrada: [tipo, precisão|null, PP, alvo, efeitos]
 *  - alvo: 'user' | 'selected-pokemon'
 *  - efeitos: { changes: [[stat, delta]], healing: %, ailment, priority }
 *  - stat usa os nomes da PokéAPI: attack, defense, special-attack, special-defense, speed
 *  - efeitos sem suporte no motor (evasão, precisão, confusão, campo) ficam sem `changes`:
 *    o golpe consome PP e é corretamente tratado como status, nunca como dano.
 */

const S = (type, accuracy, pp, target = 'user', fx = {}) => ({ type, accuracy, pp, target, ...fx });
const up = (...pairs) => ({ changes: pairs.map(([stat, change]) => ({ stat, change })) });
const heal = (pct = 50) => ({ healing: pct });
const ailment = (name, extra = {}) => ({ ailment: name, ...extra });

const OPP = 'selected-pokemon';

export const STATUS_MOVES = Object.freeze({
  // Estágios no próprio usuário
  'swords-dance': S('normal', null, 20, 'user', up(['attack', 2])),
  'dragon-dance': S('dragon', null, 20, 'user', up(['attack', 1], ['speed', 1])),
  'nasty-plot': S('dark', null, 20, 'user', up(['special-attack', 2])),
  'calm-mind': S('psychic', null, 20, 'user', up(['special-attack', 1], ['special-defense', 1])),
  'bulk-up': S('fighting', null, 20, 'user', up(['attack', 1], ['defense', 1])),
  'agility': S('psychic', null, 30, 'user', up(['speed', 2])),
  'rock-polish': S('rock', null, 20, 'user', up(['speed', 2])),
  'autotomize': S('steel', null, 15, 'user', up(['speed', 2])),
  'amnesia': S('psychic', null, 20, 'user', up(['special-defense', 2])),
  'iron-defense': S('steel', null, 15, 'user', up(['defense', 2])),
  'barrier': S('psychic', null, 20, 'user', up(['defense', 2])),
  'acid-armor': S('poison', null, 20, 'user', up(['defense', 2])),
  'cotton-guard': S('grass', null, 10, 'user', up(['defense', 3])),
  'harden': S('normal', null, 30, 'user', up(['defense', 1])),
  'withdraw': S('water', null, 40, 'user', up(['defense', 1])),
  'defense-curl': S('normal', null, 40, 'user', up(['defense', 1])),
  'cosmic-power': S('psychic', null, 20, 'user', up(['defense', 1], ['special-defense', 1])),
  'growth': S('normal', null, 20, 'user', up(['attack', 1], ['special-attack', 1])),
  'work-up': S('normal', null, 30, 'user', up(['attack', 1], ['special-attack', 1])),
  'howl': S('normal', null, 40, 'user', up(['attack', 1])),
  'meditate': S('psychic', null, 40, 'user', up(['attack', 1])),
  'sharpen': S('normal', null, 30, 'user', up(['attack', 1])),
  'hone-claws': S('dark', null, 15, 'user', up(['attack', 1])),
  'coil': S('poison', null, 20, 'user', up(['attack', 1], ['defense', 1])),
  'quiver-dance': S('bug', null, 20, 'user', up(['special-attack', 1], ['special-defense', 1], ['speed', 1])),
  'shell-smash': S('normal', null, 15, 'user', up(['attack', 2], ['special-attack', 2], ['speed', 2], ['defense', -1], ['special-defense', -1])),

  // Estágios no oponente
  'growl': S('normal', 100, 40, OPP, up(['attack', -1])),
  'leer': S('normal', 100, 30, OPP, up(['defense', -1])),
  'tail-whip': S('normal', 100, 30, OPP, up(['defense', -1])),
  'screech': S('normal', 85, 40, OPP, up(['defense', -2])),
  'string-shot': S('bug', 95, 40, OPP, up(['speed', -2])),
  'charm': S('fairy', 100, 20, OPP, up(['attack', -2])),
  'baby-doll-eyes': S('fairy', 100, 30, OPP, { ...up(['attack', -1]), priority: 1 }),
  'fake-tears': S('dark', 100, 20, OPP, up(['special-defense', -2])),
  'metal-sound': S('steel', 85, 40, OPP, up(['special-defense', -2])),
  'tickle': S('normal', 100, 20, OPP, up(['attack', -1], ['defense', -1])),
  'swagger': S('normal', 85, 15, OPP, up(['attack', 2])),
  'flatter': S('dark', 100, 15, OPP, up(['special-attack', 1])),

  // Cura (percentual do HP máximo)
  'recover': S('normal', null, 5, 'user', heal(50)),
  'soft-boiled': S('normal', null, 5, 'user', heal(50)),
  'milk-drink': S('normal', null, 5, 'user', heal(50)),
  'slack-off': S('normal', null, 5, 'user', heal(50)),
  'roost': S('flying', null, 5, 'user', heal(50)),
  'synthesis': S('grass', null, 5, 'user', heal(50)),
  'moonlight': S('fairy', null, 5, 'user', heal(50)),
  'morning-sun': S('normal', null, 5, 'user', heal(50)),
  'heal-order': S('bug', null, 5, 'user', heal(50)),
  'shore-up': S('ground', null, 5, 'user', heal(50)),

  // Condições de status
  'thunder-wave': S('electric', 90, 20, OPP, ailment('paralysis')),
  'glare': S('normal', 100, 30, OPP, ailment('paralysis')),
  'stun-spore': S('grass', 75, 30, OPP, ailment('paralysis')),
  'toxic': S('poison', 90, 10, OPP, ailment('poison')),
  'poison-powder': S('poison', 75, 35, OPP, ailment('poison')),
  'poison-gas': S('poison', 90, 40, OPP, ailment('poison')),
  'will-o-wisp': S('fire', 85, 15, OPP, ailment('burn')),
  'sleep-powder': S('grass', 75, 15, OPP, ailment('sleep')),
  'spore': S('grass', 100, 15, OPP, ailment('sleep')),
  'hypnosis': S('psychic', 60, 20, OPP, ailment('sleep')),
  'sing': S('normal', 55, 15, OPP, ailment('sleep')),
  'lovely-kiss': S('normal', 75, 10, OPP, ailment('sleep')),
  'grass-whistle': S('grass', 55, 15, OPP, ailment('sleep')),
  'dark-void': S('dark', 50, 10, OPP, ailment('sleep')),

  // Golpes de status sem efeito suportado no motor: nunca causam dano
  'sand-attack': S('ground', 100, 15, OPP),
  'smokescreen': S('normal', 100, 20, OPP),
  'flash': S('normal', 100, 20, OPP),
  'kinesis': S('psychic', 80, 15, OPP),
  'double-team': S('normal', null, 15),
  'minimize': S('normal', null, 10),
  'confuse-ray': S('ghost', 100, 10, OPP),
  'supersonic': S('normal', 55, 20, OPP),
  'leech-seed': S('grass', 90, 10, OPP),
  'protect': S('normal', null, 10, 'user', { priority: 4 }),
  'detect': S('fighting', null, 5, 'user', { priority: 4 }),
  'substitute': S('normal', null, 10),
  'reflect': S('psychic', null, 20),
  'light-screen': S('psychic', null, 30),
  'safeguard': S('normal', null, 25),
  'mist': S('ice', null, 30),
  'haze': S('ice', null, 30),
  'taunt': S('dark', 100, 20, OPP),
  'encore': S('normal', 100, 5, OPP),
  'disable': S('normal', 100, 20, OPP),
  'transform': S('normal', null, 10, OPP),
  'splash': S('normal', null, 40),
  'teleport': S('psychic', null, 20, 'user', { priority: -6 }),
  'sunny-day': S('fire', null, 5),
  'rain-dance': S('water', null, 5),
  'sandstorm': S('rock', null, 10),
  'hail': S('ice', null, 10),
  'rest': S('psychic', null, 5),
  'wish': S('normal', null, 10),
  'yawn': S('normal', null, 10, OPP),
  'sweet-scent': S('normal', 100, 20, OPP),
  'focus-energy': S('normal', null, 30),
  'belly-drum': S('normal', null, 10),
  'curse': S('ghost', null, 10),
  'spikes': S('ground', null, 20),
  'stealth-rock': S('rock', null, 20),
  'toxic-spikes': S('poison', null, 20),
});

/**
 * PP padrão para golpes de dano sem PP oficial registrado.
 * Aproxima a escala oficial (golpes mais fortes têm PP menor) em vez do 20 fixo anterior.
 */
export function defaultPpForPower(power) {
  const p = Number(power) || 0;
  if (p >= 130) return 5;
  if (p >= 100) return 10;
  if (p >= 80) return 15;
  if (p >= 60) return 20;
  if (p >= 45) return 25;
  return 35;
}

export function normalizeMoveKey(idOrName) {
  return String(idOrName ?? '').toLowerCase().trim().replace(/[^a-z0-9-]/g, '');
}

/** Resposta de getMove para um golpe de status curado (formato compatível com a PokéAPI). */
export function buildStatusMoveData(key) {
  const m = STATUS_MOVES[key];
  if (!m) return null;
  return {
    name: key,
    power: null,
    accuracy: m.accuracy,
    pp: m.pp,
    priority: m.priority || 0,
    type: { name: m.type },
    damage_class: { name: 'status' },
    target: { name: m.target },
    stat_changes: (m.changes || []).map(c => ({ stat: { name: c.stat }, change: c.change })),
    meta: {
      ailment: { name: m.ailment || 'none' },
      ailment_chance: 0,
      healing: m.healing || 0,
      crit_rate: 0,
      stat_chance: 0,
    },
  };
}

/** Consulta síncrona de PP para uso na geração de golpes (sem I/O). */
export function getStatusMovePp(idOrName) {
  return STATUS_MOVES[normalizeMoveKey(idOrName)]?.pp ?? null;
}
