import { prepareWAMessageMedia } from 'whaileys'
import { createCanvas } from 'canvas'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
// Importar funções necessárias do helpers.js para normalização de IDs
import { normalizeUserId, buildUserId, isValidJid, isValidLid, idsMatch, idInArray } from '../utils/helpers.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const caminhoPerfis = path.join(__dirname, '../../database/tinder.json')
const pastaFotos = path.join(__dirname, '../../midias/tinder')

// Garante que a pasta de fotos existe
if (!fs.existsSync(pastaFotos)) {
    fs.mkdirSync(pastaFotos, { recursive: true })
}

/**
 * Carrega os perfis do banco de dados JSON e inicializa campos ausentes
 */
function carregarPerfis() {
    if (!fs.existsSync(caminhoPerfis)) {
        fs.writeFileSync(caminhoPerfis, JSON.stringify({}))
    }

    try {
        const perfis = JSON.parse(fs.readFileSync(caminhoPerfis, 'utf-8'))

        Object.values(perfis).forEach(p => {
            if (!p.seguidores) p.seguidores = []
            if (!p.seguindo) p.seguindo = []
            if (!p.matches) p.matches = []
            if (!p.curtidas) p.curtidas = []
            if (!p.bloqueados) p.bloqueados = []
            if (p.totalSeguidores === undefined) p.totalSeguidores = p.seguidores.length
            if (p.totalSeguindo === undefined) p.totalSeguindo = p.seguindo.length
        })

        return perfis
    } catch (error) {
        console.error('Erro ao carregar perfis do Tinder:', error)
        return {}
    }
}

/**
 * Salva os perfis no banco de dados JSON de forma atômica
 */
function salvarPerfis(perfis) {
    try {
        const tempPath = caminhoPerfis + '.tmp'
        fs.writeFileSync(tempPath, JSON.stringify(perfis, null, 2), 'utf-8')
        fs.renameSync(tempPath, caminhoPerfis)
    } catch (error) {
        console.error('Erro ao salvar perfis do Tinder:', error)
    }
}

/**
 * Calcula a posição de um usuário no ranking de seguidores
 */
function calcularRanking(perfis, id) {
    const lista = Object.values(perfis)
    lista.sort((a, b) => b.totalSeguidores - a.totalSeguidores)
    const pos = lista.findIndex(p => idsMatch(p.id, id))
    return pos === -1 ? null : pos + 1
}

/**
 * Encontra um perfil no banco usando comparação tolerante de IDs (idsMatch)
 */
function encontrarPerfil(perfis, id) {
    if (!id) return null
    // Tenta acesso direto primeiro (mais rápido)
    if (perfis[id]) return { chave: id, perfil: perfis[id] }
    // Fallback: busca por idsMatch (tolerante a JID/LID/sufixos)
    for (const [chave, perfil] of Object.entries(perfis)) {
        if (idsMatch(chave, id)) return { chave, perfil }
    }
    return null
}

/**
 * Formata o perfil como texto rico para exibição
 */
function formatarPerfil(perfil, ranking) {
    const estrelas = perfil.totalSeguidores >= 10 ? '⭐⭐⭐' :
                     perfil.totalSeguidores >= 5  ? '⭐⭐' :
                     perfil.totalSeguidores >= 1  ? '⭐' : ''

    const statusEmoji = {
        'solteiro': '💚 Solteiro(a)',
        'solteira': '💚 Solteiro(a)',
        'casado': '💍 Casado(a)',
        'casada': '💍 Casado(a)',
        'namorando': '❤️ Namorando',
        'complicado': '💛 É complicado',
        'talvez': '🤔 Talvez',
    }

    const statusFormatado = statusEmoji[perfil.status?.toLowerCase()] || (perfil.status ? `💬 ${perfil.status}` : '❔ Não definido')

    return `💘 *PERFIL TINDER* ${estrelas}\n\n` +
           `👤 *Nome:* ${perfil.nome || 'Não definido'}\n` +
           `🎂 *Idade:* ${perfil.idade ? perfil.idade + ' anos' : 'Não definida'}\n` +
           `📍 *Cidade:* ${perfil.cidade || 'Não definida'}\n` +
           `💍 *Status:* ${statusFormatado}\n\n` +
           `📖 *Bio:* ${perfil.bio || 'Sem bio definida.'}\n\n` +
           `────────────\n` +
           `❤️ *Seguidores:* ${perfil.totalSeguidores}\n` +
           `➡ *Seguindo:* ${perfil.totalSeguindo}\n` +
           `💘 *Matches:* ${perfil.matches.length}\n` +
           `🏆 *Ranking:* ${ranking ? 'TOP ' + ranking : 'N/A'}`
}

/**
 * Função principal do comando !perfil
 */
async function perfilT(nazu, info, sender, args, downloadContentFromMessage, config = {}) {
    const perfis = carregarPerfis()
    const acao = args[0]?.toLowerCase()

    if (!acao) {
        return nazu.sendMessage(info.key.remoteJid, {
            text: "📖 *Comandos do Tinder:*\n\n" +
                  "• !perfil criar\n" +
                  "• !perfil editar nome|idade|cidade|bio|status|foto\n" +
                  "• !perfil ver [@menção | número | ranking]\n" +
                  "• !perfil excluir"
        }, { quoted: info })
    }

    // --- CRIAR PERFIL ---
    if (acao === 'criar') {
        const jaExiste = encontrarPerfil(perfis, sender)
        if (jaExiste) {
            return nazu.sendMessage(info.key.remoteJid, { text: "❌ Você já possui um perfil criado." }, { quoted: info })
        }

        perfis[sender] = {
            id: sender,
            nome: "",
            idade: null,
            cidade: "",
            bio: "",
            status: "",
            foto: "",
            seguidores: [],
            seguindo: [],
            matches: [],
            curtidas: [],
            bloqueados: [],
            totalSeguidores: 0,
            totalSeguindo: 0,
            dataCriacao: Date.now()
        }

        salvarPerfis(perfis)
        return nazu.sendMessage(info.key.remoteJid, { text: "💘 *Perfil criado com sucesso!*\nUse `!perfil editar` para completar seus dados." }, { quoted: info })
    }

    // --- EDITAR PERFIL ---
    if (acao === 'editar') {
        const resultado = encontrarPerfil(perfis, sender)
        if (!resultado) {
            return nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não possui perfil. Crie um com `!perfil criar`." }, { quoted: info })
        }

        const campo = args[1]?.toLowerCase()
        const valor = args.slice(2).join(" ")

        if (!campo) {
            return nazu.sendMessage(info.key.remoteJid, {
                text: "📝 *Como editar seu perfil:*\n\n" +
                      "!perfil editar nome [seu nome]\n" +
                      "!perfil editar idade [sua idade]\n" +
                      "!perfil editar cidade [sua cidade]\n" +
                      "!perfil editar bio [sua bio]\n" +
                      "!perfil editar status [seu status]\n" +
                      "!perfil editar foto (responda a uma imagem)"
            }, { quoted: info })
        }

        if (campo === 'foto') {
            // Aceita tanto imagem citada quanto imagem enviada diretamente
            const quotedMsg = info.message?.extendedTextMessage?.contextInfo?.quotedMessage
            const directImage = info.message?.imageMessage

            const imageMsg = quotedMsg?.imageMessage || directImage

            if (!imageMsg) {
                return nazu.sendMessage(info.key.remoteJid, { text: "❌ Responda a uma imagem ou envie uma imagem com o comando para defini-la como sua foto de perfil." }, { quoted: info })
            }

            try {
                const stream = await downloadContentFromMessage(imageMsg, 'image')
                let buffer = Buffer.from([])
                for await (const chunk of stream) {
                    buffer = Buffer.concat([buffer, chunk])
                }

                const caminhoFoto = path.join(pastaFotos, `${sender.split('@')[0]}.jpg`)
                fs.writeFileSync(caminhoFoto, buffer)

                perfis[resultado.chave].foto = caminhoFoto
                salvarPerfis(perfis)
                return nazu.sendMessage(info.key.remoteJid, { text: "📸 *Foto de perfil atualizada!*" }, { quoted: info })
            } catch (err) {
                console.error('Erro ao salvar foto do Tinder:', err)
                return nazu.sendMessage(info.key.remoteJid, { text: "❌ Falha ao processar a imagem." }, { quoted: info })
            }
        }

        if (!valor) {
            return nazu.sendMessage(info.key.remoteJid, { text: "❌ Informe o novo valor para o campo." }, { quoted: info })
        }

        switch (campo) {
            case 'nome':
                if (valor.length > 30) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Nome muito longo (máximo 30 caracteres)." }, { quoted: info })
                perfis[resultado.chave].nome = valor
                break
            case 'idade':
                const idadeNum = parseInt(valor)
                if (isNaN(idadeNum) || idadeNum < 18 || idadeNum > 100) return nazu.sendMessage(info.key.remoteJid, { text: "🔞 *ACESSO RESTRITO (SÓ +18):* O Tinder do grupo é exclusivo para maiores de 18 anos! Por favor, informe uma idade igual ou superior a 18 anos." }, { quoted: info })
                perfis[resultado.chave].idade = idadeNum
                break
            case 'cidade':
                if (valor.length > 50) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Cidade muito longa (máximo 50 caracteres)." }, { quoted: info })
                perfis[resultado.chave].cidade = valor
                break
            case 'bio':
                if (valor.length > 150) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Bio muito longa (máximo 150 caracteres)." }, { quoted: info })
                perfis[resultado.chave].bio = valor
                break
            case 'status':
                if (valor.length > 50) return nazu.sendMessage(info.key.remoteJid, { text: "❌ Status muito longo (máximo 50 caracteres)." }, { quoted: info })
                perfis[resultado.chave].status = valor
                break
            default:
                return nazu.sendMessage(info.key.remoteJid, { text: "❌ Campo inválido. Use: nome, idade, cidade, bio, status ou foto." }, { quoted: info })
        }

        salvarPerfis(perfis)
        return nazu.sendMessage(info.key.remoteJid, { text: "✅ *Campo atualizado com sucesso!*" }, { quoted: info })
    }

    // --- VISUALIZAR PERFIL ---
    if (acao === 'ver') {
        let alvo = sender
        let targetFound = false

        // 1. Prioridade: Resposta a uma mensagem
        const quotedParticipant = info.message?.extendedTextMessage?.contextInfo?.participant
        if (quotedParticipant) {
            alvo = quotedParticipant
            targetFound = true
        }

        // 2. Prioridade: Menção (@usuario)
        if (!targetFound) {
            const mentioned = info.message?.extendedTextMessage?.contextInfo?.mentionedJid
            if (mentioned && mentioned.length > 0) {
                alvo = mentioned[0]
                targetFound = true
            }
        }

        // 3. Prioridade: Número de telefone ou Posição no Ranking
        if (!targetFound && args[1]) {
            const arg = args[1].trim()

            // Se for um número pequeno (provável ranking)
            if (!isNaN(arg) && arg.length <= 3) {
                const lista = Object.values(perfis).sort((a, b) => b.totalSeguidores - a.totalSeguidores)
                const pos = parseInt(arg) - 1
                if (lista[pos]) {
                    alvo = lista[pos].id
                    targetFound = true
                } else {
                    return nazu.sendMessage(info.key.remoteJid, { text: `❌ Não há ninguém na posição ${arg} do ranking.` }, { quoted: info })
                }
            }
            // Se for um número longo (provável telefone)
            else if (!isNaN(arg.replace(/[^\d]/g, '')) && arg.replace(/[^\d]/g, '').length >= 10) {
                const cleanNumber = arg.replace(/[^\d]/g, '')
                alvo = buildUserId(cleanNumber, config)
                targetFound = true
            }
        }

        // Normaliza o ID para LID
        alvo = await normalizeUserId(nazu, alvo)

        const resultado = encontrarPerfil(perfis, alvo)
        if (!resultado) {
            const isSelf = idsMatch(alvo, sender)
            return nazu.sendMessage(info.key.remoteJid, {
                text: isSelf ? "❌ Você ainda não tem um perfil. Crie um com `!perfil criar`." : "❌ Este usuário não possui um perfil no Tinder."
            }, { quoted: info })
        }

        const perfil = resultado.perfil
        const ranking = calcularRanking(perfis, resultado.chave)
        const texto = formatarPerfil(perfil, ranking)

        if (perfil.foto && fs.existsSync(perfil.foto)) {
            return nazu.sendMessage(info.key.remoteJid, {
                image: fs.readFileSync(perfil.foto),
                caption: texto,
                mentions: [resultado.chave]
            }, { quoted: info })
        }

        return nazu.sendMessage(info.key.remoteJid, { text: texto, mentions: [resultado.chave] }, { quoted: info })
    }

    // --- EXCLUIR PERFIL ---
    if (acao === 'excluir') {
        const resultado = encontrarPerfil(perfis, sender)
        if (!resultado) {
            return nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não possui um perfil para excluir." }, { quoted: info })
        }

        // Remove o sender das listas de outros usuários
        for (const [chave, p] of Object.entries(perfis)) {
            if (chave === resultado.chave) continue
            p.seguidores = p.seguidores.filter(id => !idsMatch(id, sender))
            p.seguindo = p.seguindo.filter(id => !idsMatch(id, sender))
            p.matches = p.matches.filter(id => !idsMatch(id, sender))
            p.totalSeguidores = p.seguidores.length
            p.totalSeguindo = p.seguindo.length
        }

        // Remove foto se existir
        if (resultado.perfil.foto && fs.existsSync(resultado.perfil.foto)) {
            try { fs.unlinkSync(resultado.perfil.foto) } catch (e) {}
        }

        delete perfis[resultado.chave]
        salvarPerfis(perfis)
        return nazu.sendMessage(info.key.remoteJid, { text: "🗑️ *Perfil excluído com sucesso.*" }, { quoted: info })
    }

    return nazu.sendMessage(info.key.remoteJid, {
        text: "❓ Ação inválida. Use: criar, editar, ver ou excluir."
    }, { quoted: info })
}

/**
 * Função para seguir um usuário e gerar match
 * Suporta: @menção, resposta a mensagem
 */
async function seguirT(nazu, info, sender) {
    const perfis = carregarPerfis()

    // Verifica se o sender tem perfil
    const senderResult = encontrarPerfil(perfis, sender)
    if (!senderResult) {
        return nazu.sendMessage(info.key.remoteJid, { text: "❌ Crie um perfil primeiro com `!perfil criar`." }, { quoted: info })
    }

    // Resolve o alvo: menção tem prioridade, depois resposta a mensagem
    const mentioned = info.message?.extendedTextMessage?.contextInfo?.mentionedJid
    const quoted = info.message?.extendedTextMessage?.contextInfo?.participant

    let alvo = null
    if (mentioned && mentioned.length > 0) {
        alvo = mentioned[0]
    } else if (quoted) {
        alvo = quoted
    }

    if (!alvo) {
        return nazu.sendMessage(info.key.remoteJid, {
            text: "❌ Marque alguém com @menção ou responda a uma mensagem para seguir.\n\n💡 *Exemplo:* !seguir @usuario"
        }, { quoted: info })
    }

    // Normaliza o ID do alvo para LID
    alvo = await normalizeUserId(nazu, alvo)

    // Verifica se está tentando seguir a si mesmo
    if (idsMatch(alvo, sender)) {
        return nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não pode seguir a si mesmo." }, { quoted: info })
    }

    // Verifica se o alvo tem perfil
    const alvoResult = encontrarPerfil(perfis, alvo)
    if (!alvoResult) {
        return nazu.sendMessage(info.key.remoteJid, { text: "❌ Este usuário não possui um perfil no Tinder." }, { quoted: info })
    }

    const senderChave = senderResult.chave
    const alvoChave = alvoResult.chave

    // Verifica se já segue usando idInArray para comparação tolerante
    if (idInArray(alvoChave, perfis[senderChave].seguindo)) {
        return nazu.sendMessage(info.key.remoteJid, { text: "❌ Você já segue esta pessoa." }, { quoted: info })
    }

    // Adiciona o relacionamento
    perfis[senderChave].seguindo.push(alvoChave)
    perfis[alvoChave].seguidores.push(senderChave)
    perfis[senderChave].totalSeguindo = perfis[senderChave].seguindo.length
    perfis[alvoChave].totalSeguidores = perfis[alvoChave].seguidores.length

    // Lógica de Match: verifica se o alvo também segue o sender
    const isMatch = idInArray(senderChave, perfis[alvoChave].seguindo)

    if (isMatch) {
        if (!idInArray(alvoChave, perfis[senderChave].matches)) perfis[senderChave].matches.push(alvoChave)
        if (!idInArray(senderChave, perfis[alvoChave].matches)) perfis[alvoChave].matches.push(senderChave)
        salvarPerfis(perfis)

        const nomeAlvo = perfis[alvoChave].nome || `@${alvoChave.split('@')[0]}`
        const nomeSender = perfis[senderChave].nome || `@${senderChave.split('@')[0]}`

        return nazu.sendMessage(info.key.remoteJid, {
            text: `💘 *É UM MATCH!* 💘\n\n` +
                  `@${senderChave.split('@')[0]} e @${alvoChave.split('@')[0]} agora são um par! 🎉\n\n` +
                  `💌 Vocês se seguem mutuamente!`,
            mentions: [senderChave, alvoChave]
        }, { quoted: info })
    }

    salvarPerfis(perfis)
    return nazu.sendMessage(info.key.remoteJid, {
        text: `❤️ Você começou a seguir @${alvoChave.split('@')[0]}!\n\n💡 Se ele(a) te seguir de volta, vocês farão um match! 💘`,
        mentions: [alvoChave]
    }, { quoted: info })
}

/**
 * Função para parar de seguir um usuário
 * Suporta: @menção, resposta a mensagem
 */
async function pararSeguirT(nazu, info, sender) {
    const perfis = carregarPerfis()

    const senderResult = encontrarPerfil(perfis, sender)
    if (!senderResult) {
        return nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não possui perfil. Crie um com `!perfil criar`." }, { quoted: info })
    }

    // Resolve o alvo: menção tem prioridade, depois resposta a mensagem
    const mentioned = info.message?.extendedTextMessage?.contextInfo?.mentionedJid
    const quoted = info.message?.extendedTextMessage?.contextInfo?.participant

    let alvo = null
    if (mentioned && mentioned.length > 0) {
        alvo = mentioned[0]
    } else if (quoted) {
        alvo = quoted
    }

    if (!alvo) {
        return nazu.sendMessage(info.key.remoteJid, {
            text: "❌ Marque alguém com @menção ou responda a uma mensagem para parar de seguir.\n\n💡 *Exemplo:* !pararseguir @usuario"
        }, { quoted: info })
    }

    // Normaliza o ID do alvo
    alvo = await normalizeUserId(nazu, alvo)

    const alvoResult = encontrarPerfil(perfis, alvo)
    if (!alvoResult) {
        return nazu.sendMessage(info.key.remoteJid, { text: "❌ Este usuário não possui um perfil no Tinder." }, { quoted: info })
    }

    const senderChave = senderResult.chave
    const alvoChave = alvoResult.chave

    // Verifica se realmente segue
    if (!idInArray(alvoChave, perfis[senderChave].seguindo)) {
        return nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não segue esta pessoa." }, { quoted: info })
    }

    // Remove o relacionamento usando idsMatch para comparação tolerante
    perfis[senderChave].seguindo = perfis[senderChave].seguindo.filter(id => !idsMatch(id, alvoChave))
    perfis[alvoChave].seguidores = perfis[alvoChave].seguidores.filter(id => !idsMatch(id, senderChave))
    perfis[senderChave].matches = perfis[senderChave].matches.filter(id => !idsMatch(id, alvoChave))
    perfis[alvoChave].matches = perfis[alvoChave].matches.filter(id => !idsMatch(id, senderChave))
    perfis[senderChave].totalSeguindo = perfis[senderChave].seguindo.length
    perfis[alvoChave].totalSeguidores = perfis[alvoChave].seguidores.length

    salvarPerfis(perfis)
    return nazu.sendMessage(info.key.remoteJid, {
        text: `💔 Você parou de seguir @${alvoChave.split('@')[0]}.`,
        mentions: [alvoChave]
    }, { quoted: info })
}

/**
 * Lista os matches do usuário com detalhes dos perfis
 */
async function meusMatchesT(nazu, info, sender) {
    const perfis = carregarPerfis()

    const senderResult = encontrarPerfil(perfis, sender)
    if (!senderResult) {
        return nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não possui perfil. Crie um com `!perfil criar`." }, { quoted: info })
    }

    const perfil = senderResult.perfil

    if (!perfil.matches || perfil.matches.length === 0) {
        return nazu.sendMessage(info.key.remoteJid, {
            text: "💔 Você ainda não tem matches.\n\n💡 Use `!seguir @usuario` para começar!"
        }, { quoted: info })
    }

    let texto = `💘 *SEUS MATCHES* 💘\n\n`
    const matchIds = []

    perfil.matches.forEach((id, i) => {
        const matchResult = encontrarPerfil(perfis, id)
        const nome = matchResult?.perfil?.nome || ''
        const cidade = matchResult?.perfil?.cidade || ''
        const idade = matchResult?.perfil?.idade ? ` • ${matchResult.perfil.idade} anos` : ''
        const infoExtra = cidade ? ` • ${cidade}` : ''

        texto += `${i + 1}° @${id.split('@')[0]}${nome ? ` *(${nome})*` : ''}${idade}${infoExtra}\n`
        matchIds.push(id)
    })

    texto += `\n💡 Use \`!perfil ver @usuario\` para ver o perfil completo!`

    return nazu.sendMessage(info.key.remoteJid, {
        text: texto,
        mentions: matchIds
    }, { quoted: info })
}

/**
 * Exibe o ranking dos usuários com mais seguidores
 */
async function topTinderT(nazu, info) {
    const perfis = carregarPerfis()
    const lista = Object.values(perfis)
        .filter(p => p.nome || (p.totalSeguidores && p.totalSeguidores > 0))
        .sort((a, b) => (b.totalSeguidores || 0) - (a.totalSeguidores || 0))

    if (lista.length === 0) {
        return nazu.sendMessage(info.key.remoteJid, {
            text: "╭┈⊰ 🏆 『 *TOP TINDER* 』 🏆\n┊ 💔 *Nenhum perfil no ranking!*\n╰─┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈─╯\n\n✨ Seja o primeiro! Crie seu perfil agora:\n👉 *!perfil criar*"
        }, { quoted: info })
    }

    const top5 = lista.slice(0, 5);
    const maxSeguidores = Math.max(...top5.map(p => p.totalSeguidores || 0), 1);
    const medalhas = ['🥇 𝟭º', '🥈 𝟮º', '🥉 𝟯º', '✨ 𝟰º', '✨ 𝟱º'];

    let texto = "╭┈⊰ 🏆 『 *TOP TINDER* 』 🏆\n";
    texto += "┊ 💖 *Perfis Mais Populares*\n";
    texto += "╰─┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈┈─╯\n\n";
    texto += "🔥 *TOP 5 CRUSHES:*\n";
    texto += "───────────────\n\n";

    top5.forEach((p, i) => {
        const medalha = medalhas[i] || `✨ ${i + 1}º`;
        const nome = p.nome ? `*${p.nome}*` : `@${p.id.split('@')[0]}`;
        const idade = p.idade ? ` ${p.idade} anos` : ' 18 anos';
        const cidade = p.cidade ? ` • 📍 ${p.cidade}` : '';
        const seguidores = p.totalSeguidores || 0;
        const matchesCount = (p.matches || []).length;

        const perc = Math.round((seguidores / maxSeguidores) * 6);
        const bar = '💖'.repeat(Math.max(1, Math.min(6, perc))) + '🖤'.repeat(Math.max(0, 6 - Math.max(1, Math.min(6, perc))));

        texto += `${medalha} — ${nome}\n`;
        texto += `👤 @${p.id.split('@')[0]}\n`;
        texto += `🎂${idade}${cidade}\n`;
        texto += `❤️ *${seguidores} Crushes* • 💕 *${matchesCount} Matches*\n`;
        texto += `📊 [${bar}]\n\n`;
    });

    texto += "───────────────\n";
    texto += "💡 _Clique no botão abaixo para escolher e ver um perfil!_\n";

    // Criar botão único de lista (single_select) "👁️ Ver Perfil"
    const listRows = top5.map((p, i) => {
        const medalha = medalhas[i] || `✨ ${i + 1}º`;
        const nome = p.nome ? p.nome : `@${p.id.split('@')[0]}`;
        return {
            header: `${medalha} Lugar`,
            title: nome.substring(0, 24),
            description: `Ver perfil do ${i + 1}º colocado`,
            id: `!perfil ver ${i + 1}`
        };
    });

    listRows.push({
        header: '💘 Seu Perfil',
        title: 'Meu Perfil',
        description: 'Visualizar seu próprio perfil do Tinder',
        id: '!perfil ver'
    });

    const interactiveButtons = [
        {
            name: 'single_select',
            buttonParamsJson: JSON.stringify({
                title: '👁️ Ver Perfil',
                sections: [
                    {
                        title: '🏆 TOP 5 CRUSHES DO GRUPO',
                        rows: listRows
                    }
                ]
            })
        }
    ];

    // Gerar lista de JIDs para marcar (@mencionar) de forma clicável no WhatsApp
    const mentionsJids = [];
    top5.forEach(p => {
        if (p.id) {
            mentionsJids.push(p.id);
            try {
                const norm = normalizeUserId(p.id);
                if (norm && norm !== p.id && !mentionsJids.includes(norm)) mentionsJids.push(norm);
            } catch (e) {}
        }
    });

    // Gerar Banner Gráfico Canva do Ranking
    const imageBuffer = await gerarTopTinderCanvas(lista);

    if (imageBuffer && nazu?.waUploadToServer) {
        try {
            const media = await prepareWAMessageMedia({ image: imageBuffer }, { upload: nazu.waUploadToServer });
            const interactiveMsg = {
                interactiveMessage: {
                    header: {
                        hasMediaAttachment: true,
                        imageMessage: media.imageMessage
                    },
                    body: { text: texto },
                    footer: { text: '💘 Tinder do Grupo • Ranking de Populares' },
                    nativeFlowMessage: {
                        messageVersion: 1,
                        buttons: interactiveButtons
                    },
                    contextInfo: {
                        mentionedJid: mentionsJids
                    }
                }
            };
            return await nazu.sendMessage(info.key.remoteJid, interactiveMsg, { quoted: info });
        } catch (mediaErr) {
            console.error('Erro ao enviar mensagem interativa com mídia no topTinderT:', mediaErr);
        }
    }

    try {
        return await nazu.sendMessage(info.key.remoteJid, {
            text: texto,
            footer: '💘 Tinder do Grupo • Ranking de Populares',
            interactiveButtons,
            mentions: mentionsJids
        }, { quoted: info });
    } catch (textErr) {
        console.error('Erro ao enviar mensagem interativa de texto no topTinderT:', textErr);
        return await nazu.sendMessage(info.key.remoteJid, {
            text: texto,
            mentions: mentionsJids
        }, { quoted: info });
    }
}

/**
 * Comando admin: Resetar todos os perfis do Tinder
 */
async function resetarTinderT(nazu, info, sender, args, isOwner) {
    if (!isOwner) {
        return nazu.sendMessage(info.key.remoteJid, { text: "🚫 Apenas o dono do bot pode resetar o Tinder." }, { quoted: info })
    }

    const confirmacao = args[0]?.toLowerCase()
    if (confirmacao !== 'confirmar') {
        return nazu.sendMessage(info.key.remoteJid, {
            text: "⚠️ *ATENÇÃO!* Isso irá apagar TODOS os perfis do Tinder!\n\nPara confirmar, use:\n`!resetartinder confirmar`"
        }, { quoted: info })
    }

    // Faz backup antes de resetar
    const backupPath = caminhoPerfis + '.backup.' + Date.now()
    try {
        fs.copyFileSync(caminhoPerfis, backupPath)
    } catch (e) {}

    salvarPerfis({})
    return nazu.sendMessage(info.key.remoteJid, {
        text: "✅ *Tinder resetado com sucesso!*\nTodos os perfis foram removidos."
    }, { quoted: info })
}

/**
 * Comando admin: Remover perfil de um usuário específico
 */
async function removerPerfilT(nazu, info, sender, isOwner) {
    if (!isOwner) {
        return nazu.sendMessage(info.key.remoteJid, { text: "🚫 Apenas o dono do bot pode remover perfis." }, { quoted: info })
    }

    const perfis = carregarPerfis()

    const mentioned = info.message?.extendedTextMessage?.contextInfo?.mentionedJid
    const quoted = info.message?.extendedTextMessage?.contextInfo?.participant

    let alvo = null
    if (mentioned && mentioned.length > 0) {
        alvo = mentioned[0]
    } else if (quoted) {
        alvo = quoted
    }

    if (!alvo) {
        return nazu.sendMessage(info.key.remoteJid, {
            text: "❌ Marque ou responda alguém para remover o perfil."
        }, { quoted: info })
    }

    alvo = await normalizeUserId(nazu, alvo)

    const resultado = encontrarPerfil(perfis, alvo)
    if (!resultado) {
        return nazu.sendMessage(info.key.remoteJid, { text: "❌ Este usuário não possui um perfil no Tinder." }, { quoted: info })
    }

    const alvoChave = resultado.chave

    // Remove das listas de outros usuários
    for (const [chave, p] of Object.entries(perfis)) {
        if (chave === alvoChave) continue
        p.seguidores = p.seguidores.filter(id => !idsMatch(id, alvoChave))
        p.seguindo = p.seguindo.filter(id => !idsMatch(id, alvoChave))
        p.matches = p.matches.filter(id => !idsMatch(id, alvoChave))
        p.totalSeguidores = p.seguidores.length
        p.totalSeguindo = p.seguindo.length
    }

    // Remove foto
    if (resultado.perfil.foto && fs.existsSync(resultado.perfil.foto)) {
        try { fs.unlinkSync(resultado.perfil.foto) } catch (e) {}
    }

    delete perfis[alvoChave]
    salvarPerfis(perfis)

    return nazu.sendMessage(info.key.remoteJid, {
        text: `🗑️ Perfil de @${alvoChave.split('@')[0]} removido com sucesso.`,
        mentions: [alvoChave]
    }, { quoted: info })
}

export { perfilT, seguirT, pararSeguirT, topTinderT, meusMatchesT, resetarTinderT, removerPerfilT }

/**
 * Gera banner gráfico estilo Canva para o Ranking Top Tinder
 */
async function gerarTopTinderCanvas(listaTop) {
    try {
        const width = 900;
        const height = 550;
        const canvas = createCanvas(width, height);
        const ctx = canvas.getContext('2d');

        // 1. Fundo com Gradiente Glamouroso (+18 / Tinder Style)
        const gradient = ctx.createLinearGradient(0, 0, width, height);
        gradient.addColorStop(0, '#120324');
        gradient.addColorStop(0.5, '#3b0a45');
        gradient.addColorStop(1, '#800c43');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        // 2. Corações Flutuantes e Brilhos de Fundo
        ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
        for (let i = 0; i < 20; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            const radius = Math.random() * 40 + 10;
            ctx.beginPath();
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
        }

        // 3. Moldura Neon Roxa/Rosa
        ctx.strokeStyle = '#ff2a85';
        ctx.lineWidth = 6;
        ctx.strokeRect(15, 15, width - 30, height - 30);

        // 4. Cabeçalho Principal
        ctx.textAlign = 'center';
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 36px sans-serif';
        ctx.fillText('🏆 RANKING TOP TINDER 💘', width / 2, 65);

        ctx.fillStyle = '#ff85c0';
        ctx.font = '18px sans-serif';
        ctx.fillText('🔥 Os Perfis Mais Desejados e Populares do Grupo', width / 2, 95);

        // Linha Divisória Neon
        const lineGrad = ctx.createLinearGradient(100, 115, width - 100, 115);
        lineGrad.addColorStop(0, 'transparent');
        lineGrad.addColorStop(0.5, '#ff2a85');
        lineGrad.addColorStop(1, 'transparent');
        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(100, 115);
        ctx.lineTo(width - 100, 115);
        ctx.stroke();

        // 5. Exibir os Top 5 Perfis em Cards Estilizados
        const top5 = listaTop.slice(0, 5);
        const startY = 140;
        const cardHeight = 70;
        const gap = 12;

        const medalColors = ['#ffd700', '#c0c0c0', '#cd7f32', '#e0e0e0', '#e0e0e0'];
        const medalTexts = ['🥇 1º', '🥈 2º', '🥉 3º', '✨ 4º', '✨ 5º'];

        top5.forEach((p, index) => {
            const y = startY + index * (cardHeight + gap);

            // Fundo do Card com Glassmorphism
            ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
            ctx.beginPath();
            ctx.roundRect(40, y, width - 80, cardHeight, 14);
            ctx.fill();

            ctx.strokeStyle = medalColors[index] || '#ffffff';
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.roundRect(40, y, width - 80, cardHeight, 14);
            ctx.stroke();

            // Badge de Posição
            ctx.fillStyle = medalColors[index];
            ctx.font = 'bold 22px sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(medalTexts[index], 65, y + 42);

            // Nome do Usuário
            const nome = p.nome ? p.nome : `@${p.id.split('@')[0]}`;
            ctx.fillStyle = '#ffffff';
            ctx.font = 'bold 22px sans-serif';
            const displayNome = nome.length > 20 ? nome.substring(0, 18) + '...' : nome;
            ctx.fillText(displayNome, 165, y + 42);

            // Detalhes (Idade / Cidade)
            const idadeStr = p.idade ? `${p.idade} anos` : '18 anos';
            const cidadeStr = p.cidade ? ` • ${p.cidade}` : '';
            ctx.fillStyle = '#ff85c0';
            ctx.font = '16px sans-serif';
            ctx.fillText(`${idadeStr}${cidadeStr}`, 450, y + 42);

            // Contadores (Crushes & Matches)
            ctx.textAlign = 'right';
            ctx.fillStyle = '#ff2a85';
            ctx.font = 'bold 20px sans-serif';
            const crushes = p.totalSeguidores || 0;
            const matches = (p.matches || []).length;
            ctx.fillText(`❤️ ${crushes}  💕 ${matches}`, width - 65, y + 42);
        });

        // 6. Rodapé
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.font = 'italic 15px sans-serif';
        ctx.fillText('✨ Use !perfil ver [posição] no WhatsApp para visualizar o perfil completo!', width / 2, height - 25);

        return canvas.toBuffer('image/png');
    } catch (err) {
        console.error('Erro ao gerar Canvas do TopTinder:', err);
        return null;
    }
}
