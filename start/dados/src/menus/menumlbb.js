/**
 * menumlbb.js
 * Menu Interativo de Mobile Legends por Botões e Seções.
 */

export default async function menumlbb(prefix, botName = "MeuBot", userName = "Usuário", customDesign = {}) {
    const header = (typeof customDesign === 'object' && customDesign.header) 
        ? customDesign.header 
        : `╭━━━🎮 ❲ *MOBILE LEGENDS* ❳ 🎮━━━╮\n│ 👤 Usuário: *#user#*\n│ 🤖 Bot: *#botname#*\n╰━━━━━━━━━━━━━━━━━━━━━━━━━━━╯`;

    const formattedHeader = header
        .replace(/#user#/g, userName)
        .replace(/#botname#/g, botName);

    const text = `${formattedHeader}

⚔️ *BEM-VINDO AO GUIA & HUB MOBILE LEGENDS!* ⚔️
───────────────────────────────
🎮 *Navegue no Painel Interativo:*
Toque no botão *🎮 MENU MOBILE LEGENDS* abaixo para acessar todos os recursos (Perfis, Rankings, Builds, Dicas, Combos, Tier List, Drafts e Squads).

📌 *COMANDOS DE ATALHO RÁPIDO:*
• *${prefix}mlbbregistrar* ── Criar seu Perfil MLBB
• *${prefix}mlbbperfil* ── Ver Perfil e Estatísticas
• *${prefix}mlbbranking* ── Ranking dos Jogadores do Grupo
• *${prefix}mlbbtier* ── Tier List Atualizada do Meta
• *${prefix}mlbbheroi [nome]* ── Dados Completos do Herói
• *${prefix}mlbbbuild [nome]* ── Build Recomendada
• *${prefix}draftfacil [msg]* ── Análise de Draft 1v1 com IA
• *${prefix}mlbbduo* ── Procurar Parceiro Duo

───────────────────────────────
💡 _Dica: Registre seu perfil com !mlbbregistrar para figurar no ranking do grupo!_`;

    const interactiveButtons = [
        {
            name: 'single_select',
            buttonParamsJson: JSON.stringify({
                title: '🎮 MENU MOBILE LEGENDS',
                sections: [
                    {
                        title: '👤 PERFIL & REGISTRO',
                        rows: [
                            { header: '📝 Registrar', title: 'Criar Perfil MLBB', description: 'Registrar seu Nick e ID no sistema', id: `${prefix}mlbbregistrar` },
                            { header: '👤 Perfil', title: 'Meu Perfil MLBB', description: 'Ver suas estatísticas e dados', id: `${prefix}mlbbperfil` },
                            { header: '✏️ Editar', title: 'Editar Perfil', description: 'Atualizar Nick, ID e Elo', id: `${prefix}mlbbeditar` },
                            { header: '🔄 Reset', title: 'Reset de Temporada', description: 'Resetar dados da temporada', id: `${prefix}mlbbreset` },
                            { header: '🗑️ Excluir', title: 'Excluir Perfil', description: 'Remover seu cadastro de MLBB', id: `${prefix}mlbbexcluirperfil` }
                        ]
                    },
                    {
                        title: '📊 ESTATÍSTICAS & RANKINGS',
                        rows: [
                            { header: '🎖️ Atualizar Rank', title: 'Atualizar Elo/Rank', description: 'Atualizar seu elo atual', id: `${prefix}ajuda_mlbbrank` },
                            { header: '🏆 Ranking Grupo', title: 'Ranking do Grupo', description: 'Top jogadores de MLBB no grupo', id: `${prefix}mlbbranking` },
                            { header: '🌍 Top Global', title: 'Top Global', description: 'Ranking global de vitórias', id: `${prefix}mlbbtopglobal` },
                            { header: '📈 Win Rate', title: 'Atualizar Win Rate', description: 'Atualizar sua taxa de vitórias %', id: `${prefix}ajuda_mlbbwinrate` },
                            { header: '📊 Grupo Stats', title: 'Estatísticas do Grupo', description: 'Resumo geral do grupo no MLBB', id: `${prefix}mlbbgrupo` }
                        ]
                    },
                    {
                        title: '📚 GUIAS, BUILDS & COUNTERS',
                        rows: [
                            { header: '🦸 Heroi Info', title: 'Dados do Herói', description: 'Status e habilidades (ex: !mlbbheroi alucard)', id: `${prefix}ajuda_mlbbheroi` },
                            { header: '⚔️ Build', title: 'Build Recomendada', description: 'Melhor build de itens (ex: !mlbbbuild fanny)', id: `${prefix}ajuda_mlbbbuild` },
                            { header: '🛡️ Emblemas', title: 'Emblema Ideal', description: 'Set de emblemas recomendado', id: `${prefix}ajuda_mlbbemblema` },
                            { header: '💥 Counters', title: 'Counters do Herói', description: 'Principais counters e fraquezas', id: `${prefix}ajuda_mlbbcounter` },
                            { header: '💡 Dicas', title: 'Dicas de Jogo', description: 'Estratégias e rotação de jogo', id: `${prefix}ajuda_mlbbdicas` },
                            { header: '⚡ Combos', title: 'Combos do Herói', description: 'Combos de habilidades recomendados', id: `${prefix}ajuda_mlbbcombo` }
                        ]
                    },
                    {
                        title: '🔥 META & DRAFTS',
                        rows: [
                            { header: '🔥 Tier List', title: 'Tier List Atualizada', description: 'Melhores heróis do meta atual', id: `${prefix}mlbbtier` },
                            { header: '📋 Tier List Full', title: 'Tier List Completa', description: 'Classificação completa por rotas', id: `${prefix}mlbbtierlist` },
                            { header: '🎯 Meta Atual', title: 'Meta Picks & Bans', description: 'Top escolhas e banimentos', id: `${prefix}mlbbmeta` },
                            { header: '🤖 Draft 1v1', title: 'Draft Fácil IA', description: 'Análise de Counter 1v1 ou ameaças', id: `${prefix}ajuda_draftfacil` },
                            { header: '🤖 Draft 5 Lanes', title: 'Draft Time IA', description: 'Análise de time completo 5 lanes', id: `${prefix}ajuda_drafttime` }
                        ]
                    },
                    {
                        title: '🎲 DIVERSÃO & DESAFIOS',
                        rows: [
                            { header: '🔮 Sorte', title: 'Sorte do Dia', description: 'Sua sorte e herói do dia', id: `${prefix}mlbbsorte` },
                            { header: '🎯 Pick Aleatório', title: 'Herói Aleatório', description: 'Sortear um herói para jogar', id: `${prefix}mlbbpick` },
                            { header: '🗺️ Lane Aleatória', title: 'Lane Aleatória', description: 'Sortear rota para jogar', id: `${prefix}mlbblane` },
                            { header: '🎯 Desafio', title: 'Desafio do Dia', description: 'Cumprir desafio divertido no MLBB', id: `${prefix}mlbbdesafio` }
                        ]
                    },
                    {
                        title: '👥 TIMES & RECRUTAMENTO',
                        rows: [
                            { header: '👥 Times', title: 'Sistema de Times', description: 'Gerenciar seu time/equipe', id: `${prefix}mlbbtime` },
                            { header: '🤝 Duo', title: 'Procurar Duo', description: 'Procurar um parceiro duo', id: `${prefix}mlbbduo` },
                            { header: '🛡️ Squad', title: 'Procurar Squad', description: 'Encontrar squad para jogar', id: `${prefix}mlbbsquad` },
                            { header: '📢 Recrutar', title: 'Anunciar Vagas', description: 'Anunciar recrutamento de squad', id: `${prefix}ajuda_mlbbrecrutar` }
                        ]
                    },
                    {
                        title: '🏆 COMPETITIVO & COMUNIDADES',
                        rows: [
                            { header: '🏆 Campeonatos', title: 'Campeonatos MLBB', description: 'Ver campeonatos e torneios', id: `${prefix}mlbbcampeonato` },
                            { header: '🌐 Comunidades', title: 'Comunidades Oficial', description: 'Grupos e canais parceiros', id: `${prefix}mlbbcomunidades` },
                            { header: '⚙️ Admin', title: 'Painel Admin MLBB', description: 'Painel administrativo (Dono)', id: `${prefix}mlbbadmin` }
                        ]
                    }
                ]
            })
        },
        {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({ display_text: '👤 PERFIL MLBB', id: `${prefix}mlbbperfil` })
        },
        {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({ display_text: '🔥 META ATUAL', id: `${prefix}mlbbmeta` })
        },
        {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({ display_text: '🏆 RANKING', id: `${prefix}mlbbranking` })
        },
        {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({ display_text: '📋 MENU PRINCIPAL', id: `${prefix}menu` })
        }
    ];

    return {
        text,
        footer: '🎮 Mobile Legends: Bang Bang • Painel Interativo por Botões',
        interactiveButtons
    };
}

