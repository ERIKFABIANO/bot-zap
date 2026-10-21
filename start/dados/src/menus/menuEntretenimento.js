/**
 * menuEntretenimento.js
 * Menu Principal de Entretenimento Gameverse (Filmes, Séries, Animes, Lançamentos, Recomendações e Top Avaliados).
 */

export default async function menuEntretenimento(prefix, botName = "MeuBot", userName = "Usuário", customDesign = {}) {
    const header = customDesign.header || `╭━━━🍿 ❲ *GAMEVERSE STREAMING* ❳ 🍿━━━╮\n│ 👤 Usuário: *#user#*\n│ 🤖 Sistema: *#botname#*\n╰━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╯`;
    const formattedHeader = header
        .replace(/#user#/g, userName)
        .replace(/#botname#/g, botName);

    const text = `${formattedHeader}

🍿 *BEM-VINDO AO GAMEVERSE STREAMING!* 🎬
───────────────────────────────
Assista a Filmes, Séries e Animes em HD com players rápidos diretamente do Gameverse!

📌 *COMANDOS DISPONÍVEIS:*

🎬 *FILMES & LANÇAMENTOS:*
• *${prefix}gvfilme [nome]* ── Buscar Filme & Gerar Player GV
• *${prefix}gvlancamentos* ── Filmes & Séries em Alta na Semana
• *${prefix}gvrecomenda* ── Recomendação Aleatória de Filme/Série
• *${prefix}gvtop* ── Filmes Mais Bem Avaliados no Cinema

📺 *SÉRIES & TEMPORADAS:*
• *${prefix}gvserie [nome]* ── Buscar Série & Temporadas
• *${prefix}gvep [nome] [temp] [ep]* ── Player de Episódio Específico

🍿 *ANIMES & ANIMAÇÕES:*
• *${prefix}gvanime [nome]* ── Buscar Animes & Desenhos

🔍 *BUSCA & NAVEGAÇÃO:*
• *${prefix}gvbusca [nome]* ── Pesquisa Geral no Catálogo Gameverse
───────────────────────────────
💡 _Dica: Digite o nome do título após o comando para obter capa, sinopse, nota e o link do player HD Gameverse!_`;

    const interactiveButtons = [
        {
            name: 'single_select',
            buttonParamsJson: JSON.stringify({
                title: '🍿 GAMEVERSE STREAMING',
                sections: [
                    {
                        title: '🎬 CATÁLOGO & BUSCAS GV',
                        rows: [
                            { header: '🎬 Filmes', title: 'Buscar Filmes', description: 'Pesquisar filmes e abrir player GV', id: `${prefix}gvfilme` },
                            { header: '📺 Séries', title: 'Buscar Séries', description: 'Pesquisar séries e temporadas', id: `${prefix}gvserie` },
                            { header: '🍿 Animes', title: 'Buscar Animes', description: 'Pesquisar animes e séries animadas no Gameverse', id: `${prefix}gvanime` },
                            { header: '🔥 Lançamentos', title: 'Top Lançamentos', description: 'Ver títulos em alta na semana', id: `${prefix}gvlancamentos` },
                            { header: '🎲 Recomendação', title: 'GV Indicação', description: 'Receber sugestão aleatória para assistir', id: `${prefix}gvrecomenda` },
                            { header: '⭐ Top Avaliados', title: 'Mais Bem Avaliados', description: 'Filmes com maiores notas da crítica', id: `${prefix}gvtop` },
                            { header: '🔍 Busca Geral', title: 'Busca Rápida GV', description: 'Buscar filmes, séries e animes no Gameverse', id: `${prefix}gvbusca` }
                        ]
                    }
                ]
            })
        },
        {
            name: 'cta_url',
            buttonParamsJson: JSON.stringify({
                display_text: '🍿 Portal Gameverse HD',
                url: 'https://superflixapi.pro',
                merchant_url: 'https://superflixapi.pro'
            })
        },
        {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({ display_text: '🔥 LANÇAMENTOS', id: `${prefix}gvlancamentos` })
        },
        {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({ display_text: '🎲 RECOMENDAÇÃO', id: `${prefix}gvrecomenda` })
        },
        {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({ display_text: '📋 MENU PRINCIPAL', id: `${prefix}menu` })
        }
    ];

    return {
        text,
        footer: '🍿 Gameverse Streaming • Filmes, Séries & Animes em HD',
        interactiveButtons
    };
}

