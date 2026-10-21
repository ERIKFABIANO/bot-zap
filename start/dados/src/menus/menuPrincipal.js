import { getSystemSetting } from '../funcs/pokemon/core/database.js';

export default async function menuPrincipal(prefix, botName = "MeuBot", userName = "Usuário", customDesign = {}) {
    let officialGroupUrl = 'https://chat.whatsapp.com/FrH9H5CgJI3LjF6ldQot0d?mode=gi_t';
    try {
        officialGroupUrl = getSystemSetting('main_group_url', officialGroupUrl);
    } catch (e) {}

    const header = customDesign.header || `╭┈⊰ 🌸 『 *${botName}* 』\n┊Olá, #user#!\n╰─┈┈┈┈┈◜❁◞┈┈┈┈┈─╯`;
    const formattedHeader = header.replace(/#user#/g, userName);
    
    return {
        text: formattedHeader + '\n\n🔘 *Selecione uma opção abaixo:*',
        footer: 'Escolha uma opção para ver os menus',
        interactiveButtons: [
            {
                name: 'single_select',
                buttonParamsJson: JSON.stringify({
                    title: '📋 Ver menus',
                    sections: [
                        {
                            title: '📚 AJUDA & TUTORIAIS',
                            rows: [
                                { header: '📖 Tutorial', title: 'Central de Tutoriais', description: 'Aprenda a usar todos os meus comandos', id: `${prefix}tutorial` }
                            ]
                        },
                        {
                            title: '🤖 Inteligência Artificial',
                            rows: [
                                { header: '🤖 Menu IA', title: 'Chatbots & Geração', description: 'IA conversacional, texto e imagem', id: `${prefix}menuia` }
                            ]
                        },
                        {
                            title: '📥 Downloads & Pesquisas',
                            rows: [
                                { header: '📥 Menu Downloads', title: 'Baixar & Pesquisar', description: 'Músicas, vídeos, redes sociais', id: `${prefix}menudown` }
                            ]
                        },
                        {
                            title: '💘 Tinder & Relacionamentos',
                            rows: [
                                { header: '💘 Menu Tinder', title: 'Perfis & Matches', description: 'Criar perfil, seguir e dar match', id: `${prefix}menutinder` }
                            ]
                        },
                        {
                            title: '🎮 Mobile Legends',
                            rows: [
                                { header: '🎮 Menu MLBB', title: 'Perfis, Builds e Times', description: 'Comandos de Mobile Legends', id: `${prefix}menumlbb` }
                            ]
                        },
                        {
                            title: '🎮 Diversão & Entretenimento',
                            rows: [
                                { header: '🎮 Menu Diversão', title: 'Jogos & Interações', description: 'Jogos, rankings, ships e diversão', id: `${prefix}menubn` },
                                { header: '🍿 SuperFlix', title: 'Menu Entretenimento', description: 'Filmes, Séries, Animes e Lançamentos HD', id: `${prefix}menuentretenimento` }
                            ]
                        },
                        {
                            title: '🎨 Criação & Design',
                            rows: [
                                { header: '🎨 Menu Stickers', title: 'Figurinhas & Stickers', description: 'Criar e personalizar figurinhas', id: `${prefix}menufig` },
                                { header: '✨ Alteradores', title: 'Efeitos & Modificações', description: 'Texto, imagens e transformações', id: `${prefix}alteradores` }
                            ]
                        },
                        {
                            title: '🛠️ Ferramentas & Utilitários',
                            rows: [
                                { header: '🛠️ Menu Ferramentas', title: 'Utilitários & Ajudas', description: 'Tradução, QR codes, links e mais', id: `${prefix}ferramentas` }
                            ]
                        },
                        {
                            title: '👥 Comandos Gerais',
                            rows: [
                                { header: '👥 Menu Membros', title: 'Comandos Para Todos', description: 'Perfil, status, configurações', id: `${prefix}menumemb` }
                            ]
                        },
                        {
                            title: '💰 Economia & RPG',
                            rows: [
                                { header: '⚔️ Menu RPG', title: 'Aventuras & Lutas', description: 'Caçar, explorar, batalhar', id: `${prefix}menurpg` },
                                { header: '🎮 Menu Pokémon', title: 'MMORPG Pokémon', description: 'Captura, Pokédex, batalhas, raids e mercado Pokémon', id: `${prefix}menupokemon` }
                            ]
                        },
                        {
                            title: '👑 Administração & Dono',
                            rows: [
                                { header: '👑 Menu Admin', title: 'Gestão de Grupo', description: 'Moderação e controle do grupo', id: `${prefix}menuadm` },
                                { header: '🔧 Menu Dono', title: 'Controle Total', description: 'Configurações avançadas do bot', id: `${prefix}menudono` },
                                { header: '🌟 Menu VIP', title: 'Comandos Exclusivos', description: 'Funções para usuários VIP', id: `${prefix}menuvip` }
                            ]
                        }
                    ]
                })
            },
            {
                name: 'cta_url',
                buttonParamsJson: JSON.stringify({
                    display_text: 'Grupo oficial',
                    url: officialGroupUrl,
                    merchant_url: officialGroupUrl
                })
            }
        ]
    };
}
