/**
 * ╔══════════════════════════════════════════════════════════════════╗
 * ║        TEMAS VISUAIS DE ARENA - GINÁSIO / ELITE FOUR 2.0        ║
 * ╚══════════════════════════════════════════════════════════════════╝
 *
 * Metadados puros (sem Canvas/import pesado) para que `generateBattleScreen`
 * escolha paleta + imagem de fundo por `arenaTheme`/`battleMode`, e para que
 * este arquivo seja testável isoladamente (sem depender do módulo nativo
 * `canvas`). `backgroundFile` é apenas um NOME de arquivo candidato dentro de
 * `dados/midias/pokemon/biomapokemon/` — se o arquivo não existir ainda (ex.:
 * antes de subir os assets pro R2), o renderer cai automaticamente no
 * gradiente da paleta abaixo. Nenhuma URL/credencial é gravada aqui; o campo
 * `remoteAssetKey` é só um placeholder de nome para quando os assets forem
 * publicados no R2 no futuro.
 */

export const ARENA_THEMES = Object.freeze({
  pewter: {
    id: 'pewter', label: 'Ginásio de Pewter City (Pedra)', battleModes: ['gym'],
    backgroundFile: 'arena_pewter.png', remoteAssetKey: null,
    palette: { edge: '#9a8c78', accent: '#c2b280', glow: 'rgba(194, 178, 128, 0.25)', top: '#3a3327', bottom: '#15120d' }
  },
  cerulean: {
    id: 'cerulean', label: 'Ginásio de Cerulean City (Água)', battleModes: ['gym'],
    backgroundFile: 'arena_cerulean.png', remoteAssetKey: null,
    palette: { edge: '#4fc3f7', accent: '#0288d1', glow: 'rgba(79, 195, 247, 0.28)', top: '#0b2d3f', bottom: '#041019' }
  },
  vermilion: {
    id: 'vermilion', label: 'Ginásio de Vermilion City (Elétrico)', battleModes: ['gym'],
    backgroundFile: 'arena_vermilion.png', remoteAssetKey: null,
    palette: { edge: '#ffd54f', accent: '#ffb300', glow: 'rgba(255, 213, 79, 0.3)', top: '#3a2f04', bottom: '#120e01' }
  },
  celadon: {
    id: 'celadon', label: 'Ginásio de Celadon City (Floresta)', battleModes: ['gym'],
    backgroundFile: 'arena_celadon.png', remoteAssetKey: null,
    palette: { edge: '#81c784', accent: '#388e3c', glow: 'rgba(129, 199, 132, 0.25)', top: '#0f2a13', bottom: '#060f07' }
  },
  fuchsia: {
    id: 'fuchsia', label: 'Ginásio de Fuchsia City (Veneno)', battleModes: ['gym'],
    backgroundFile: 'arena_fuchsia.png', remoteAssetKey: null,
    palette: { edge: '#ce93d8', accent: '#8e24aa', glow: 'rgba(206, 147, 216, 0.25)', top: '#2b0f30', bottom: '#0e050f' }
  },
  saffron: {
    id: 'saffron', label: 'Ginásio de Saffron City (Psíquico)', battleModes: ['gym'],
    backgroundFile: 'arena_saffron.png', remoteAssetKey: null,
    palette: { edge: '#f48fb1', accent: '#d81b60', glow: 'rgba(244, 143, 177, 0.25)', top: '#330f1c', bottom: '#120509' }
  },
  cinnabar: {
    id: 'cinnabar', label: 'Ginásio de Cinnabar Island (Fogo)', battleModes: ['gym'],
    backgroundFile: 'arena_cinnabar.png', remoteAssetKey: null,
    palette: { edge: '#ff8a65', accent: '#d84315', glow: 'rgba(255, 138, 101, 0.3)', top: '#3a1304', bottom: '#140601' }
  },
  viridian: {
    id: 'viridian', label: 'Ginásio de Viridian City (Terra)', battleModes: ['gym'],
    backgroundFile: 'arena_viridian.png', remoteAssetKey: null,
    palette: { edge: '#bcaaa4', accent: '#6d4c41', glow: 'rgba(188, 170, 164, 0.25)', top: '#2a1f14', bottom: '#0f0a06' }
  },
  elite_four: {
    id: 'elite_four', label: 'Elite Four (Liga Dourada)', battleModes: ['elite'],
    backgroundFile: 'arena_elite_four.png', remoteAssetKey: null,
    palette: { edge: '#ffd700', accent: '#b8860b', glow: 'rgba(255, 215, 0, 0.3)', top: '#2b2205', bottom: '#0f0c01' }
  },
  lance_dragon: {
    id: 'lance_dragon', label: 'Lance (Estádio Dragão)', battleModes: ['elite'],
    backgroundFile: 'arena_lance.png', remoteAssetKey: null,
    palette: { edge: '#7c4dff', accent: '#512da8', glow: 'rgba(124, 77, 255, 0.3)', top: '#1a0f33', bottom: '#080515' }
  },
  champion: {
    id: 'champion', label: 'Arena do Campeão', battleModes: ['champion'],
    backgroundFile: 'arenacampeonato.png', remoteAssetKey: null,
    palette: { edge: '#c084fc', accent: '#a855f7', glow: 'rgba(168, 85, 247, 0.30)', top: '#241138', bottom: '#0d1020' }
  },
  ranked_arena: {
    id: 'ranked_arena', label: 'Arena Ranqueada (neutra)', battleModes: ['ranked'],
    backgroundFile: 'arena_ranked.png', remoteAssetKey: null,
    palette: { edge: '#90a4ae', accent: '#546e7a', glow: 'rgba(144, 164, 174, 0.25)', top: '#1c2428', bottom: '#0a0e10' }
  },
  default: {
    id: 'default', label: 'Arena Clássica', battleModes: ['pvp', 'npc', 'gym', 'elite', 'champion', 'ranked'],
    backgroundFile: 'arena.png', remoteAssetKey: null,
    palette: { edge: '#4ade80', accent: '#f8d65d', glow: 'rgba(74, 222, 128, 0.20)', top: '#1e2536', bottom: '#101827' }
  }
});

const GYM_DIFFICULTY_THEME_ORDER = ['pewter', 'cerulean', 'vermilion', 'celadon', 'fuchsia', 'saffron', 'cinnabar', 'viridian'];

/** Resolve o tema de arena pelo id; cai em 'default' se não existir. */
export function resolveArenaTheme(themeId) {
  if (themeId && ARENA_THEMES[themeId]) return ARENA_THEMES[themeId];
  return ARENA_THEMES.default;
}

/** Tema padrão para o N-ésimo ginásio (difficulty 1-8), na ordem clássica de Kanto. */
export function getGymArenaThemeId(difficulty) {
  const idx = Math.max(1, Math.min(GYM_DIFFICULTY_THEME_ORDER.length, Number(difficulty) || 1)) - 1;
  return GYM_DIFFICULTY_THEME_ORDER[idx];
}

/** Tema padrão para cada estágio da Elite Four (0-3) + Campeão (stage 4). */
export function getEliteArenaThemeId(eliteStageIndex) {
  if (eliteStageIndex === 3) return 'lance_dragon'; // Lance é sempre o 4º membro
  return 'elite_four';
}

export function getChampionArenaThemeId() {
  return 'champion';
}
