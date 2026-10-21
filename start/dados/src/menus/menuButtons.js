import { getSystemSetting } from '../funcs/pokemon/core/database.js';

/**
 * menuButtons.js
 * Retorna os payloads para o menu interativo com botões e lista de seleção.
 * Utiliza interactiveMessage com nativeFlowMessage (suportado pelo whaileys 6.x).
 */

/**
 * Gera o payload da mensagem interativa com botões do menu principal.
 * @param {string} prefix - Prefixo dos comandos do bot (ex: '!')
 * @param {string} botName - Nome do bot
 * @param {string} userName - Nome do usuário
 * @param {string} menuText - Texto completo do menu gerado por menu.js
 * @param {object} mediaOptions - Opções de mídia (imageMessage ou videoMessage)
 * @returns {object} Conteúdo para a propriedade 'interactiveMessage'
 */
export function buildMenuButtonsPayload(prefix, botName = 'MeuBot', userName = 'Usuário', menuText = '', mediaOptions = {}) {
    let officialGroupUrl = 'https://chat.whatsapp.com/Jm00W9sOSH9C82PB78krRO?mode=gi_t';
    try {
        officialGroupUrl = getSystemSetting('main_group_url', officialGroupUrl);
    } catch (e) {}

    const bodyText = menuText || `Olá, ${userName}! Escolha uma opção abaixo:`;

    const interactiveHeader = {
        title: botName,
        hasMediaAttachment: !!(mediaOptions.imageMessage || mediaOptions.videoMessage)
    };

    if (mediaOptions.imageMessage) interactiveHeader.imageMessage = mediaOptions.imageMessage;
    if (mediaOptions.videoMessage) interactiveHeader.videoMessage = mediaOptions.videoMessage;

    return {
        interactiveMessage: {
            body: { text: bodyText },
            footer: { text: `✨ ${botName} — Menu Interativo` },
            header: interactiveHeader,
            nativeFlowMessage: {
                messageVersion: 1,
                buttons: [
                    {
                        name: 'single_select',
                        buttonParamsJson: JSON.stringify({
                            title: '📋 Ver Menus',
                            sections: buildMenuSections(prefix)
                        })
                    },
                    {
                        name: 'cta_url',
                        buttonParamsJson: JSON.stringify({
                            display_text: '👥 Grupo Oficial',
                            url: officialGroupUrl,
                            merchant_url: officialGroupUrl
                        })
                    }
                ]
            }
        }
    };
}

/**
 * Gera o payload da lista de seleção de menus (single_select standalone).
 * @param {string} prefix - Prefixo dos comandos
 * @param {string} botName - Nome do bot
 * @param {string} userName - Nome do usuário
 * @returns {object} Payload para nazu.sendMessage com interactiveMessage
 */
export function buildMenuListPayload(prefix, botName = 'MeuBot', userName = 'Usuário') {
    return {
        interactiveMessage: {
            body: { text: '📋 *Selecione uma categoria de comandos:*' },
            footer: { text: `${botName} — Menu Interativo` },
            header: {
                title: '🌸 Menu Principal',
                hasMediaAttachment: false
            },
            nativeFlowMessage: {
                messageVersion: 1,
                buttons: [
                    {
                        name: 'single_select',
                        buttonParamsJson: JSON.stringify({
                            title: '📋 Categorias',
                            sections: buildMenuSections(prefix)
                        })
                    }
                ]
            }
        }
    };
}

/**
 * Constrói as seções da lista de seleção com todas as categorias de menu.
 * @param {string} prefix - Prefixo dos comandos
 * @returns {Array} Array de seções para o single_select
 */
export function buildMenuSections(prefix) {
    return [
        {
            title: '🤖 Inteligência Artificial',
            rows: [
                {
                    header: '🤖 Menu IA',
                    title: 'Chatbots & Geração',
                    description: 'IA conversacional, texto e imagem',
                    id: `${prefix}menuia`
                }
            ]
        },
        {
            title: '📥 Downloads & Pesquisas',
            rows: [
                {
                    header: '📥 Menu Downloads',
                    title: 'Baixar & Pesquisar',
                    description: 'Músicas, vídeos, redes sociais',
                    id: `${prefix}menudown`
                }
            ]
        },
        {
            title: '🎮 Diversão & Entretenimento',
            rows: [
                {
                    header: '🎮 Menu Diversão',
                    title: 'Jogos & Interações',
                    description: 'Jogos, rankings, ships e diversão',
                    id: `${prefix}menubn`
                }
            ]
        },
        {
            title: '💘 Tinder & Relacionamentos',
            rows: [
                {
                    header: '💘 Menu Tinder',
                    title: 'Perfis & Matches',
                    description: 'Criar perfil, seguir e dar match',
                    id: `${prefix}menutinder`
                }
            ]
        },
        {
            title: '🎮 Mobile Legends',
            rows: [
                {
                    header: '🎮 Menu MLBB',
                    title: 'Perfis, Builds e Times',
                    description: 'Comandos de Mobile Legends',
                    id: `${prefix}menumlbb`
                }
            ]
        },
        {
            title: '🎨 Criação & Design',
            rows: [
                {
                    header: '🎨 Menu Stickers',
                    title: 'Figurinhas & Stickers',
                    description: 'Criar e personalizar figurinhas',
                    id: `${prefix}menufig`
                },
                {
                    header: '✨ Alteradores',
                    title: 'Efeitos & Modificações',
                    description: 'Texto, imagens e transformações',
                    id: `${prefix}alteradores`
                }
            ]
        },
        {
            title: '🛠️ Ferramentas & Utilitários',
            rows: [
                {
                    header: '🛠️ Menu Ferramentas',
                    title: 'Utilitários & Ajudas',
                    description: 'Tradução, QR codes, links e mais',
                    id: `${prefix}ferramentas`
                }
            ]
        },
        {
            title: '👥 Comandos Gerais',
            rows: [
                {
                    header: '👥 Menu Membros',
                    title: 'Comandos Para Todos',
                    description: 'Perfil, status, configurações',
                    id: `${prefix}menumemb`
                }
            ]
        },
        {
            title: '⚔️ RPG & Aventura',
            rows: [
                {
                    header: '⚔️ Menu RPG',
                    title: 'Aventura & Batalhas',
                    description: 'Quests, batalhas e progressão',
                    id: `${prefix}menurpg`
                }
            ]
        },
        {
            title: '💎 VIP & Premium',
            rows: [
                {
                    header: '💎 Menu VIP',
                    title: 'Comandos Exclusivos',
                    description: 'Recursos premium e exclusivos',
                    id: `${prefix}menuvip`
                }
            ]
        },
        {
            title: '👑 Administração & Dono',
            rows: [
                {
                    header: '👑 Menu Admin',
                    title: 'Gestão de Grupo',
                    description: 'Moderação e controle do grupo',
                    id: `${prefix}menuadm`
                },
                {
                    header: '🔧 Menu Dono',
                    title: 'Controle Total',
                    description: 'Configurações avançadas do bot',
                    id: `${prefix}menudono`
                }
            ]
        }
    ];
}

export default { buildMenuButtonsPayload, buildMenuListPayload, buildMenuSections };
