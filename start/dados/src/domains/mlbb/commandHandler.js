import {
  mlbbPerfil, mlbbExcluirPerfil, mlbbRegistrar, mlbbEditar, mlbbAdmin, mlbbRank,
  mlbbRanking, mlbbTopGlobal, mlbbWinrate, mlbbTime, mlbbHeroi, mlbbBuild,
  mlbbEmblema, mlbbCounter, mlbbDicas, mlbbTier, mlbbReset, mlbbMeta,
  mlbbTierList, mlbbSorte, mlbbPick, mlbbLane, mlbbDesafio, mlbbCombo,
  mlbbCampeonato, mlbbGrupo, mlbbDuo, mlbbSquad, mlbbRecrutar, mlbbComunidades
} from '../../funcs/mlbb.js';
import { mlbbDraftFacil, mlbbDraftTime } from '../../funcs/mlbb_draft.js';

/** Executa comandos MLBB preservando a assinatura histórica de cada função. */
export async function handleMlbbCommand(command, context) {
  const { nazu, info, sender, args, config, isOwner } = context;
  switch (command) {
    case 'mlbbperfil': return mlbbPerfil(nazu, info, sender, args, config);
    case 'mlbbexcluirperfil': return mlbbExcluirPerfil(nazu, info, sender);
    case 'mlbbadmin': return mlbbAdmin(nazu, info, sender, args, isOwner);
    case 'mlbbregistrar': return mlbbRegistrar(nazu, info, sender, args);
    case 'mlbbeditar': return mlbbEditar(nazu, info, sender, args);
    case 'mlbbrank': return mlbbRank(nazu, info, sender, args);
    case 'mlbbranking': return mlbbRanking(nazu, info, sender, args);
    case 'mlbbtopglobal': return mlbbTopGlobal(nazu, info, sender, args);
    case 'mlbbwinrate': return mlbbWinrate(nazu, info, sender, args);
    case 'mlbbtime': return mlbbTime(nazu, info, sender, args);
    case 'mlbbheroi': return mlbbHeroi(nazu, info, sender, args);
    case 'mlbbbuild': return mlbbBuild(nazu, info, sender, args);
    case 'mlbbemblema': return mlbbEmblema(nazu, info, sender, args);
    case 'mlbbcounter': return mlbbCounter(nazu, info, sender, args);
    case 'mlbbdicas': return mlbbDicas(nazu, info, sender, args);
    case 'mlbbtier': return mlbbTier(nazu, info, sender, args);
    case 'mlbbreset': return mlbbReset(nazu, info, sender, args);
    case 'mlbbmeta': return mlbbMeta(nazu, info, sender, args);
    case 'mlbbtierlist': return mlbbTierList(nazu, info, sender, args);
    case 'mlbbsorte': return mlbbSorte(nazu, info, sender, args);
    case 'mlbbpick': return mlbbPick(nazu, info, sender, args);
    case 'mlbblane': return mlbbLane(nazu, info, sender, args);
    case 'mlbbdesafio': return mlbbDesafio(nazu, info, sender, args);
    case 'mlbbcombo': return mlbbCombo(nazu, info, sender, args);
    case 'mlbbcampeonato': return mlbbCampeonato(nazu, info, sender, args);
    case 'mlbbgrupo': return mlbbGrupo(nazu, info, sender, args);
    case 'mlbbduo': return mlbbDuo(nazu, info, sender, args);
    case 'mlbbsquad': return mlbbSquad(nazu, info, sender, args);
    case 'mlbbrecrutar': return mlbbRecrutar(nazu, info, sender, args);
    case 'mlbbcomunidades': return mlbbComunidades(nazu, info, sender, args);
    case 'draftfacil':
    case 'mlbbdraftfacil': return mlbbDraftFacil(nazu, info, sender, args);
    case 'drafttime':
    case 'mlbbdrafttime': return mlbbDraftTime(nazu, info, sender, args);
    default: return false;
  }
}
