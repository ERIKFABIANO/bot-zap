export default async function menuQuizDono(prefix = "!", botName = "MeuBot", userName = "Dono", {
    header = `╭┈⊰ 🌸 『 *${botName}* 』\n┊Olá, #user#!\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`,
    menuTopBorder = "╭┈",
    bottomBorder = "╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯",
    menuTitleIcon = "🍧ฺꕸ▸",
    menuItemIcon = "•.̇𖥨֗🍓⭟",
    separatorIcon = "❁",
    middleBorder = "┊",
    donoQuizTitle = "👑 PAINEL DO DONO - QUIZ GAME"
} = {}) {
    const formattedHeader = header.replace(/#user#/g, userName);
    return `${formattedHeader}

${menuTopBorder}${separatorIcon} *${donoQuizTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}spawnquiz (Forçar envio de pergunta no grupo)
${middleBorder}${menuItemIcon}${prefix}quizspawn (Forçar envio de pergunta no grupo)
${middleBorder}${menuItemIcon}${prefix}quizstatus global (Painel de todos os grupos ativos)
${middleBorder}${menuItemIcon}${prefix}quizreset global (Resetar Ranking Global do Quiz)
${middleBorder}${menuItemIcon}${prefix}quizreset grupo (Resetar Ranking de Quiz do grupo)
${middleBorder}${menuItemIcon}${prefix}quizreset user @user (Resetar pontos de um jogador)
${bottomBorder}
`;
}
