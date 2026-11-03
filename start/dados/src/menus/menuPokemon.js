export default async function menuPokemon(prefix, botName = "MeuBot", userName = "Usuário", customDesign = {}) {
    const {menuInvite}=await import('../funcs/pokemon/ranked/identity.js');
    const officialGroupUrl=await menuInvite();

    const header = customDesign.header || `╭━━━⚔️ ❲ *POKÉMON MMORPG* ❳ ⚔️━━━╮\n│ 👤 Treinador: *#user#*\n│ 🤖 Sistema: *#botname#*\n╰━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╯`;
    const formattedHeader = header
        .replace(/#user#/g, userName)
        .replace(/#botname#/g, botName);

    const text = `${formattedHeader}

⚡ *BEM-VINDO AO MUNDO POKÉMON MMORPG!* ⚡
───────────────────────────────
💬 *Grupo Oficial:* ${officialGroupUrl || "Convite temporariamente indisponível"}
───────────────────────────────
🎮 *Navegue no Painel Interativo:*
Toque no botão *📋 MENU DE NAVEGAÇÃO* abaixo para acessar todas as funcionalidades (Perfil, Time, Ginásios de Kanto, Raids, PokéShop, Mercado e Clãs).

📌 *COMANDOS DE ATALHO RÁPIDO:*
• *${prefix}pk* ou *${prefix}perfil* ── Ver Perfil e Pokédex
• *${prefix}time* ── Seu Time Principal
• *${prefix}curar* ── Centro Pokémon (Recuperar HP/PP)
• *${prefix}box* ── Gerenciar Pokémon Guardados
• *${prefix}pk box ajuda* ── Filtros e ordenação da Box
• *${prefix}pk comparar [ID/nome] [ID/nome]* ── Comparar dois Pokémon
• *${prefix}pk statusbatalha* ── Estado da batalha de Ginásio/Liga
• *${prefix}pkfazenda* ── Fazenda Pokémon (Cultivo de Frutas/Bagas)
• *${prefix}pkpet* ── Cuidar e Equipar seu PokéPet (XP Passivo)
• *${prefix}shop* ── PokéShop (Bolas, Poções e Itens)
• *${prefix}ginasio* ── Desafiar os 8 Ginásios de Kanto
• *${prefix}raid* ── Participar de Raids Coletivas
• *${prefix}rankglobal* ── Ranking Global de ELO

⚔️ *INTERAÇÕES DIRETA COM JOGADORES:*
• *${prefix}batalhar @user* ── Duelo PvP em Tempo Real
• *${prefix}trocar @user* ── Propor Troca de Pokémon
• *${prefix}doar @user [moedas]* ── Doar PokéCoins
───────────────────────────────
💡 _Dica: Ganhe XP em batalhas de Ginásio, Selvagens e Raids para subir o nível dos seus Pokémon!_`;

    const interactiveButtons = [
        {
            name: 'single_select',
            buttonParamsJson: JSON.stringify({
                title: '📋 MENU DE NAVEGAÇÃO',
                sections: [
                    {
                        title: '👤 TREINADOR & TIME',
                        rows: [
                            { header: '📖 Tutorial', title: 'Tutorial Completo', description: 'Como jogar e guia completo de comandos', id: `${prefix}pktutorial` },
                            { header: '👤 Perfil', title: 'Perfil do Treinador', description: 'Estatísticas, Pokédex e Conquistas', id: `${prefix}pk` },
                            { header: '⚡ Time', title: 'Meu Time Pokémon', description: 'Ver Pokémon ativos, HP e XP', id: `${prefix}pktime` },
                            { header: '🏥 Cura', title: 'Centro Pokémon', description: 'Restaurar HP e PP de todo o time', id: `${prefix}pkcurar` },
                            { header: '📦 Box', title: 'Pokémon Storage Box', description: 'Gerenciar Pokémon guardados', id: `${prefix}pkbox` },
                            { header: '⚖️ Comparar', title: 'Comparar dois Pokémon', description: 'Confrontar atributos e IVs usando os IDs', id: `${prefix}pk comparar` },
                            { header: '🧬 Síntese', title: 'Síntese / Fusão Pokémon', description: 'Fundir Pokémon excedentes com proteção de espécie', id: `${prefix}pksintese` },
                            { header: '📖 Dex', title: 'Pokédex Regional', description: 'Consultar informações de espécies', id: `${prefix}pkdex` }
                        ]
                    },
                    {
                        title: '🌾 FAZENDA & POKÉPET',
                        rows: [
                            { header: '🌾 Fazenda', title: 'Fazenda Pokémon (PKFazenda)', description: 'Plantar sementes, regar, colher e vender produtos', id: `${prefix}pkfazenda` },
                            { header: '🐾 PokéPet', title: 'Sistema PokéPet (PKPet)', description: 'Equipar pet, alimentar, dar água e ganhar XP passivo', id: `${prefix}pkpet` }
                        ]
                    },
                    {
                        title: '🎯 CAPTURA & SPAWNS',
                        rows: [
                            { header: '🔴 Capturar', title: 'Menu de Captura', description: 'Pokébolas e taxas de captura', id: `${prefix}pkcapturar` },
                            { header: '🍓 Berries', title: 'Uso de Frutas', description: 'Aumentar taxa de captura com berries', id: `${prefix}pkberry` },
                            { header: '🌿 Bioma', title: 'Bioma do Grupo', description: 'Ver Pokémon que aparecem no grupo', id: `${prefix}pkbioma` }
                        ]
                    },
                    {
                        title: '⚔️ BATALHAS & INTERAÇÕES PVP / PVE',
                        rows: [
                            { header: '⚔️ Batalha PvP', title: 'Desafiar Treinador (@user)', description: 'Batalhar contra outro jogador com !desafiar @user', id: `${prefix}pkbatalhar` },
                            { header: '🥊 Batalha NPC', title: 'Batalha Contra NPC (PvE)', description: 'Desafiar Treinadores NPCs (Dificuldades Épica e Lendária)', id: `${prefix}pknpc` },
                            { header: '🤝 Trocar', title: 'Trocar Pokémon (@user)', description: 'Propor trocas de Pokémon com !trocar @user', id: `${prefix}pktrocar` },
                            { header: '🎁 Doar', title: 'Doar PokéCoins (@user)', description: 'Transferir moedas para outro jogador', id: `${prefix}pkdoar` },
                            { header: '🏟️ Ginásios', title: 'Líderes de Ginásio', description: 'Enfrentar os 8 Ginásios de Kanto', id: `${prefix}pkginasio` },
                            { header: '📊 Status', title: 'Status da Batalha Atual', description: 'HP, PP, efeitos e sobreviventes do Ginásio/Liga', id: `${prefix}pk statusbatalha` },
                            { header: '🎖️ Badges', title: 'Coleção de Insígnias', description: 'Ver suas insígnias conquistadas', id: `${prefix}pkbadges` },
                            { header: '🚨 Raids', title: 'Raids Coletivas', description: 'Batalhas cooperativas de Boss', id: `${prefix}pkraid` },
                            { header: '🏆 Ranked', title: 'Liga Ranqueada', description: 'Elos Pokémon, RP e time competitivo', id: `${prefix}menurank` }
                        ]
                    },
                    {
                        title: '💰 ECONOMIA & MERCADO',
                        rows: [
                            { header: '🏪 PokéShop', title: 'Loja Pokémon', description: 'Comprar Pokébolas, Poções e itens', id: `${prefix}pkshop` },
                            { header: '🎒 Inventário', title: 'Seu Inventário', description: 'Ver itens guardados', id: `${prefix}pkinv` },
                            { header: '🎁 Daily Gift', title: 'Recompensa Diária', description: 'Resgatar PokéCoins e XP grátis', id: `${prefix}pkdaily` },
                            { header: '📦 Lootboxes', title: 'Caixas de Suprimentos', description: 'Abrir caixas de prêmios', id: `${prefix}pklootbox` },
                            { header: '🏪 Mercado', title: 'Mercado de Trocas', description: 'Comprar e vender Pokémon com jogadores', id: `${prefix}pkmercado` }
                        ]
                    },
                    {
                        title: '🏰 SOCIAL & CONQUISTAS',
                        rows: [
                            { header: '🏆 Ranking Global', title: 'Ranking Global ELO', description: 'Classificação global dos melhores treinadores', id: `${prefix}pk rankglobal` },
                            { header: '🏰 Clã', title: 'Sistema de Clãs', description: 'Ver seu clã e ranking de clãs', id: `${prefix}pkclan` },
                            { header: '📋 Missões', title: 'Missões Diárias', description: 'Cumprir missões e receber bônus', id: `${prefix}pkmissoes` },
                            { header: '🏆 Conquistas', title: 'Galeria de Troféus', description: 'Ver suas conquistas alcançadas', id: `${prefix}pkconquistas` }
                        ]
                    },
                    {
                        title: '⚙️ ADMIN & CONTROLE',
                        rows: [
                            { header: '⚡ ModoPoke', title: 'Ativar / Desligar Modo Pokémon', description: 'Ativar ou desativar o spawn de Pokémon no grupo', id: `${prefix}modopoke` }
                        ]
                    }
                ]
            })
        },
        ...(officialGroupUrl ? [{name:'cta_url',buttonParamsJson:JSON.stringify({display_text:'💬 GRUPO OFICIAL',url:officialGroupUrl,merchant_url:officialGroupUrl})}] : [{name:'quick_reply',buttonParamsJson:JSON.stringify({display_text:'TENTAR CONVITE NOVAMENTE',id:prefix+'menupk'})}]),
        {name:'quick_reply',buttonParamsJson:JSON.stringify({display_text:'🏆 RANQUEADA',id:prefix+'menurank'})},
        {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({ display_text: '📖 TUTORIAL', id: `${prefix}pktutorial` })
        },
        {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({ display_text: '🏆 RANKING GLOBAL', id: `${prefix}pk rankglobal` })
        },
        {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({ display_text: '🏥 CURAR TIME', id: `${prefix}pkcurar` })
        }
    ];

    return {
        text,
        footer: '⚡ MMORPG Pokémon • Painel Interativo por Botões',
        interactiveButtons
    };
}

