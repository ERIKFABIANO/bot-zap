const NOTES_ALIASES = new Set(['nota', 'note', 'notas', 'notes']);

export async function handleNotesCommand(command, context) {
  if (!NOTES_ALIASES.has(command)) return false;
  const { notes, reply, prefix, args, sender } = context;
  if (!notes) return reply("Sistema de notas temporariamente indisponível.");

  if (command === 'nota' || command === 'note') {
    const subCmdNote = args[0]?.toLowerCase();

    if (!subCmdNote) {
      return reply(`📝 *Sistema de Notas*

${prefix}nota add <texto> - Adiciona uma nota
${prefix}notas - Lista suas notas
${prefix}nota ver <id> - Ver nota específica
${prefix}nota del <id> - Deleta uma nota
${prefix}nota fixar <id> - Fixa/desfixa nota
${prefix}nota buscar <termo> - Busca nas notas`);
    }

    switch (subCmdNote) {
      case 'add':
      case 'criar': {
        const texto = args.slice(1).join(' ');
        if (!texto) return reply("❌ Digite o texto da nota!");
        const resultNoteAdd = notes.addNote(sender, texto, null, prefix);
        return reply(resultNoteAdd.message);
      }
      case 'ver':
      case 'view': {
        const id = parseInt(args[1]);
        if (isNaN(id)) return reply("❌ Informe o ID da nota!");
        const resultNoteView = notes.getNote(sender, id, prefix);
        return reply(resultNoteView.message);
      }
      case 'del':
      case 'deletar':
      case 'delete': {
        const id = parseInt(args[1]);
        if (isNaN(id)) return reply("❌ Informe o ID da nota!");
        const resultNoteDel = notes.deleteNote(sender, id);
        return reply(resultNoteDel.message);
      }
      case 'fixar':
      case 'pin': {
        const id = parseInt(args[1]);
        if (isNaN(id)) return reply("❌ Informe o ID da nota!");
        const resultNotePin = notes.togglePin(sender, id);
        return reply(resultNotePin.message);
      }
      case 'buscar':
      case 'search': {
        const termo = args.slice(1).join(' ');
        if (!termo) return reply("❌ Digite o termo de busca!");
        const resultNoteSearch = notes.searchNotes(sender, termo);
        return reply(resultNoteSearch.message);
      }
      default:
        return reply(`❌ Subcomando desconhecido. Use ${prefix}nota para ver ajuda.`);
    }
  }

  // notas / notes
  const pageNotes = parseInt(args[0]) || 1;
  const resultNotes = notes.listNotes(sender, pageNotes, 10, prefix);
  return reply(resultNotes.message);
}

export { NOTES_ALIASES };
