import {
  seguirT, pararSeguirT, topTinderT, meusMatchesT, resetarTinderT, removerPerfilT
} from '../../funcs/tinderT.js';

/** Executa comandos Social/Tinder preservando as assinaturas legadas. */
export async function handleSocialCommand(command, context) {
  const { nazu, info, sender, args, isOwner } = context;
  switch (command) {
    case 'seguir': return seguirT(nazu, info, sender);
    case 'pararseguir': return pararSeguirT(nazu, info, sender);
    case 'toptinder': return topTinderT(nazu, info);
    case 'meusmatches': return meusMatchesT(nazu, info, sender);
    case 'resetartinder': return resetarTinderT(nazu, info, sender, args, isOwner);
    case 'removerperfil': return removerPerfilT(nazu, info, sender, isOwner);
    default: return false;
  }
}
