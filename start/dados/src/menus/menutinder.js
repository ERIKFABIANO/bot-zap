/**
 * menutinder.js
 * Menu Interativo do Tinder do Grupo por Botões e Seções.
 */

export default async function menutinder(prefix, botName = "MeuBot", userName = "Usuário", customDesign = {}) {
    const header = (typeof customDesign === 'object' && customDesign.header)
        ? customDesign.header
        : `╭┈⊰ 💘 『 *TINDER DO GRUPO* 』 💘\n┊ 👤 Usuário: *#user#*\n┊ 🤖 Bot: *#botname#*\n╰─┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈─╯`;

    const formattedHeader = header
        .replace(/#user#/g, userName)
        .replace(/#botname#/g, botName);

    const text = `${formattedHeader}

💘 *BEM-VINDO AO TINDER DO GRUPO!* 💕
───────────────────────────────
🎮 *Navegue no Painel Interativo:*
Toque no botão *💘 MENU TINDER* abaixo para criar/gerenciar seu perfil, buscar crushes, dar match e ver o ranking dos mais populares!

📌 *COMANDOS DE ATALHO RÁPIDO:*
• *${prefix}perfil criar* ── Criar seu Perfil no Tinder
• *${prefix}perfil ver* ── Visualizar seu Perfil Atual
• *${prefix}meusmatches* ── Ver seus Matches e Combinações
• *${prefix}toptinder* ── Ranking dos Perfis mais Populares
• *${prefix}seguir @user* ── Dar Crush / Seguir Alguém
• *${prefix}pararseguir @user* ── Deixar de Seguir Alguém
• *${prefix}perfil ver 1* ── Ver o Perfil TOP 1 do Grupo

───────────────────────────────
💡 _Dica: Responda a uma mensagem de alguém com !seguir para dar um Crush imediato!_`;

    const interactiveButtons = [
        {
            name: 'single_select',
            buttonParamsJson: JSON.stringify({
                title: '💘 MENU TINDER',
                sections: [
                    {
                        title: '👤 PERFIL & CADASTRO',
                        rows: [
                            { header: '✨ Criar Perfil', title: 'Criar Perfil Tinder', description: 'Cadastrar seu perfil no Tinder do grupo', id: `${prefix}perfil criar` },
                            { header: '👤 Meu Perfil', title: 'Ver Meu Perfil', description: 'Visualizar suas fotos, bio e curtidas', id: `${prefix}perfil ver` },
                            { header: '🗑️ Excluir', title: 'Excluir Meu Perfil', description: 'Remover permanentemente seu cadastro', id: `${prefix}perfil excluir` }
                        ]
                    },
                    {
                        title: '✏️ EDITAR SEU PERFIL',
                        rows: [
                            { header: '✏️ Editar Nome', title: 'Alterar Nome', description: 'Atualizar seu nome de exibição', id: `${prefix}ajuda_perfilnome` },
                            { header: '🎂 Editar Idade', title: 'Alterar Idade', description: 'Atualizar sua idade no perfil', id: `${prefix}ajuda_perfilidade` },
                            { header: '📍 Editar Cidade', title: 'Alterar Cidade', description: 'Atualizar sua localização/cidade', id: `${prefix}ajuda_perfilcidade` },
                            { header: '📝 Editar Bio', title: 'Alterar Biografia', description: 'Escrever uma descrição sobre você', id: `${prefix}ajuda_perfilbio` },
                            { header: '💍 Editar Status', title: 'Alterar Status', description: 'Atualizar seu status de relacionamento', id: `${prefix}ajuda_perfilstatus` },
                            { header: '🖼️ Editar Foto', title: 'Mudar Foto do Perfil', description: 'Enviar ou responder uma imagem', id: `${prefix}ajuda_perfilfoto` }
                        ]
                    },
                    {
                        title: '💞 INTERAÇÕES & MATCHES',
                        rows: [
                            { header: '💘 Dar Crush', title: 'Seguir (@user)', description: 'Seguir ou dar match com !seguir @user', id: `${prefix}ajuda_seguir` },
                            { header: '💔 Remover Crush', title: 'Parar de Seguir (@user)', description: 'Remover crush com !pararseguir @user', id: `${prefix}ajuda_pararseguir` },
                            { header: '🔥 Matches', title: 'Meus Matches', description: 'Ver conexões com matches mútuos', id: `${prefix}meusmatches` }
                        ]
                    },
                    {
                        title: '🏆 RANKING & COMBINAÇÕES',
                        rows: [
                            { header: '🏆 Top Tinder', title: 'Ranking de Populares', description: 'Lista dos mais seguidos do grupo', id: `${prefix}toptinder` },
                            { header: '🥇 Top 1', title: 'Perfil TOP 1', description: 'Ver o perfil do 1º colocado', id: `${prefix}perfil ver 1` },
                            { header: '🥈 Top 2', title: 'Perfil TOP 2', description: 'Ver o perfil do 2º colocado', id: `${prefix}perfil ver 2` }
                        ]
                    },
                    {
                        title: '🔧 ADMIN TINDER (DONO)',
                        rows: [
                            { header: '🔄 Resetar Tudo', title: 'Resetar Tinder', description: 'Zerar banco de dados do Tinder (Dono)', id: `${prefix}resetartinder confirmar` },
                            { header: '🚫 Remover Perfil', title: 'Remover Perfil (@user)', description: 'Excluir perfil de um membro específico', id: `${prefix}ajuda_removerperfil` }
                        ]
                    }
                ]
            })
        },
        {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({ display_text: '👤 MEU PERFIL', id: `${prefix}perfil ver` })
        },
        {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({ display_text: '💞 MEUS MATCHES', id: `${prefix}meusmatches` })
        },
        {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({ display_text: '🏆 TOP TINDER', id: `${prefix}toptinder` })
        },
        {
            name: 'quick_reply',
            buttonParamsJson: JSON.stringify({ display_text: '📋 MENU PRINCIPAL', id: `${prefix}menu` })
        }
    ];

    return {
        text,
        footer: '💘 Tinder do Grupo • Painel Interativo por Botões',
        interactiveButtons
    };
}

