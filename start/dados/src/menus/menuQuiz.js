export default async function menuQuiz(prefix = "!", botName = "MeuBot", userName = "Usuário", {
    header = `╭┈⊰ 🌸 『 *${botName}* 』\n┊Olá, #user#!\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`,
    menuTopBorder = "╭┈",
    bottomBorder = "╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯",
    menuTitleIcon = "🍧ฺꕸ▸",
    menuItemIcon = "•.̇𖥨֗🍓⭟",
    separatorIcon = "❁",
    middleBorder = "┊",
    quizMenuTitle = "🧠 QUIZ GAME AUTOMÁTICO",
    activationMenuTitle = "⚙️ COMANDOS DE ATIVAÇÃO",
    rankingsMenuTitle = "🏆 RANKINGS & PERFIL",
    topicsMobileTitle = "📱 TÓPICOS MOBILE (12 JOGOS)",
    topicsPcTitle = "🖥️ TÓPICOS PC / CONSOLE (12 JOGOS)",
    topicsSportsTitle = "⚽ TÓPICOS ESPORTES",
    topicsMusicTitle = "🎵 TÓPICOS MÚSICA",
    topicsEntertainmentTitle = "🎬 TÓPICOS ENTRETENIMENTO",
    topicsAnimeTitle = "🇯🇵 TÓPICOS ANIME",
    topicsInternetTitle = "📱 TÓPICOS INTERNET",
    topicsTriviaTitle = "🧠 TÓPICOS TRIVIA"
} = {}) {
    const formattedHeader = header.replace(/#user#/g, userName);
    return `${formattedHeader}

${menuTopBorder}${separatorIcon} *${quizMenuTitle}*
${middleBorder}
${middleBorder}🎮 *Bem-vindo ao Quiz Game Automático!*
${middleBorder}Perguntas enviadas via *Enquete de 2 Minutos* a cada 15m.
${middleBorder}🟢 *Fácil:* +10 pts | 🟡 *Médio:* +15 pts | 🔴 *Difícil:* +20 pts
${middleBorder}❌ *Incorreta:* -5 pts (Dificuldade ajustada dinamicamente)
${bottomBorder}

${menuTopBorder}${separatorIcon} *${activationMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}quiz ativar <topico> (Ativar Quiz no grupo)
${middleBorder}${menuItemIcon}${prefix}quiz desativar (Desativar Quiz no grupo)
${middleBorder}${menuItemIcon}${prefix}quiz topicos (Listar todos os tópicos)
${middleBorder}${menuItemIcon}${prefix}quiz status (Ver dificuldade e estatísticas)
${bottomBorder}

${menuTopBorder}${separatorIcon} *${rankingsMenuTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}quiz ranking (Ranking do Grupo com @mentions)
${middleBorder}${menuItemIcon}${prefix}quiz rankinglobal (Ranking Global Geral)
${middleBorder}${menuItemIcon}${prefix}quiz rankinglobal <topico> (Ranking por Tópico)
${middleBorder}${menuItemIcon}${prefix}quiz perfil (Suas Estatísticas Pessoais)
${bottomBorder}

${menuTopBorder}${separatorIcon} *${topicsMobileTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}quiz ativar jogos_mobile (Sortido Mobile)
${middleBorder}${menuItemIcon}${prefix}quiz ativar mobile_legends
${middleBorder}${menuItemIcon}${prefix}quiz ativar honor_of_kings
${middleBorder}${menuItemIcon}${prefix}quiz ativar wild_rift
${middleBorder}${menuItemIcon}${prefix}quiz ativar free_fire
${middleBorder}${menuItemIcon}${prefix}quiz ativar pubg_mobile
${middleBorder}${menuItemIcon}${prefix}quiz ativar cod_mobile
${middleBorder}${menuItemIcon}${prefix}quiz ativar clash_royale
${middleBorder}${menuItemIcon}${prefix}quiz ativar clash_of_clans
${middleBorder}${menuItemIcon}${prefix}quiz ativar brawl_stars
${middleBorder}${menuItemIcon}${prefix}quiz ativar genshin_impact
${middleBorder}${menuItemIcon}${prefix}quiz ativar pokemon_go
${middleBorder}${menuItemIcon}${prefix}quiz ativar roblox
${bottomBorder}

${menuTopBorder}${separatorIcon} *${topicsPcTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}quiz ativar jogos_pc (Sortido PC)
${middleBorder}${menuItemIcon}${prefix}quiz ativar league_of_legends
${middleBorder}${menuItemIcon}${prefix}quiz ativar cs2
${middleBorder}${menuItemIcon}${prefix}quiz ativar valorant
${middleBorder}${menuItemIcon}${prefix}quiz ativar fortnite
${middleBorder}${menuItemIcon}${prefix}quiz ativar minecraft
${middleBorder}${menuItemIcon}${prefix}quiz ativar gta
${middleBorder}${menuItemIcon}${prefix}quiz ativar pokemon
${middleBorder}${menuItemIcon}${prefix}quiz ativar call_of_duty
${middleBorder}${menuItemIcon}${prefix}quiz ativar resident_evil
${middleBorder}${menuItemIcon}${prefix}quiz ativar fnaf
${middleBorder}${menuItemIcon}${prefix}quiz ativar world_of_warcraft
${middleBorder}${menuItemIcon}${prefix}quiz ativar dota_2
${bottomBorder}

${menuTopBorder}${separatorIcon} *${topicsSportsTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}quiz ativar esportes (Sortido Esportes)
${middleBorder}${menuItemIcon}${prefix}quiz ativar futebol
${middleBorder}${menuItemIcon}${prefix}quiz ativar nba
${middleBorder}${menuItemIcon}${prefix}quiz ativar f1
${middleBorder}${menuItemIcon}${prefix}quiz ativar ufc
${bottomBorder}

${menuTopBorder}${separatorIcon} *${topicsMusicTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}quiz ativar musica (Sortido Música)
${middleBorder}${menuItemIcon}${prefix}quiz ativar funk
${middleBorder}${menuItemIcon}${prefix}quiz ativar rap
${middleBorder}${menuItemIcon}${prefix}quiz ativar kpop
${middleBorder}${menuItemIcon}${prefix}quiz ativar sertanejo
${middleBorder}${menuItemIcon}${prefix}quiz ativar musica_internacional
${bottomBorder}

${menuTopBorder}${separatorIcon} *${topicsEntertainmentTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}quiz ativar entretenimento (Sortido Entretenimento)
${middleBorder}${menuItemIcon}${prefix}quiz ativar filmes
${middleBorder}${menuItemIcon}${prefix}quiz ativar series
${middleBorder}${menuItemIcon}${prefix}quiz ativar marvel
${middleBorder}${menuItemIcon}${prefix}quiz ativar dc
${bottomBorder}

${menuTopBorder}${separatorIcon} *${topicsAnimeTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}quiz ativar anime (Sortido Anime)
${middleBorder}${menuItemIcon}${prefix}quiz ativar naruto
${middleBorder}${menuItemIcon}${prefix}quiz ativar one_piece
${middleBorder}${menuItemIcon}${prefix}quiz ativar dragon_ball
${middleBorder}${menuItemIcon}${prefix}quiz ativar demon_slayer
${middleBorder}${menuItemIcon}${prefix}quiz ativar jujutsu_kaisen
${bottomBorder}

${menuTopBorder}${separatorIcon} *${topicsInternetTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}quiz ativar internet (Sortido Internet)
${middleBorder}${menuItemIcon}${prefix}quiz ativar tiktok
${middleBorder}${menuItemIcon}${prefix}quiz ativar youtube
${middleBorder}${menuItemIcon}${prefix}quiz ativar instagram
${middleBorder}${menuItemIcon}${prefix}quiz ativar memes
${bottomBorder}

${menuTopBorder}${separatorIcon} *${topicsTriviaTitle}*
${middleBorder}
${middleBorder}${menuItemIcon}${prefix}quiz ativar trivia (Sortido Trivia)
${middleBorder}${menuItemIcon}${prefix}quiz ativar curiosidades
${middleBorder}${menuItemIcon}${prefix}quiz ativar ciencia
${middleBorder}${menuItemIcon}${prefix}quiz ativar historia
${middleBorder}${menuItemIcon}${prefix}quiz ativar geografia
${middleBorder}${menuItemIcon}${prefix}quiz ativar sortido (Mistura Geral)
${bottomBorder}
`;
}
