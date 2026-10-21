# Catálogo — C0001 a C0050

Parte do inventário estático. Consulte README e REGRAS-GLOBAIS antes de interpretar permissões e condições.

# C0001 — !pix

---
**Comando(s):** `!pix` / `!pixgerar` / `!pixcobrar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:5719 — `reply`:

````javascript
reply(`⚡ *SISTEMA DE PAGAMENTO PIX (MERCADO PAGO)* ⚡\n\n` +
            `👉 *Como usar:* \`${prefix}pixgerar <valor> [descrição]\`\n` +
            `*Exemplo:* \`${prefix}pixgerar 10.00 Pagamento Teste\`\n\n` +
            `📌 *Outros comandos:* \n` +
            `• \`${prefix}pixchecar <id>\` - Verifica o status do seu PIX\n` +
            `• \`${prefix}pixcancelar <id>\` - Cancela uma cobrança pendente\n` +
            `• \`${prefix}pixhistorico\` - Lista seus pagamentos PIX`)
````

Envio em index.js:5732 — `reply`:

````javascript
reply("❌ *Valor inválido!* Por favor insira um valor numérico maior que zero (ex: `10` ou `15.50`).")
````

Envio em index.js:5737 — `reply`:

````javascript
reply("⚠️ O valor mínimo para gerar cobrança PIX no Mercado Pago é R$ 0,50.")
````

Envio em index.js:5747 — `reply`:

````javascript
reply(`⚠️ *Você já possui uma cobrança PIX pendente!*\n\n` +
            `🆔 *ID:* \`${pending.id}\`\n` +
            `💰 *Valor:* ${formattedP}\n` +
            `📝 *Descrição:* ${pending.description}\n\n` +
            `Use *${prefix}pixchecar ${pending.id}* para verificar a aprovação, ou *${prefix}pixcancelar ${pending.id}* para cancelar a cobrança anterior antes de criar outra.`)
````

Envio em index.js:5755 — `reply`:

````javascript
reply("⏳ *Gerando cobrança PIX no Mercado Pago...* Por favor aguarde.")
````

Envio em index.js:5766 — `reply`:

````javascript
reply(`❌ *Falha ao gerar PIX:* ${res.error || 'Erro desconhecido.'}`)
````

Envio em index.js:5784 — `sendMessage`:

````javascript
nazu.sendMessage(from, { image: imgBuffer, caption: captionText }, { quoted: info })
````

Envio em index.js:5786 — `reply`:

````javascript
reply(captionText)
````

Envio em index.js:5790 — `reply`:

````javascript
reply(`❌ Ocorreu um erro ao conectar com o Mercado Pago: ${errPix.message}`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 5717:
````javascript
valStr = args[0]
````

Linha 5729:
````javascript
rawVal = valStr.replace(',', '.')
````

Linha 5730:
````javascript
numVal = parseFloat(rawVal)
````

Linha 5741:
````javascript
description = args.slice(1).join(' ') || 'Pagamento PIX Bot'
````

Linha 5744:
````javascript
pending = getUserPendingPayment(sender)
````

Linha 5746:
````javascript
formattedP = Number(pending.amount).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
````

Linha 5758:
````javascript
res = await createPayment({
            userId: sender,
            jid: from,
            amount: numVal,
            description: description
          })
````

Linha 5770:
````javascript
p = res.payment
````

Linha 5771:
````javascript
fmtVal = Number(p.amount).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
````

Linha 5773:
````javascript
captionText = `⚡ *PIX GERADO COM SUCESSO!* ⚡\n\n` +
            `🆔 *ID do Pagamento:* \`${p.id}\`\n` +
            `💰 *Valor:* ${fmtVal}\n` +
            `📝 *Descrição:* ${p.description}\n` +
            `⏰ *Validade:* 30 minutos\n\n` +
            `📱 *Copia e Cola (Chave PIX):*\n\`\`\`${p.qrCode}\`\`\`\n\n` +
            `💡 *Como Pagar:* Copie o código acima e selecione 'PIX Copia e Cola' no app do seu banco, ou escaneie a imagem do QR Code enviada acima.\n` +
            `O pagamento será confirmado automaticamente!`
````

Linha 5783:
````javascript
imgBuffer = Buffer.from(p.qrCodeBase64, 'base64')
````



### Retorno de getUserPendingPayment — [start/dados/src/utils/pixManager.js:127](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pixManager.js:127>)

### Retorno de createPayment — [start/dados/src/utils/pixManager.js:60](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pixManager.js:60>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 70:
````javascript
return result;
````

Linha 94:
````javascript
return {
    success: true,
    payment: record,
    id: result.id,
    qrCode: result.qrCode,
    qrCodeBase64: result.qrCodeBase64
  };
````

Montagem dos retornos:

Linha 61:
````javascript
result = await createPixPayment({
    amount: amount,
    description: description,
    payerEmail: `${userId.replace(/[^0-9]/g, '')}@bot.com`,
    externalReference: userId,
    metadata: { userId, jid, ...customData }
  })
````

Linha 74:
````javascript
record = {
    id: String(result.id),
    userId: userId,
    jid: jid || userId,
    amount: result.amount,
    description: result.description,
    status: result.status, // 'pending'
    statusDetail: result.statusDetail,
    qrCode: result.qrCode,
    qrCodeBase64: result.qrCodeBase64,
    ticketUrl: result.ticketUrl,
    expirationDate: result.expirationDate,
    createdAt: new Date().toISOString(),
    approvedAt: null,
    customData: customData
  }
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: imgBuffer (linha 5784)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
5718: se (!valStr)
5731: se (isNaN(numVal) || numVal <= 0)
5736: se (numVal < 0.5)
5745: se (pending && !args.includes('forçar') && !args.includes('force'))
5765: se (!res.success)
5782: se (p.qrCodeBase64)
````

**Local:** [index.js:5714](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:5714>) até linha 5793.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pix':
      case 'pixgerar':
      case 'pixcobrar': {
        const valStr = args[0];
        if (!valStr) {
          await reply(`⚡ *SISTEMA DE PAGAMENTO PIX (MERCADO PAGO)* ⚡\n\n` +
            `👉 *Como usar:* \`${prefix}pixgerar <valor> [descrição]\`\n` +
            `*Exemplo:* \`${prefix}pixgerar 10.00 Pagamento Teste\`\n\n` +
            `📌 *Outros comandos:* \n` +
            `• \`${prefix}pixchecar <id>\` - Verifica o status do seu PIX\n` +
            `• \`${prefix}pixcancelar <id>\` - Cancela uma cobrança pendente\n` +
            `• \`${prefix}pixhistorico\` - Lista seus pagamentos PIX`);
          break;
        }

        const rawVal = valStr.replace(',', '.');
        const numVal = parseFloat(rawVal);
        if (isNaN(numVal) || numVal <= 0) {
          await reply("❌ *Valor inválido!* Por favor insira um valor numérico maior que zero (ex: `10` ou `15.50`).");
          break;
        }

        if (numVal < 0.5) {
          await reply("⚠️ O valor mínimo para gerar cobrança PIX no Mercado Pago é R$ 0,50.");
          break;
        }

        const description = args.slice(1).join(' ') || 'Pagamento PIX Bot';

        // Verifica se o usuário já possui um PIX pendente
        const pending = getUserPendingPayment(sender);
        if (pending && !args.includes('forçar') && !args.includes('force')) {
          const formattedP = Number(pending.amount).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
          await reply(`⚠️ *Você já possui uma cobrança PIX pendente!*\n\n` +
            `🆔 *ID:* \`${pending.id}\`\n` +
            `💰 *Valor:* ${formattedP}\n` +
            `📝 *Descrição:* ${pending.description}\n\n` +
            `Use *${prefix}pixchecar ${pending.id}* para verificar a aprovação, ou *${prefix}pixcancelar ${pending.id}* para cancelar a cobrança anterior antes de criar outra.`);
          break;
        }

        await reply("⏳ *Gerando cobrança PIX no Mercado Pago...* Por favor aguarde.");

        try {
          const res = await createPayment({
            userId: sender,
            jid: from,
            amount: numVal,
            description: description
          });

          if (!res.success) {
            await reply(`❌ *Falha ao gerar PIX:* ${res.error || 'Erro desconhecido.'}`);
            break;
          }

          const p = res.payment;
          const fmtVal = Number(p.amount).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

          const captionText = `⚡ *PIX GERADO COM SUCESSO!* ⚡\n\n` +
            `🆔 *ID do Pagamento:* \`${p.id}\`\n` +
            `💰 *Valor:* ${fmtVal}\n` +
            `📝 *Descrição:* ${p.description}\n` +
            `⏰ *Validade:* 30 minutos\n\n` +
            `📱 *Copia e Cola (Chave PIX):*\n\`\`\`${p.qrCode}\`\`\`\n\n` +
            `💡 *Como Pagar:* Copie o código acima e selecione 'PIX Copia e Cola' no app do seu banco, ou escaneie a imagem do QR Code enviada acima.\n` +
            `O pagamento será confirmado automaticamente!`;

          if (p.qrCodeBase64) {
            const imgBuffer = Buffer.from(p.qrCodeBase64, 'base64');
            await nazu.sendMessage(from, { image: imgBuffer, caption: captionText }, { quoted: info });
          } else {
            await reply(captionText);
          }
        } catch (errPix) {
          console.error("❌ Erro ao criar PIX:", errPix);
          await reply(`❌ Ocorreu um erro ao conectar com o Mercado Pago: ${errPix.message}`);
        }
        break;
      }
````

### Funções vinculadas

- [getUserPendingPayment — start/dados/src/utils/pixManager.js:127](../funcoes/F01567.md)
- [createPayment — start/dados/src/utils/pixManager.js:60](../funcoes/F01564.md)
- [getUserPayments — start/dados/src/utils/pixManager.js:114](../funcoes/F01566.md)
- [createPixPayment — start/dados/src/utils/mercadopago.js:38](../funcoes/F01472.md)
- [loadPixData — start/dados/src/utils/pixManager.js:22](../funcoes/F01561.md)
- [savePixData — start/dados/src/utils/pixManager.js:38](../funcoes/F01562.md)
- [getAccessToken — start/dados/src/utils/mercadopago.js:14](../funcoes/F01471.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`valStr.replace`, `parseFloat`, `isNaN`, `args.slice(1).join`, `args.slice`, `args.includes`, `Number(pending.amount).toLocaleString`, `Number`, `Number(p.amount).toLocaleString`, `Buffer.from`, `console.error`


# C0002 — !pixchecar

---
**Comando(s):** `!pixchecar` / `!pixverificar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:5803 — `reply`:

````javascript
reply(`💡 Informe o ID do pagamento: \`${prefix}pixchecar <id>\``)
````

Envio em index.js:5808 — `reply`:

````javascript
reply(`🔍 *Consultando status do pagamento ${paymentId}...*`)
````

Envio em index.js:5812 — `reply`:

````javascript
reply(`❌ *Erro ao consultar pagamento:* ${checkRes.error}`)
````

Envio em index.js:5820 — `reply`:

````javascript
reply(`🎉 *PAGAMENTO APROVADO!* 🎉\n\n🆔 *ID:* \`${p.id}\`\n💰 *Valor:* ${fmtVal}\n📅 *Aprovado em:* ${p.approvedAt ? new Date(p.approvedAt).toLocaleString('pt-BR') : 'Hoje'}`)
````

Envio em index.js:5822 — `reply`:

````javascript
reply(`⏳ *PAGAMENTO PENDENTE* ⏳\n\n🆔 *ID:* \`${p.id}\`\n💰 *Valor:* ${fmtVal}\nO pagamento ainda não foi detectado. Se já pagou, aguarde alguns segundos e tente novamente.`)
````

Envio em index.js:5824 — `reply`:

````javascript
reply(`ℹ️ *Status do Pagamento (${p.id}):* ${p.status.toUpperCase()}\n💰 *Valor:* ${fmtVal}`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 5797:
````javascript
paymentId = args[0]
````

Linha 5799:
````javascript
pending = getUserPendingPayment(sender)
````

Linha 5801:
````javascript
paymentId = pending.id
````

Linha 5809:
````javascript
checkRes = await checkAndUpdatePayment(paymentId, nazu)
````

Linha 5816:
````javascript
p = checkRes.payment
````

Linha 5817:
````javascript
fmtVal = Number(p.amount).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### checkAndUpdatePayment — [start/dados/src/utils/pixManager.js:157](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pixManager.js:157>)

Envio em start/dados/src/utils/pixManager.js:202 — `sendMessage`:

````javascript
sock.sendMessage(record.jid || record.userId, { text: msg })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 158:
````javascript
db = loadPixData()
````

Linha 159:
````javascript
record = db.payments[String(paymentId)]
````

Linha 195:
````javascript
formattedAmount = Number(record.amount).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
````

Linha 196:
````javascript
msg = `🎉 *PAGAMENTO PIX CONFIRMADO!* 🎉\n\n` +
                      `💵 *Valor:* ${formattedAmount}\n` +
                      `🆔 *ID:* \`${record.id}\`\n` +
                      `📝 *Descrição:* ${record.description}\n` +
                      `📅 *Data:* ${new Date(record.approvedAt).toLocaleString('pt-BR')}\n\n` +
                      `✅ *Status:* Aprovado com sucesso!`
````


### Retorno de getUserPendingPayment — [start/dados/src/utils/pixManager.js:127](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pixManager.js:127>)

### Retorno de checkAndUpdatePayment — [start/dados/src/utils/pixManager.js:157](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pixManager.js:157>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 161:
````javascript
return { success: false, error: 'Pagamento não encontrado.' };
````

Linha 165:
````javascript
return { success: true, payment: record, alreadyApproved: true };
````

Linha 170:
````javascript
return mpResult;
````

Linha 213:
````javascript
return {
    success: true,
    payment: record,
    status: record.status
  };
````

Montagem dos retornos:

Linha 158:
````javascript
db = loadPixData()
````

Linha 159:
````javascript
record = db.payments[String(paymentId)]
````

Linha 168:
````javascript
mpResult = await getPaymentStatus(paymentId, silent)
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função checkAndUpdatePayment:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
5798: se (!paymentId)
5800: se (pending)
5811: se (!checkRes.success)
5819: se (p.status === 'approved')
5821: se (p.status === 'pending')
````

**Local:** [index.js:5795](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:5795>) até linha 5827.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pixchecar':
      case 'pixverificar': {
        let paymentId = args[0];
        if (!paymentId) {
          const pending = getUserPendingPayment(sender);
          if (pending) {
            paymentId = pending.id;
          } else {
            await reply(`💡 Informe o ID do pagamento: \`${prefix}pixchecar <id>\``);
            break;
          }
        }

        await reply(`🔍 *Consultando status do pagamento ${paymentId}...*`);
        const checkRes = await checkAndUpdatePayment(paymentId, nazu);

        if (!checkRes.success) {
          await reply(`❌ *Erro ao consultar pagamento:* ${checkRes.error}`);
          break;
        }

        const p = checkRes.payment;
        const fmtVal = Number(p.amount).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

        if (p.status === 'approved') {
          await reply(`🎉 *PAGAMENTO APROVADO!* 🎉\n\n🆔 *ID:* \`${p.id}\`\n💰 *Valor:* ${fmtVal}\n📅 *Aprovado em:* ${p.approvedAt ? new Date(p.approvedAt).toLocaleString('pt-BR') : 'Hoje'}`);
        } else if (p.status === 'pending') {
          await reply(`⏳ *PAGAMENTO PENDENTE* ⏳\n\n🆔 *ID:* \`${p.id}\`\n💰 *Valor:* ${fmtVal}\nO pagamento ainda não foi detectado. Se já pagou, aguarde alguns segundos e tente novamente.`);
        } else {
          await reply(`ℹ️ *Status do Pagamento (${p.id}):* ${p.status.toUpperCase()}\n💰 *Valor:* ${fmtVal}`);
        }
        break;
      }
````

### Funções vinculadas

- [getUserPendingPayment — start/dados/src/utils/pixManager.js:127](../funcoes/F01567.md)
- [checkAndUpdatePayment — start/dados/src/utils/pixManager.js:157](../funcoes/F01569.md)
- [getUserPayments — start/dados/src/utils/pixManager.js:114](../funcoes/F01566.md)
- [loadPixData — start/dados/src/utils/pixManager.js:22](../funcoes/F01561.md)
- [getPaymentStatus — start/dados/src/utils/mercadopago.js:112](../funcoes/F01473.md)
- [savePixData — start/dados/src/utils/pixManager.js:38](../funcoes/F01562.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [getAccessToken — start/dados/src/utils/mercadopago.js:14](../funcoes/F01471.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Number(p.amount).toLocaleString`, `Number`, `new Date(p.approvedAt).toLocaleString`, `p.status.toUpperCase`


# C0003 — !pixcancelar

---
**Comando(s):** `!pixcancelar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:5836 — `reply`:

````javascript
reply(`💡 Informe o ID do pagamento a cancelar: \`${prefix}pixcancelar <id>\``)
````

Envio em index.js:5843 — `reply`:

````javascript
reply(`✅ *Cobrança PIX ${paymentId} cancelada com sucesso!*`)
````

Envio em index.js:5845 — `reply`:

````javascript
reply(`❌ *Não foi possível cancelar:* ${cancRes.error || 'Erro desconhecido.'}`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 5830:
````javascript
paymentId = args[0]
````

Linha 5832:
````javascript
pending = getUserPendingPayment(sender)
````

Linha 5834:
````javascript
paymentId = pending.id
````

Linha 5841:
````javascript
cancRes = await cancelPayment(paymentId)
````



### Retorno de getUserPendingPayment — [start/dados/src/utils/pixManager.js:127](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pixManager.js:127>)

### Retorno de cancelPayment — [start/dados/src/utils/pixManager.js:135](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pixManager.js:135>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 139:
````javascript
return { success: false, error: 'Pagamento não encontrado.' };
````

Linha 149:
````javascript
return result;
````

Montagem dos retornos:

Linha 142:
````javascript
result = await cancelPixPayment(paymentId)
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
5831: se (!paymentId)
5833: se (pending)
5842: se (cancRes.success)
````

**Local:** [index.js:5829](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:5829>) até linha 5848.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pixcancelar': {
        let paymentId = args[0];
        if (!paymentId) {
          const pending = getUserPendingPayment(sender);
          if (pending) {
            paymentId = pending.id;
          } else {
            await reply(`💡 Informe o ID do pagamento a cancelar: \`${prefix}pixcancelar <id>\``);
            break;
          }
        }

        const cancRes = await cancelPayment(paymentId);
        if (cancRes.success) {
          await reply(`✅ *Cobrança PIX ${paymentId} cancelada com sucesso!*`);
        } else {
          await reply(`❌ *Não foi possível cancelar:* ${cancRes.error || 'Erro desconhecido.'}`);
        }
        break;
      }
````

### Funções vinculadas

- [getUserPendingPayment — start/dados/src/utils/pixManager.js:127](../funcoes/F01567.md)
- [cancelPayment — start/dados/src/utils/pixManager.js:135](../funcoes/F01568.md)
- [getUserPayments — start/dados/src/utils/pixManager.js:114](../funcoes/F01566.md)
- [loadPixData — start/dados/src/utils/pixManager.js:22](../funcoes/F01561.md)
- [cancelPixPayment — start/dados/src/utils/mercadopago.js:154](../funcoes/F01474.md)
- [savePixData — start/dados/src/utils/pixManager.js:38](../funcoes/F01562.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [getAccessToken — start/dados/src/utils/mercadopago.js:14](../funcoes/F01471.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)


# C0004 — !pixstatus

---
**Comando(s):** `!pixstatus` / `!pixhistorico`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:5854 — `reply`:

````javascript
reply(`📑 Você não possui registros de pagamentos PIX.`)
````

Envio em index.js:5866 — `reply`:

````javascript
reply(histMsg.trim())
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 5858:
````javascript
histMsg = `📋 *SEU HISTÓRICO DE PAGAMENTOS PIX* 📋\n\n`
````

Linha 5861:
````javascript
fmtVal = Number(p.amount).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
````

Linha 5862:
````javascript
st = p.status === 'approved' ? '✅ Aprovado' : p.status === 'pending' ? '⏳ Pendente' : `❌ ${p.status}`
````

Linha 5863:
````javascript
histMsg += `${idx + 1}. *ID:* \`${p.id}\` | ${fmtVal} | ${st}\n   📅 ${new Date(p.createdAt).toLocaleDateString('pt-BR')} - ${p.description}\n\n`
````



### Retorno de getUserPayments — [start/dados/src/utils/pixManager.js:114](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pixManager.js:114>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
5853: se (userPayments.length === 0)
````

**Local:** [index.js:5850](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:5850>) até linha 5868.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pixstatus':
      case 'pixhistorico': {
        const userPayments = getUserPayments(sender);
        if (userPayments.length === 0) {
          await reply(`📑 Você não possui registros de pagamentos PIX.`);
          break;
        }

        let histMsg = `📋 *SEU HISTÓRICO DE PAGAMENTOS PIX* 📋\n\n`;
        const recent = [...userPayments].reverse().slice(0, 10);
        recent.forEach((p, idx) => {
          const fmtVal = Number(p.amount).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
          const st = p.status === 'approved' ? '✅ Aprovado' : p.status === 'pending' ? '⏳ Pendente' : `❌ ${p.status}`;
          histMsg += `${idx + 1}. *ID:* \`${p.id}\` | ${fmtVal} | ${st}\n   📅 ${new Date(p.createdAt).toLocaleDateString('pt-BR')} - ${p.description}\n\n`;
        });

        await reply(histMsg.trim());
        break;
      }
````

### Funções vinculadas

- [getUserPayments — start/dados/src/utils/pixManager.js:114](../funcoes/F01566.md)
- [loadPixData — start/dados/src/utils/pixManager.js:22](../funcoes/F01561.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`[...userPayments].reverse().slice`, `[...userPayments].reverse`, `recent.forEach`, `Number(p.amount).toLocaleString`, `Number`, `new Date(p.createdAt).toLocaleDateString`, `histMsg.trim`


# C0005 — !pixadmin

---
**Comando(s):** `!pixadmin`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:5872 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:5897 — `reply`:

````javascript
reply(admMsg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 5876:
````javascript
dbData = loadPixData()
````

Linha 5877:
````javascript
allPayments = Object.values(dbData.payments || {})
````

Linha 5878:
````javascript
totalApproved = allPayments.filter(p => p.status === 'approved')
````

Linha 5879:
````javascript
totalPending = allPayments.filter(p => p.status === 'pending')
````

Linha 5880:
````javascript
sumApproved = totalApproved.reduce((acc, p) => acc + (Number(p.amount) || 0), 0)
````

Linha 5882:
````javascript
fmtTotal = sumApproved.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
````

Linha 5884:
````javascript
admMsg = `📊 *PAINEL DE ADMIN - MERCADO PAGO PIX* 📊\n\n`
````

Linha 5885:
````javascript
admMsg += `💰 *Total Arrecadado (Aprovados):* ${fmtTotal}\n`
````

Linha 5886:
````javascript
admMsg += `✅ *Pagamentos Aprovados:* ${totalApproved.length}\n`
````

Linha 5887:
````javascript
admMsg += `⏳ *Pagamentos Pendentes:* ${totalPending.length}\n`
````

Linha 5888:
````javascript
admMsg += `📦 *Total Registrado:* ${allPayments.length}\n\n`
````

Linha 5889:
````javascript
admMsg += `Últimos 5 pagamentos registrados:\n`
````

Linha 5893:
````javascript
fmtV = Number(p.amount).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
````

Linha 5894:
````javascript
admMsg += `• \`${p.id}\` | ${fmtV} | ${p.status} | User: @${p.userId.split('@')[0]}\n`
````



### Retorno de loadPixData — [start/dados/src/utils/pixManager.js:22](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pixManager.js:22>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 26:
````javascript
return defaultData;
````

Linha 28:
````javascript
return data;
````

Linha 31:
````javascript
return defaultData;
````

Montagem dos retornos:

Linha 23:
````javascript
defaultData = { payments: {} }
````

Linha 25:
````javascript
data = loadJsonFileSafe(PIX_FILE, defaultData)
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
5871: se (!isOwner && !isSubdono)
````
Barreiras locais de papel/contexto:

index.js:5871
````javascript
if (!isOwner && !isSubdono) {
          await reply(OWNER_ONLY_MESSAGE);
          break;
        }
````

**Local:** [index.js:5870](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:5870>) até linha 5899.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'pixadmin': {
        if (!isOwner && !isSubdono) {
          await reply(OWNER_ONLY_MESSAGE);
          break;
        }

        const dbData = loadPixData();
        const allPayments = Object.values(dbData.payments || {});
        const totalApproved = allPayments.filter(p => p.status === 'approved');
        const totalPending = allPayments.filter(p => p.status === 'pending');
        const sumApproved = totalApproved.reduce((acc, p) => acc + (Number(p.amount) || 0), 0);

        const fmtTotal = sumApproved.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

        let admMsg = `📊 *PAINEL DE ADMIN - MERCADO PAGO PIX* 📊\n\n`;
        admMsg += `💰 *Total Arrecadado (Aprovados):* ${fmtTotal}\n`;
        admMsg += `✅ *Pagamentos Aprovados:* ${totalApproved.length}\n`;
        admMsg += `⏳ *Pagamentos Pendentes:* ${totalPending.length}\n`;
        admMsg += `📦 *Total Registrado:* ${allPayments.length}\n\n`;
        admMsg += `Últimos 5 pagamentos registrados:\n`;

        const recent = [...allPayments].reverse().slice(0, 5);
        recent.forEach((p) => {
          const fmtV = Number(p.amount).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
          admMsg += `• \`${p.id}\` | ${fmtV} | ${p.status} | User: @${p.userId.split('@')[0]}\n`;
        });

        await reply(admMsg);
        break;
      }
````

### Funções vinculadas

- [loadPixData — start/dados/src/utils/pixManager.js:22](../funcoes/F01561.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Object.values`, `allPayments.filter`, `totalApproved.reduce`, `Number`, `sumApproved.toLocaleString`, `[...allPayments].reverse().slice`, `[...allPayments].reverse`, `recent.forEach`, `Number(p.amount).toLocaleString`, `p.userId.split`


# C0006 — !painelaluguel

---
**Comando(s):** `!painelaluguel` / `!aluguelpainel`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:5908 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:5932 — `reply`:

````javascript
reply(painelText)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 5912:
````javascript
list = await getGroupsOrderedByExpiration(nazu)
````

Linha 5914:
````javascript
painelText = `📊 *PAINEL DE ALUGUEL DOS GRUPOS* 📊\n\n`
````

Linha 5915:
````javascript
painelText += `💡 *Comandos do Painel:*\n`
````

Linha 5916:
````javascript
painelText += `• *!aluguel add <id_grupo> <dias>*: Adiciona dias de aluguel\n`
````

Linha 5917:
````javascript
painelText += `• *!aluguel valor <id_grupo> <preco>*: Define valor do aluguel (Padrão: R$ 20,00)\n\n`
````

Linha 5918:
````javascript
painelText += `📋 *Grupos Cadastrados (${list.length} - ordenados por vencimento):*\n\n`
````

Linha 5921:
````javascript
painelText += `Nenhum grupo com aluguel cadastrado.`
````

Linha 5924:
````javascript
fmtPrice = Number(g.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
````

Linha 5925:
````javascript
painelText += `${idx + 1}. *${g.subject}*\n`
````

Linha 5926:
````javascript
painelText += `   🆔 \`${g.groupId}\`\n`
````

Linha 5927:
````javascript
painelText += `   🗓️ Status: ${g.statusText}\n`
````

Linha 5928:
````javascript
painelText += `   💰 Valor Mensal: ${fmtPrice}\n\n`
````



### Retorno de getGroupsOrderedByExpiration — [start/dados/src/utils/aluguelManager.js:231](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/aluguelManager.js:231>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 331:
````javascript
return resultList;
````

Montagem dos retornos:

Linha 243:
````javascript
resultList = []
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
5907: se (!isOwner && !isSubdono)
5920: se (list.length === 0)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
5924: fmtPrice = Number(g.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
````
Barreiras locais de papel/contexto:

index.js:5907
````javascript
if (!isOwner && !isSubdono) {
          await reply(OWNER_ONLY_MESSAGE);
          break;
        }
````

**Local:** [index.js:5905](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:5905>) até linha 5934.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'painelaluguel':
      case 'aluguelpainel': {
        if (!isOwner && !isSubdono) {
          await reply(OWNER_ONLY_MESSAGE);
          break;
        }

        const list = await getGroupsOrderedByExpiration(nazu);

        let painelText = `📊 *PAINEL DE ALUGUEL DOS GRUPOS* 📊\n\n`;
        painelText += `💡 *Comandos do Painel:*\n`;
        painelText += `• *!aluguel add <id_grupo> <dias>*: Adiciona dias de aluguel\n`;
        painelText += `• *!aluguel valor <id_grupo> <preco>*: Define valor do aluguel (Padrão: R$ 20,00)\n\n`;
        painelText += `📋 *Grupos Cadastrados (${list.length} - ordenados por vencimento):*\n\n`;

        if (list.length === 0) {
          painelText += `Nenhum grupo com aluguel cadastrado.`;
        } else {
          list.forEach((g, idx) => {
            const fmtPrice = Number(g.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
            painelText += `${idx + 1}. *${g.subject}*\n`;
            painelText += `   🆔 \`${g.groupId}\`\n`;
            painelText += `   🗓️ Status: ${g.statusText}\n`;
            painelText += `   💰 Valor Mensal: ${fmtPrice}\n\n`;
          });
        }

        await reply(painelText);
        break;
      }
````

### Funções vinculadas

- [getGroupsOrderedByExpiration — start/dados/src/utils/aluguelManager.js:231](../funcoes/F01180.md)
- [loadAlugueisData — start/dados/src/utils/aluguelManager.js:11](../funcoes/F01172.md)
- [resolveGroupName — start/dados/src/utils/aluguelManager.js:26](../funcoes/F01174.md)
- [saveAlugueisData — start/dados/src/utils/aluguelManager.js:19](../funcoes/F01173.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`list.forEach`, `Number(g.price).toLocaleString`, `Number`


# C0007 — !aluguel

---
**Comando(s):** `!aluguel`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:5941 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:5959 — `reply`:

````javascript
reply(painelText)
````

Envio em index.js:5965 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:5972 — `reply`:

````javascript
reply("❌ Uso correto: *!aluguel add <id_grupo> <dias>*\nExemplo: `!aluguel add 120363... 30` shadow")
````

Envio em index.js:5979 — `reply`:

````javascript
reply(`✅ *Aluguel atualizado com sucesso!*\n\n🆔 *Grupo:* \`${targetGroup}\`\n➕ *Dias Adicionados:* ${daysNum}\n📅 *Nova Expiração:* ${fmtDate}`)
````

Envio em index.js:5981 — `reply`:

````javascript
reply("❌ Erro ao atualizar aluguel do grupo.")
````

Envio em index.js:5988 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:6001 — `reply`:

````javascript
reply("❌ Uso correto: *!aluguel valor <preco>*\nOu: *!aluguel valor <id_grupo> <preco>*\nExemplo: `!aluguel valor 25` ou `!aluguel valor 120363... 25`")
````

Envio em index.js:6008 — `reply`:

````javascript
reply(`✅ *Valor do aluguel atualizado!*\n\n🆔 *Grupo:* \`${res.groupId}\`\n💰 *Novo Valor:* ${fmtV}/mês`)
````

Envio em index.js:6010 — `reply`:

````javascript
reply(`❌ ${res.error || 'Erro ao definir valor.'}`)
````

Envio em index.js:6017 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:6022 — `reply`:

````javascript
reply("❌ Informe o ID do grupo. Exemplo: `!aluguel remover 120363...`")
````

Envio em index.js:6027 — `reply`:

````javascript
reply(`✅ *Aluguel removido do grupo \`${res.groupId}\`!*\n💡 *Nota:* O valor mensal personalizado deste grupo continuará salvo caso ele seja renovado no futuro.`)
````

Envio em index.js:6035 — `reply`:

````javascript
reply(`ℹ️ *STATUS DO ALUGUEL*\n\n💰 *Valor Mensal:* ${fmtP}\n⚡ Para gerar PIX de renovação: *!gerarpixaluguel*\n📞 Para falar com o dono: *!falarcomdono*`)
````

Envio em index.js:6037 — `reply`:

````javascript
reply("💡 *COMANDOS DE ALUGUEL (ADMIN)*\n\n• *!painelaluguel*: Exibe todos os grupos ordenados\n• *!aluguel add <id> <dias>*: Adiciona dias de aluguel\n• *!aluguel valor <id> <preco>*: Define preço do aluguel\n• *!aluguel remover <id>*: Remove o aluguel preservando valor cadastrado")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 5944:
````javascript
list = await getGroupsOrderedByExpiration(nazu)
````

Linha 5945:
````javascript
painelText = `📊 *PAINEL DE ALUGUEL DOS GRUPOS* 📊\n\n`
````

Linha 5946:
````javascript
painelText += `💡 *Comandos do Painel:*\n`
````

Linha 5947:
````javascript
painelText += `• *!aluguel add <id_grupo> <dias>*: Adiciona dias de aluguel\n`
````

Linha 5948:
````javascript
painelText += `• *!aluguel valor <id_grupo> <preco>*: Define valor do aluguel (Padrão: R$ 20,00)\n\n`
````

Linha 5949:
````javascript
painelText += `📋 *Grupos (${list.length}):*\n\n`
````

Linha 5952:
````javascript
fmtPrice = Number(g.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
````

Linha 5953:
````javascript
painelText += `${idx + 1}. *${g.subject}*\n`
````

Linha 5954:
````javascript
painelText += `   🆔 \`${g.groupId}\`\n`
````

Linha 5955:
````javascript
painelText += `   🗓️ Status: ${g.statusText}\n`
````

Linha 5956:
````javascript
painelText += `   💰 Valor: ${fmtPrice}\n\n`
````

Linha 5968:
````javascript
targetGroup = args[1]
````

Linha 5969:
````javascript
daysNum = parseInt(args[2])
````

Linha 5976:
````javascript
res = addGroupRentalDays(targetGroup, daysNum)
````

Linha 5978:
````javascript
fmtDate = new Date(res.newExpiration).toLocaleDateString('pt-BR')
````

Linha 5991:
````javascript
targetGroup = args[1]
````

Linha 5992:
````javascript
priceInput = args[2]
````

Linha 5996:
````javascript
priceInput = targetGroup
````

Linha 5997:
````javascript
targetGroup = from
````

Linha 6005:
````javascript
res = setGroupRentalPrice(targetGroup, priceInput)
````

Linha 6007:
````javascript
fmtV = Number(res.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
````

Linha 6020:
````javascript
targetGroup = args[1] || (isGroup ? from : null)
````

Linha 6026:
````javascript
res = removeGroupRental(targetGroup)
````

Linha 6031:
````javascript
currentGroup = isGroup ? from : (args[0] || '')
````

Linha 6033:
````javascript
currentPrice = getGroupRentalPrice(currentGroup)
````

Linha 6034:
````javascript
fmtP = Number(currentPrice).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
````



### Retorno de getGroupsOrderedByExpiration — [start/dados/src/utils/aluguelManager.js:231](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/aluguelManager.js:231>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 331:
````javascript
return resultList;
````

Montagem dos retornos:

Linha 243:
````javascript
resultList = []
````

### Retorno de addGroupRentalDays — [start/dados/src/utils/aluguelManager.js:129](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/aluguelManager.js:129>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 186:
````javascript
return {
    success: true,
    groupId: normId,
    daysAdded: days,
    newExpiration: newExpiration.toISOString()
  };
````

Montagem dos retornos:

Linha 130:
````javascript
normId = normalizeGroupId(groupId)
````

Linha 133:
````javascript
data = loadAlugueisData()
````

Linha 136:
````javascript
existingKey = data.groups[normId] ? normId : (data.groups[rawId] ? rawId : normId)
````

Linha 137:
````javascript
existingObj = data.groups[existingKey] || {}
````

Linha 139:
````javascript
now = new Date()
````

Linha 140:
````javascript
currentExpiration = null
````

Linha 143:
````javascript
expDate = new Date(existingObj.expiresAt)
````

Linha 145:
````javascript
currentExpiration = expDate
````

Linha 150:
````javascript
baseDate = currentExpiration || now
````

Linha 151:
````javascript
newExpiration = new Date(baseDate.getTime() + days * 24 * 60 * 60 * 1000)
````

### Retorno de setGroupRentalPrice — [start/dados/src/utils/aluguelManager.js:84](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/aluguelManager.js:84>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 87:
````javascript
return { success: false, error: 'Valor inválido. Insira um número maior que zero.' };
````

Linha 110:
````javascript
return {
    success: true,
    groupId: normId,
    price: data.groups[normId].rentalPrice
  };
````

Montagem dos retornos:

Linha 90:
````javascript
normId = normalizeGroupId(groupId)
````

Linha 93:
````javascript
data = loadAlugueisData()
````

### Retorno de removeGroupRental — [start/dados/src/utils/aluguelManager.js:198](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/aluguelManager.js:198>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 202:
````javascript
return { success: true, groupId: normId };
````

Linha 224:
````javascript
return { success: true, groupId: normId };
````

Montagem dos retornos:

Linha 199:
````javascript
normId = normalizeGroupId(groupId)
````

### Retorno de getGroupRentalPrice — [start/dados/src/utils/aluguelManager.js:66](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/aluguelManager.js:66>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 67:
````javascript
return DEFAULT_RENTAL_PRICE;
````

Linha 76:
````javascript
return DEFAULT_RENTAL_PRICE;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
5939: se (subCmd === 'painel')
5940: se (!isOwner && !isSubdono)
5963: se (subCmd === 'add' || subCmd === 'renovar' || subCmd === 'adicionar')
5964: se (!isOwner && !isSubdono)
5971: se (!targetGroup || isNaN(daysNum) || daysNum <= 0)
5977: se (res.success)
5986: se (subCmd === 'valor' || subCmd === 'setvalor' || subCmd === 'preco')
5987: se (!isOwner && !isSubdono)
5995: se (isGroup && targetGroup && (!priceInput || priceInput.trim() === ''))
6000: se (!targetGroup || !priceInput)
6006: se (res.success)
6015: se (subCmd === 'del' || subCmd === 'remover' || subCmd === 'remove')
6016: se (!isOwner && !isSubdono)
6021: se (!targetGroup)
6032: se (currentGroup)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
5952: fmtPrice = Number(g.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
5992: priceInput = args[2]
6033: currentPrice = getGroupRentalPrice(currentGroup)
````
Barreiras locais de papel/contexto:

index.js:5940
````javascript
if (!isOwner && !isSubdono) {
            await reply(OWNER_ONLY_MESSAGE);
            break;
          }
````

index.js:5964
````javascript
if (!isOwner && !isSubdono) {
            await reply(OWNER_ONLY_MESSAGE);
            break;
          }
````

index.js:5987
````javascript
if (!isOwner && !isSubdono) {
            await reply(OWNER_ONLY_MESSAGE);
            break;
          }
````

index.js:6016
````javascript
if (!isOwner && !isSubdono) {
            await reply(OWNER_ONLY_MESSAGE);
            break;
          }
````

**Local:** [index.js:5936](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:5936>) até linha 6040.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'aluguel': {
        const subCmd = args[0] ? args[0].toLowerCase() : 'help';

        if (subCmd === 'painel') {
          if (!isOwner && !isSubdono) {
            await reply(OWNER_ONLY_MESSAGE);
            break;
          }
          const list = await getGroupsOrderedByExpiration(nazu);
          let painelText = `📊 *PAINEL DE ALUGUEL DOS GRUPOS* 📊\n\n`;
          painelText += `💡 *Comandos do Painel:*\n`;
          painelText += `• *!aluguel add <id_grupo> <dias>*: Adiciona dias de aluguel\n`;
          painelText += `• *!aluguel valor <id_grupo> <preco>*: Define valor do aluguel (Padrão: R$ 20,00)\n\n`;
          painelText += `📋 *Grupos (${list.length}):*\n\n`;

          list.forEach((g, idx) => {
            const fmtPrice = Number(g.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
            painelText += `${idx + 1}. *${g.subject}*\n`;
            painelText += `   🆔 \`${g.groupId}\`\n`;
            painelText += `   🗓️ Status: ${g.statusText}\n`;
            painelText += `   💰 Valor: ${fmtPrice}\n\n`;
          });

          await reply(painelText);
          break;
        }

        if (subCmd === 'add' || subCmd === 'renovar' || subCmd === 'adicionar') {
          if (!isOwner && !isSubdono) {
            await reply(OWNER_ONLY_MESSAGE);
            break;
          }
          const targetGroup = args[1];
          const daysNum = parseInt(args[2]);

          if (!targetGroup || isNaN(daysNum) || daysNum <= 0) {
            await reply("❌ Uso correto: *!aluguel add <id_grupo> <dias>*\nExemplo: `!aluguel add 120363... 30` shadow");
            break;
          }

          const res = addGroupRentalDays(targetGroup, daysNum);
          if (res.success) {
            const fmtDate = new Date(res.newExpiration).toLocaleDateString('pt-BR');
            await reply(`✅ *Aluguel atualizado com sucesso!*\n\n🆔 *Grupo:* \`${targetGroup}\`\n➕ *Dias Adicionados:* ${daysNum}\n📅 *Nova Expiração:* ${fmtDate}`);
          } else {
            await reply("❌ Erro ao atualizar aluguel do grupo.");
          }
          break;
        }

        if (subCmd === 'valor' || subCmd === 'setvalor' || subCmd === 'preco') {
          if (!isOwner && !isSubdono) {
            await reply(OWNER_ONLY_MESSAGE);
            break;
          }
          let targetGroup = args[1];
          let priceInput = args[2];

          // Se estiver dentro de um grupo e passar apenas 1 parâmetro (o preço)
          if (isGroup && targetGroup && (!priceInput || priceInput.trim() === '')) {
            priceInput = targetGroup;
            targetGroup = from;
          }

          if (!targetGroup || !priceInput) {
            await reply("❌ Uso correto: *!aluguel valor <preco>*\nOu: *!aluguel valor <id_grupo> <preco>*\nExemplo: `!aluguel valor 25` ou `!aluguel valor 120363... 25`");
            break;
          }

          const res = setGroupRentalPrice(targetGroup, priceInput);
          if (res.success) {
            const fmtV = Number(res.price).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
            await reply(`✅ *Valor do aluguel atualizado!*\n\n🆔 *Grupo:* \`${res.groupId}\`\n💰 *Novo Valor:* ${fmtV}/mês`);
          } else {
            await reply(`❌ ${res.error || 'Erro ao definir valor.'}`);
          }
          break;
        }

        if (subCmd === 'del' || subCmd === 'remover' || subCmd === 'remove') {
          if (!isOwner && !isSubdono) {
            await reply(OWNER_ONLY_MESSAGE);
            break;
          }
          const targetGroup = args[1] || (isGroup ? from : null);
          if (!targetGroup) {
            await reply("❌ Informe o ID do grupo. Exemplo: `!aluguel remover 120363...`");
            break;
          }

          const res = removeGroupRental(targetGroup);
          await reply(`✅ *Aluguel removido do grupo \`${res.groupId}\`!*\n💡 *Nota:* O valor mensal personalizado deste grupo continuará salvo caso ele seja renovado no futuro.`);
          break;
        }

        const currentGroup = isGroup ? from : (args[0] || '');
        if (currentGroup) {
          const currentPrice = getGroupRentalPrice(currentGroup);
          const fmtP = Number(currentPrice).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
          await reply(`ℹ️ *STATUS DO ALUGUEL*\n\n💰 *Valor Mensal:* ${fmtP}\n⚡ Para gerar PIX de renovação: *!gerarpixaluguel*\n📞 Para falar com o dono: *!falarcomdono*`);
        } else {
          await reply("💡 *COMANDOS DE ALUGUEL (ADMIN)*\n\n• *!painelaluguel*: Exibe todos os grupos ordenados\n• *!aluguel add <id> <dias>*: Adiciona dias de aluguel\n• *!aluguel valor <id> <preco>*: Define preço do aluguel\n• *!aluguel remover <id>*: Remove o aluguel preservando valor cadastrado");
        }
        break;
      }
````

### Funções vinculadas

- [getGroupsOrderedByExpiration — start/dados/src/utils/aluguelManager.js:231](../funcoes/F01180.md)
- [addGroupRentalDays — start/dados/src/utils/aluguelManager.js:129](../funcoes/F01178.md)
- [setGroupRentalPrice — start/dados/src/utils/aluguelManager.js:84](../funcoes/F01177.md)
- [removeGroupRental — start/dados/src/utils/aluguelManager.js:198](../funcoes/F01179.md)
- [getGroupRentalPrice — start/dados/src/utils/aluguelManager.js:66](../funcoes/F01176.md)
- [loadAlugueisData — start/dados/src/utils/aluguelManager.js:11](../funcoes/F01172.md)
- [resolveGroupName — start/dados/src/utils/aluguelManager.js:26](../funcoes/F01174.md)
- [saveAlugueisData — start/dados/src/utils/aluguelManager.js:19](../funcoes/F01173.md)
- [normalizeGroupId — start/dados/src/utils/aluguelManager.js:53](../funcoes/F01175.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`args[0].toLowerCase`, `list.forEach`, `Number(g.price).toLocaleString`, `Number`, `parseInt`, `isNaN`, `new Date(res.newExpiration).toLocaleDateString`, `priceInput.trim`, `Number(res.price).toLocaleString`, `Number(currentPrice).toLocaleString`


# C0008 — !gerarpixaluguel

---
**Comando(s):** `!gerarpixaluguel` / `!renovaraluguel` / `!pixaluguel`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6046 — `reply`:

````javascript
reply("❌ Este comando deve ser usado dentro do grupo que deseja renovar!")
````

Envio em index.js:6067 — `reply`:

````javascript
reply(`❌ Ocorreu um erro ao gerar o PIX: ${res.error || 'Tente novamente em instantes.'}`)
````

Envio em index.js:6077 — `sendMessage`:

````javascript
nazu.sendMessage(from, { image: imageBuffer }, { quoted: info })
````

Envio em index.js:6084 — `sendMessage`:

````javascript
nazu.sendMessage(from, { text: cleanQr })
````

Envio em index.js:6086 — `reply`:

````javascript
reply("❌ O código PIX Copia e Cola não pôde ser obtido. Tente novamente em instantes.")
````

Envio em index.js:6091 — `reply`:

````javascript
reply("❌ Erro interno ao gerar PIX do aluguel.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 6050:
````javascript
rentalPrice = getGroupRentalPrice(from)
````

Linha 6051:
````javascript
groupName = groupMetadata?.subject || 'Grupo'
````

Linha 6054:
````javascript
res = await createPayment({
            userId: sender,
            jid: from,
            amount: rentalPrice,
            description: `Aluguel do grupo ${groupName}`,
            customData: {
              type: 'aluguel_grupo',
              groupId: from,
              requestedBy: sender
            }
          })
````

Linha 6071:
````javascript
cleanQr = String(res.qrCode || res.payment?.qrCode || '').trim()
````

Linha 6072:
````javascript
qrCodeBase64 = res.qrCodeBase64 || res.payment?.qrCodeBase64 || null
````

Linha 6076:
````javascript
imageBuffer = Buffer.from(qrCodeBase64, 'base64')
````



### Retorno de getGroupRentalPrice — [start/dados/src/utils/aluguelManager.js:66](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/aluguelManager.js:66>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 67:
````javascript
return DEFAULT_RENTAL_PRICE;
````

Linha 76:
````javascript
return DEFAULT_RENTAL_PRICE;
````

### Retorno de createPayment — [start/dados/src/utils/pixManager.js:60](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pixManager.js:60>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 70:
````javascript
return result;
````

Linha 94:
````javascript
return {
    success: true,
    payment: record,
    id: result.id,
    qrCode: result.qrCode,
    qrCodeBase64: result.qrCodeBase64
  };
````

Montagem dos retornos:

Linha 61:
````javascript
result = await createPixPayment({
    amount: amount,
    description: description,
    payerEmail: `${userId.replace(/[^0-9]/g, '')}@bot.com`,
    externalReference: userId,
    metadata: { userId, jid, ...customData }
  })
````

Linha 74:
````javascript
record = {
    id: String(result.id),
    userId: userId,
    jid: jid || userId,
    amount: result.amount,
    description: result.description,
    status: result.status, // 'pending'
    statusDetail: result.statusDetail,
    qrCode: result.qrCode,
    qrCodeBase64: result.qrCodeBase64,
    ticketUrl: result.ticketUrl,
    expirationDate: result.expirationDate,
    createdAt: new Date().toISOString(),
    approvedAt: null,
    customData: customData
  }
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: imageBuffer (linha 6077)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
6045: se (!isGroup)
6066: se (!res.success)
6074: se (qrCodeBase64)
6083: se (cleanQr)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
6050: rentalPrice = getGroupRentalPrice(from)
````
Barreiras locais de papel/contexto:

index.js:6045
````javascript
if (!isGroup) {
          await reply("❌ Este comando deve ser usado dentro do grupo que deseja renovar!");
          break;
        }
````

**Local:** [index.js:6042](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6042>) até linha 6094.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'gerarpixaluguel':
      case 'renovaraluguel':
      case 'pixaluguel': {
        if (!isGroup) {
          await reply("❌ Este comando deve ser usado dentro do grupo que deseja renovar!");
          break;
        }

        const rentalPrice = getGroupRentalPrice(from);
        const groupName = groupMetadata?.subject || 'Grupo';

        try {
          const res = await createPayment({
            userId: sender,
            jid: from,
            amount: rentalPrice,
            description: `Aluguel do grupo ${groupName}`,
            customData: {
              type: 'aluguel_grupo',
              groupId: from,
              requestedBy: sender
            }
          });

          if (!res.success) {
            await reply(`❌ Ocorreu um erro ao gerar o PIX: ${res.error || 'Tente novamente em instantes.'}`);
            break;
          }

          const cleanQr = String(res.qrCode || res.payment?.qrCode || '').trim();
          const qrCodeBase64 = res.qrCodeBase64 || res.payment?.qrCodeBase64 || null;

          if (qrCodeBase64) {
            try {
              const imageBuffer = Buffer.from(qrCodeBase64, 'base64');
              await nazu.sendMessage(from, { image: imageBuffer }, { quoted: info });
            } catch (errImg) {
              console.error('❌ Erro ao enviar imagem do QR Code:', errImg);
            }
          }

          if (cleanQr) {
            await nazu.sendMessage(from, { text: cleanQr });
          } else {
            await reply("❌ O código PIX Copia e Cola não pôde ser obtido. Tente novamente em instantes.");
          }

        } catch (errPixAlg) {
          console.error('❌ Erro ao gerar PIX do aluguel:', errPixAlg);
          await reply("❌ Erro interno ao gerar PIX do aluguel.");
        }
        break;
      }
````

### Funções vinculadas

- [getGroupRentalPrice — start/dados/src/utils/aluguelManager.js:66](../funcoes/F01176.md)
- [createPayment — start/dados/src/utils/pixManager.js:60](../funcoes/F01564.md)
- [loadAlugueisData — start/dados/src/utils/aluguelManager.js:11](../funcoes/F01172.md)
- [normalizeGroupId — start/dados/src/utils/aluguelManager.js:53](../funcoes/F01175.md)
- [createPixPayment — start/dados/src/utils/mercadopago.js:38](../funcoes/F01472.md)
- [loadPixData — start/dados/src/utils/pixManager.js:22](../funcoes/F01561.md)
- [savePixData — start/dados/src/utils/pixManager.js:38](../funcoes/F01562.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [getAccessToken — start/dados/src/utils/mercadopago.js:14](../funcoes/F01471.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`String(res.qrCode || res.payment?.qrCode || '').trim`, `String`, `Buffer.from`, `console.error`


# C0009 — !falarcomdono

---
**Comando(s):** `!falarcomdono` / `!donobot` / `!contatodono`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6109 — `reply`:

````javascript
reply(ownerMsg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 6099:
````javascript
ownerNumber = config.numerodono || '5516993563248'
````

Linha 6100:
````javascript
ownerName = config.nomedono || 'Dono do Bot'
````

Linha 6101:
````javascript
cleanNum = ownerNumber.replace(/[^\d]/g, '')
````

Linha 6103:
````javascript
ownerMsg = `📞 *CONTATO DO DONO DO BOT* 📞\n\n` +
          `👤 *Nome:* ${ownerName}\n` +
          `📱 *Número:* +${cleanNum}\n` +
          `💬 *Link Direto WhatsApp:* https://wa.me/${cleanNum}\n\n` +
          `💖 Qualquer dúvida ou suporte para renovação manual, entre em contato pelo link acima!`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6096](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6096>) até linha 6111.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'falarcomdono':
      case 'donobot':
      case 'contatodono': {
        const ownerNumber = config.numerodono || '5516993563248';
        const ownerName = config.nomedono || 'Dono do Bot';
        const cleanNum = ownerNumber.replace(/[^\d]/g, '');

        let ownerMsg = `📞 *CONTATO DO DONO DO BOT* 📞\n\n` +
          `👤 *Nome:* ${ownerName}\n` +
          `📱 *Número:* +${cleanNum}\n` +
          `💬 *Link Direto WhatsApp:* https://wa.me/${cleanNum}\n\n` +
          `💖 Qualquer dúvida ou suporte para renovação manual, entre em contato pelo link acima!`;

        await reply(ownerMsg);
        break;
      }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`ownerNumber.replace`


# C0010 — !menuquiz

---
**Comando(s):** `!menuquiz` / `!quizmenu`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6120 — `sendMenuWithMedia`:

````javascript
sendMenuWithMedia('quiz', menuQuiz)
````

Envio em index.js:6123 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao carregar o menu de quiz")
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendMenuWithMedia('quiz', menuQuiz)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6117](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6117>) até linha 6126.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'menuquiz':
      case 'quizmenu': {
        try {
          await sendMenuWithMedia('quiz', menuQuiz);
        } catch (error) {
          console.error('Erro ao enviar menu de quiz:', error);
          await reply("❌ Ocorreu um erro ao carregar o menu de quiz");
        }
        break;
      }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0011 — !quizdono

---
**Comando(s):** `!quizdono`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:6130 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:6134 — `sendMenuWithMedia`:

````javascript
sendMenuWithMedia('quizdono', menuQuizDono)
````

Envio em index.js:6137 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao carregar o menu quiz dono")
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendMenuWithMedia('quizdono', menuQuizDono)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
6129: se (!isOwner && !isSubdono)
````
Barreiras locais de papel/contexto:

index.js:6129
````javascript
if (!isOwner && !isSubdono) {
          await reply(OWNER_ONLY_MESSAGE);
          break;
        }
````

**Local:** [index.js:6128](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6128>) até linha 6140.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'quizdono': {
        if (!isOwner && !isSubdono) {
          await reply(OWNER_ONLY_MESSAGE);
          break;
        }
        try {
          await sendMenuWithMedia('quizdono', menuQuizDono);
        } catch (error) {
          console.error('Erro ao enviar menu quiz dono:', error);
          await reply("❌ Ocorreu um erro ao carregar o menu quiz dono");
        }
        break;
      }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0012 — !spawnquiz

---
**Comando(s):** `!spawnquiz` / `!quizspawn`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:6145 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:6149 — `reply`:

````javascript
reply('❌ Este comando deve ser executado dentro de um grupo.')
````

Envio em index.js:6152 — `reply`:

````javascript
reply('⏳ *Forçando spawn da pergunta de Quiz no grupo...*')
````

Envio em index.js:6155 — `reply`:

````javascript
reply(`❌ Erro ao forçar spawn: ${res.reason}`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 6153:
````javascript
res = await spawnQuizQuestion(from, nazu, true)
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### sendPollMessage — [start/dados/src/utils/pollHelper.js:8](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pollHelper.js:8>)

Envio em start/dados/src/utils/pollHelper.js:13 — `sendMessage`:

````javascript
sock.sendMessage(jid, {
      poll: {
        name,
        values,
        selectableCount
      }
    }, options)
````

Envio em start/dados/src/utils/pollHelper.js:44 — `relayMessage`:

````javascript
sock.relayMessage(jid, waMsg.message, { messageId: waMsg.key.id })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25:
````javascript
messageSecret = crypto.randomBytes(32)
````

Linha 26:
````javascript
pollCreationMessage = {
        name: name,
        selectableOptionsCount: selectableCount,
        options: (values || []).map(val => ({ optionName: typeof val === 'string' ? val : (val.optionName || String(val)) }))
      }
````

Linha 32:
````javascript
messageContent = {
        pollCreationMessageV3: pollCreationMessage,
        messageContextInfo: {
          messageSecret
        }
      }
````

Linha 39:
````javascript
waMsg = generateWAMessageFromContent(jid, messageContent, {
        userJid: sock.user?.id || sock.user?.jid,
        quoted: options.quoted
      })
````


#### finishPoll — [start/dados/src/utils/quizGameManager.js:393](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/quizGameManager.js:393>)

Envio em start/dados/src/utils/quizGameManager.js:581 — `sendMessage`:

````javascript
sock.sendMessage(groupId, { text: resultMsg, mentions })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 436:
````javascript
correctLetter = questionObj.answer
````

Linha 437:
````javascript
optionsMap = questionObj.options
````

Linha 439:
````javascript
pointsWin = difficulty === 'facil' ? 10 : (difficulty === 'medio' ? 15 : 20)
````

Linha 440:
````javascript
pointsLoss = 5
````

Linha 467:
````javascript
scoresData = getQuizScoresData()
````

Linha 468:
````javascript
users = scoresData.users || {}
````

Linha 505:
````javascript
diffNote = ''
````

Linha 513:
````javascript
diffNote = '📈 *Dificuldade aumentada!* A maioria acertou. Próxima pergunta será de nível *MÉDIO*! 🟡'
````

Linha 516:
````javascript
diffNote = '📈 *Dificuldade aumentada!* A maioria acertou. Próxima pergunta será de nível *DIFÍCIL*! 🔴'
````

Linha 518:
````javascript
diffNote = '🔥 *Dificuldade Mantida no Nível MÁXIMO (DIFÍCIL)*! A maioria acertou!'
````

Linha 523:
````javascript
diffNote = '📉 *Dificuldade reduzida!* A maioria errou. Próxima pergunta será de nível *MÉDIO*! 🟡'
````

Linha 526:
````javascript
diffNote = '📉 *Dificuldade reduzida!* A maioria errou. Próxima pergunta será de nível *FÁCIL*! 🟢'
````

Linha 528:
````javascript
diffNote = '❄️ *Dificuldade Mantida no Nível FÁCIL*!'
````

Linha 531:
````javascript
diffNote = '⚖️ *Dificuldade mantida!* Empate na votação.'
````

Linha 541:
````javascript
mentions = []
````

Linha 542:
````javascript
resultMsg = `🏁 *RESULTADO DO QUIZ GAME* 🏁\n`
````

Linha 543:
````javascript
resultMsg += `─────────────────────────────\n`
````

Linha 544:
````javascript
resultMsg += `📌 *Tópico:* ${topicName}\n`
````

Linha 545:
````javascript
resultMsg += `❓ *Pergunta:* ${questionObj.question}\n\n`
````

Linha 546:
````javascript
resultMsg += `✅ *Resposta Correta:* Opção ${correctLetter}) ${optionsMap[correctLetter]}\n`
````

Linha 547:
````javascript
resultMsg += `💡 *Explicação:* ${questionObj.explanation}\n`
````

Linha 548:
````javascript
resultMsg += `─────────────────────────────\n\n`
````

Linha 550:
````javascript
resultMsg += `🎯 *ACERTARAM (+${pointsWin} pts):*\n`
````

Linha 552:
````javascript
resultMsg += `  _Ninguém acertou esta pergunta._\n`
````

Linha 555:
````javascript
cleanJid = normalizeJid(v)
````

Linha 556:
````javascript
num = cleanJid.split('@')[0]
````

Linha 557:
````javascript
uName = users[cleanJid]?.name || users[v]?.name || 'Jogador'
````

Linha 558:
````javascript
resultMsg += `  • @${num} (${uName}) ── +${pointsWin} pts\n`
````

Linha 563:
````javascript
resultMsg += `\n❌ *ERRARAM (-${pointsLoss} pts):*\n`
````

Linha 565:
````javascript
resultMsg += `  _Ninguém errou!_\n`
````

Linha 568:
````javascript
cleanJid = normalizeJid(v)
````

Linha 569:
````javascript
num = cleanJid.split('@')[0]
````

Linha 570:
````javascript
uName = users[cleanJid]?.name || users[v]?.name || 'Jogador'
````

Linha 571:
````javascript
resultMsg += `  • @${num} (${uName}) ── -${pointsLoss} pts\n`
````

Linha 576:
````javascript
resultMsg += `\n─────────────────────────────\n`
````

Linha 577:
````javascript
resultMsg += `${diffNote}\n`
````

Linha 578:
````javascript
resultMsg += `⏱️ *Próximo Quiz automático em 15 minutos!*`
````


### Retorno de spawnQuizQuestion — [start/dados/src/utils/quizGameManager.js:590](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/quizGameManager.js:590>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 592:
````javascript
return { success: false, reason: 'Socket do bot não disponível' };
````

Linha 623:
````javascript
return { success: false, reason: `Não foram encontradas questões para o tópico '${resolvedKey}'.` };
````

Linha 672:
````javascript
return { success: true, pollId, game: questionObj.game, question: questionObj.question };
````

Linha 675:
````javascript
return { success: false, reason: err.message };
````

Montagem dos retornos:

Linha 591:
````javascript
sock = sockOverride || currentSocket
````

Linha 594:
````javascript
normId = normalizeGroupId(groupId)
````

Linha 595:
````javascript
groupsData = getQuizGroupsData()
````

Linha 596:
````javascript
groupConfig = groupsData[normId] || { enabled: true, topic: 'sortido', currentDifficulty: 'facil' }
````

Linha 598:
````javascript
selectedTopicKey = groupConfig.topic || 'sortido'
````

Linha 599:
````javascript
resolvedKey = selectedTopicKey
````

Linha 601:
````javascript
topicDef = TOPICS_MAP[selectedTopicKey]
````

Linha 605:
````javascript
allTopicKeys = Object.keys(TOPICS_MAP).filter(k => !TOPICS_MAP[k].isCategory)
````

Linha 606:
````javascript
resolvedKey = allTopicKeys[Math.floor(Math.random() * allTopicKeys.length)]
````

Linha 608:
````javascript
resolvedKey = topicDef.subKeys[Math.floor(Math.random() * topicDef.subKeys.length)]
````

Linha 612:
````javascript
difficulty = groupConfig.currentDifficulty || 'facil'
````

Linha 616:
````javascript
handleResetTopic = (resetKey) => {
    groupConfig.usedQuestions = groupConfig.usedQuestions.filter(qId => typeof qId === 'string' && !qId.startsWith(`${resetKey}_`));
  }
````

Linha 620:
````javascript
questionObj = getRandomQuizQuestion(resolvedKey, difficulty, groupConfig.usedQuestions, handleResetTopic)
````

Linha 632:
````javascript
diffEmoji = difficulty === 'facil' ? '🟢 FÁCIL' : (difficulty === 'medio' ? '🟡 MÉDIO' : '🔴 DIFÍCIL')
````

Linha 633:
````javascript
pointsWin = difficulty === 'facil' ? 10 : (difficulty === 'medio' ? 15 : 20)
````

Linha 635:
````javascript
pollName = `🧠 QUIZ GAME • 🏆 ${questionObj.game}\n\n❓ ${questionObj.question}\n\n📊 Dificuldade: ${diffEmoji} (+${pointsWin} pts)\n⏱️ Responda na enquete em 2 Minutos!`
````

Linha 637:
````javascript
values = [
    `A) ${questionObj.options.A}`,
    `B) ${questionObj.options.B}`,
    `C) ${questionObj.options.C}`,
    `D) ${questionObj.options.D}`
  ]
````

Linha 645:
````javascript
sentMsg = await sendPollMessage(sock, normId, {
      name: pollName,
      values: values,
      selectableCount: 1
    })
````

Linha 651:
````javascript
pollId = sentMsg.key.id
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função sendPollMessage:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função finishPoll:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
6144: se (!isOwner && !isSubdono)
6148: se (!isGroup)
6154: se (!res.success)
````
Barreiras locais de papel/contexto:

index.js:6144
````javascript
if (!isOwner && !isSubdono) {
          await reply(OWNER_ONLY_MESSAGE);
          break;
        }
````

index.js:6148
````javascript
if (!isGroup) {
          await reply('❌ Este comando deve ser executado dentro de um grupo.');
          break;
        }
````

**Local:** [index.js:6142](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6142>) até linha 6158.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'spawnquiz':
      case 'quizspawn': {
        if (!isOwner && !isSubdono) {
          await reply(OWNER_ONLY_MESSAGE);
          break;
        }
        if (!isGroup) {
          await reply('❌ Este comando deve ser executado dentro de um grupo.');
          break;
        }
        await reply('⏳ *Forçando spawn da pergunta de Quiz no grupo...*');
        const res = await spawnQuizQuestion(from, nazu, true);
        if (!res.success) {
          await reply(`❌ Erro ao forçar spawn: ${res.reason}`);
        }
        break;
      }
````

### Funções vinculadas

- [spawnQuizQuestion — start/dados/src/utils/quizGameManager.js:590](../funcoes/F01584.md)
- [normalizeGroupId — start/dados/src/utils/quizGameManager.js:204](../funcoes/F01574.md)
- [getQuizGroupsData — start/dados/src/utils/quizGameManager.js:212](../funcoes/F01575.md)
- [getRandomQuizQuestion — start/dados/src/utils/quizManager.js:34](../funcoes/F01591.md)
- [sendPollMessage — start/dados/src/utils/pollHelper.js:8](../funcoes/F01572.md)
- [saveQuizGroupsData — start/dados/src/utils/quizGameManager.js:219](../funcoes/F01576.md)
- [finishPoll — start/dados/src/utils/quizGameManager.js:393](../funcoes/F01583.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [loadGameQuizData — start/dados/src/utils/quizManager.js:22](../funcoes/F01590.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [safeDecryptPollVote — start/dados/src/utils/quizGameManager.js:283](../funcoes/F01581.md)
- [getQuizScoresData — start/dados/src/utils/quizGameManager.js:226](../funcoes/F01577.md)
- [saveQuizScoresData — start/dados/src/utils/quizGameManager.js:259](../funcoes/F01578.md)
- [normalizeJid — start/dados/src/utils/quizGameManager.js:273](../funcoes/F01580.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)


# C0013 — !quizrank

---
**Comando(s):** `!quizrank` / `!quiztop` / `!rankquiz` / `!topquiz` / `!quiz`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:6170 — `sendMenuWithMedia`:

````javascript
sendMenuWithMedia('quiz', menuQuiz)
````

Envio em index.js:6173 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao carregar o menu de quiz")
````

Envio em index.js:6180 — `reply`:

````javascript
reply('❌ O Quiz só pode ser ativado dentro de um grupo.')
````

Envio em index.js:6184 — `reply`:

````javascript
reply('❌ Apenas administradores do grupo podem ativar/desativar o Quiz.')
````

Envio em index.js:6196 — `reply`:

````javascript
reply(`🛑 *Quiz Game Desativado no Grupo!*\n\nOs spawns automáticos a cada 15 minutos foram pausados.`)
````

Envio em index.js:6202 — `reply`:

````javascript
reply(`❌ *Tópico ou Categoria inválido!*\n\n💡 Use *${prefixo}quiz topicos* para listar todas as opções disponíveis.\n\nExemplo: \`${prefixo}quiz ativar mobile_legends\` ou \`${prefixo}quiz ativar futebol\``)
````

Envio em index.js:6211 — `reply`:

````javascript
reply(`🔄 *TÓPICO DO QUIZ ATUALIZADO!* 🎉\n\n📌 *Novo Tópico:* ${tName}\n⏱️ *Próximo Quiz:* Em 15 minutos ou use \`${prefixo}quiz spawn\` para testar.`)
````

Envio em index.js:6213 — `reply`:

````javascript
reply(`✅ *QUIZ GAME ATIVADO NO GRUPO!* 🎉\n\n📌 *Tópico / Categoria:* ${tName}\n📊 *Dificuldade Inicial:* 🟢 FÁCIL (+10 pts por acerto / -5 por erro)\n⏱️ *Frequência:* Pergunta enviada a cada 15 minutos!\n\n⏳ *Enviando a primeira pergunta de teste...*`)
````

Envio em index.js:6221 — `reply`:

````javascript
reply('❌ Este comando deve ser usado dentro de um grupo.')
````

Envio em index.js:6225 — `reply`:

````javascript
reply('❌ Apenas administradores do grupo podem desativar o Quiz.')
````

Envio em index.js:6234 — `reply`:

````javascript
reply(`🛑 *O Quiz Game já está desativado neste grupo!*`)
````

Envio em index.js:6239 — `reply`:

````javascript
reply(`🛑 *Quiz Game Desativado no Grupo!*\n\nOs spawns automáticos a cada 15 minutos foram pausados.`)
````

Envio em index.js:6245 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:6249 — `reply`:

````javascript
reply('❌ Este comando deve ser usado dentro de um grupo.')
````

Envio em index.js:6254 — `reply`:

````javascript
reply(`❌ Erro ao forçar spawn: ${res.reason}`)
````

Envio em index.js:6282 — `reply`:

````javascript
reply(tMsg)
````

Envio em index.js:6288 — `reply`:

````javascript
reply('❌ Este comando deve ser usado dentro de um grupo.')
````

Envio em index.js:6306 — `reply`:

````javascript
reply(sMsg)
````

Envio em index.js:6312 — `reply`:

````javascript
reply('❌ Este comando deve ser executado dentro de um grupo.')
````

Envio em index.js:6336 — `reply`:

````javascript
reply('📭 *Nenhum jogador pontuou no Quiz deste grupo ainda!* Aguarde o próximo spawn.')
````

Envio em index.js:6354 — `sendMessage`:

````javascript
nazu.sendMessage(from, { text: rMsg, mentions }, { quoted: info })
````

Envio em index.js:6387 — `reply`:

````javascript
reply(`📭 *Nenhum registro encontrado no Ranking Global ${topicFilter ? `para '${topicFilter}'` : ''}.*`)
````

Envio em index.js:6407 — `sendMessage`:

````javascript
nazu.sendMessage(from, { text: rMsg, mentions }, { quoted: info })
````

Envio em index.js:6416 — `reply`:

````javascript
reply('👤 *Você ainda não possui pontos no Quiz Game!* Responda às enquetes nos grupos para subir no ranking.')
````

Envio em index.js:6438 — `reply`:

````javascript
reply(pMsg)
````

Envio em index.js:6442 — `reply`:

````javascript
reply(`❓ Comando sub-opção não reconhecida. Use *${prefixo}quiz menu* ou *${prefixo}quiz topicos*.`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 6188:
````javascript
normId = from.includes('@g.us') ? from : `${from}@g.us`
````

Linha 6189:
````javascript
groupsData = getQuizGroupsData()
````

Linha 6190:
````javascript
currentCfg = groupsData[normId] || { enabled: false, topic: 'sortido' }
````

Linha 6200:
````javascript
topicArg = (args[1] || currentCfg.topic || 'sortido').toLowerCase()
````

Linha 6207:
````javascript
cfg = setGroupQuizStatus(from, true, topicArg)
````

Linha 6208:
````javascript
tName = TOPICS_MAP[topicArg].name
````

Linha 6229:
````javascript
normId = from.includes('@g.us') ? from : `${from}@g.us`
````

Linha 6230:
````javascript
groupsData = getQuizGroupsData()
````

Linha 6231:
````javascript
currentCfg = groupsData[normId]
````

Linha 6252:
````javascript
res = await spawnQuizQuestion(from, nazu, true)
````

Linha 6260:
````javascript
tMsg = `🧠 *CATEGORIAS E TÓPICOS DISPONÍVEIS DO QUIZ* 🧠\n`
````

Linha 6261:
````javascript
tMsg += `─────────────────────────────\n`
````

Linha 6262:
````javascript
tMsg += `💡 *Conjuntos Sortidos por Categoria:*\n`
````

Linha 6263:
````javascript
tMsg += `• \`jogos_mobile\` ── 🎮 Jogos Mobile\n`
````

Linha 6264:
````javascript
tMsg += `• \`jogos_pc\` ── 🖥️ Jogos PC / Console\n`
````

Linha 6265:
````javascript
tMsg += `• \`esportes\` ── ⚽ Esportes (Futebol, NBA, F1, UFC)\n`
````

Linha 6266:
````javascript
tMsg += `• \`musica\` ── 🎵 Música (Funk, Rap, K-Pop, etc.)\n`
````

Linha 6267:
````javascript
tMsg += `• \`entretenimento\` ── 🎬 Filmes, Séries, Marvel, DC\n`
````

Linha 6268:
````javascript
tMsg += `• \`anime\` ── 🇯🇵 Naruto, One Piece, DBZ, etc.\n`
````

Linha 6269:
````javascript
tMsg += `• \`internet\` ── 📱 TikTok, YouTube, Instagram, Memes\n`
````

Linha 6270:
````javascript
tMsg += `• \`trivia\` ── 🧠 Curiosidades, Ciência, História, Geografia\n`
````

Linha 6271:
````javascript
tMsg += `• \`sortido\` ── 🎲 Todos os Tópicos (Geral)\n\n`
````

Linha 6272:
````javascript
tMsg += `🎮 *Tópicos Individuais Específicos:*\n`
````

Linha 6273:
````javascript
tMsg += `• *Mobile:* \`mobile_legends\`, \`honor_of_kings\`, \`wild_rift\`, \`free_fire\`, \`pubg_mobile\`, \`cod_mobile\`, \`clash_royale\`, \`clash_of_clans\`, \`brawl_stars\`, \`genshin_impact\`, \`pokemon_go\`, \`roblox\`\n`
````

Linha 6274:
````javascript
tMsg += `• *PC/Console:* \`league_of_legends\`, \`cs2\`, \`valorant\`, \`fortnite\`, \`minecraft\`, \`gta\`, \`pokemon\`, \`call_of_duty\`, \`resident_evil\`, \`fnaf\`, \`world_of_warcraft\`, \`dota_2\`\n`
````

Linha 6275:
````javascript
tMsg += `• *Esportes:* \`futebol\`, \`nba\`, \`f1\`, \`ufc\`\n`
````

Linha 6276:
````javascript
tMsg += `• *Música:* \`funk\`, \`rap\`, \`kpop\`, \`sertanejo\`, \`musica_internacional\`\n`
````

Linha 6277:
````javascript
tMsg += `• *Entretenimento:* \`filmes\`, \`series\`, \`marvel\`, \`dc\`\n`
````

Linha 6278:
````javascript
tMsg += `• *Anime:* \`naruto\`, \`one_piece\`, \`dragon_ball\`, \`demon_slayer\`, \`jujutsu_kaisen\`\n`
````

Linha 6279:
````javascript
tMsg += `• *Internet:* \`tiktok\`, \`youtube\`, \`instagram\`, \`memes\`\n`
````

Linha 6280:
````javascript
tMsg += `• *Trivia:* \`curiosidades\`, \`ciencia\`, \`historia\`, \`geografia\`\n\n`
````

Linha 6281:
````javascript
tMsg += `📌 *Para ativar no grupo:* \`${prefixo}quiz ativar <nome_do_topico>\``
````

Linha 6291:
````javascript
normId = from.includes('@g.us') ? from : `${from}@g.us`
````

Linha 6292:
````javascript
groupsData = getQuizGroupsData()
````

Linha 6293:
````javascript
cfg = groupsData[normId] || { enabled: false, topic: 'sortido', currentDifficulty: 'facil', totalQuestions: 0, totalCorrect: 0, totalWrong: 0 }
````

Linha 6294:
````javascript
topicInfo = TOPICS_MAP[cfg.topic] || { name: cfg.topic }
````

Linha 6295:
````javascript
diffText = cfg.currentDifficulty === 'facil' ? '🟢 FÁCIL' : (cfg.currentDifficulty === 'medio' ? '🟡 MÉDIO' : '🔴 DIFÍCIL')
````

Linha 6297:
````javascript
sMsg = `📊 *STATUS DO QUIZ NO GRUPO* 📊\n`
````

Linha 6298:
````javascript
sMsg += `─────────────────────────────\n`
````

Linha 6299:
````javascript
sMsg += `⚡ *Status:* ${cfg.enabled ? '🟢 ATIVO (Spawns a cada 15m)' : '🔴 INATIVO'}\n`
````

Linha 6300:
````javascript
sMsg += `📌 *Tópico / Categoria:* ${topicInfo.name}\n`
````

Linha 6301:
````javascript
sMsg += `📊 *Dificuldade Atual:* ${diffText}\n`
````

Linha 6302:
````javascript
sMsg += `❓ *Perguntas Respondidas:* ${cfg.totalQuestions || 0}\n`
````

Linha 6303:
````javascript
sMsg += `✅ *Total de Acertos do Grupo:* ${cfg.totalCorrect || 0}\n`
````

Linha 6304:
````javascript
sMsg += `❌ *Total de Erros do Grupo:* ${cfg.totalWrong || 0}\n`
````

Linha 6315:
````javascript
normId = from.includes('@g.us') ? from : `${from}@g.us`
````

Linha 6316:
````javascript
scoresData = getQuizScoresData()
````

Linha 6321:
````javascript
cleanJid = uJid.split(':')[0].split('@')[0] + (uJid.includes('@lid') ? '@lid' : '@s.whatsapp.net')
````

Linha 6341:
````javascript
mentions = []
````

Linha 6342:
````javascript
rMsg = `🏆 *RANKING DE QUIZ DO GRUPO* 🏆\n`
````

Linha 6343:
````javascript
rMsg += `─────────────────────────────\n`
````

Linha 6345:
````javascript
medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟']
````

Linha 6347:
````javascript
cleanJid = u.jid.split(':')[0].split('@')[0] + (u.jid.includes('@lid') ? '@lid' : '@s.whatsapp.net')
````

Linha 6348:
````javascript
num = cleanJid.split('@')[0]
````

Linha 6349:
````javascript
rMsg += `${medals[idx]} ${idx + 1}º @${num} (${u.name})\n`
````

Linha 6350:
````javascript
rMsg += `   └─ 🎯 *${u.points} pts* (${u.correct} acertos | ${u.wrong} erros)\n\n`
````

Linha 6359:
````javascript
topicFilter = (args[1] || '').toLowerCase()
````

Linha 6360:
````javascript
scoresData = getQuizScoresData()
````

Linha 6365:
````javascript
cleanJid = uJid.split(':')[0].split('@')[0] + (uJid.includes('@lid') ? '@lid' : '@s.whatsapp.net')
````

Linha 6392:
````javascript
mentions = []
````

Linha 6393:
````javascript
filterName = topicFilter && TOPICS_MAP[topicFilter] ? `[${TOPICS_MAP[topicFilter].name}]` : '[Geral]'
````

Linha 6395:
````javascript
rMsg = `🌐 *RANKING GLOBAL DE QUIZ* ${filterName} 🌐\n`
````

Linha 6396:
````javascript
rMsg += `─────────────────────────────\n`
````

Linha 6398:
````javascript
medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟']
````

Linha 6400:
````javascript
cleanJid = u.jid.split(':')[0].split('@')[0] + (u.jid.includes('@lid') ? '@lid' : '@s.whatsapp.net')
````

Linha 6401:
````javascript
num = cleanJid.split('@')[0]
````

Linha 6402:
````javascript
rMsg += `${medals[idx]} ${idx + 1}º @${num} (${u.name})\n`
````

Linha 6403:
````javascript
rMsg += `   └─ 🎯 *${u.points} pts* (${u.correct} acertos totais)\n\n`
````

Linha 6412:
````javascript
scoresData = getQuizScoresData()
````

Linha 6413:
````javascript
uData = scoresData.users?.[sender]
````

Linha 6420:
````javascript
totalAns = (uData.correctCount || 0) + (uData.wrongCount || 0)
````

Linha 6421:
````javascript
winRate = totalAns > 0 ? ((uData.correctCount / totalAns) * 100).toFixed(1) : 0
````

Linha 6423:
````javascript
pMsg = `👤 *PERFIL DE QUIZ DE ${pushname || uData.name}* 👤\n`
````

Linha 6424:
````javascript
pMsg += `─────────────────────────────\n`
````

Linha 6425:
````javascript
pMsg += `🎯 *Pontuação Total Global:* ${uData.totalPoints || 0} pts\n`
````

Linha 6426:
````javascript
pMsg += `✅ *Respostas Corretas:* ${uData.correctCount || 0}\n`
````

Linha 6427:
````javascript
pMsg += `❌ *Respostas Incorretas:* ${uData.wrongCount || 0}\n`
````

Linha 6428:
````javascript
pMsg += `📊 *Taxa de Precisão:* ${winRate}%\n`
````

Linha 6431:
````javascript
normId = from.includes('@g.us') ? from : `${from}@g.us`
````

Linha 6432:
````javascript
gStats = uData.groups?.[normId]
````

Linha 6434:
````javascript
pMsg += `\n🏰 *Neste Grupo:* ${gStats.points || 0} pts (${gStats.correctCount || 0} acertos | ${gStats.wrongCount || 0} erros)\n`
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### sendPollMessage — [start/dados/src/utils/pollHelper.js:8](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/pollHelper.js:8>)

Envio em start/dados/src/utils/pollHelper.js:13 — `sendMessage`:

````javascript
sock.sendMessage(jid, {
      poll: {
        name,
        values,
        selectableCount
      }
    }, options)
````

Envio em start/dados/src/utils/pollHelper.js:44 — `relayMessage`:

````javascript
sock.relayMessage(jid, waMsg.message, { messageId: waMsg.key.id })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 25:
````javascript
messageSecret = crypto.randomBytes(32)
````

Linha 26:
````javascript
pollCreationMessage = {
        name: name,
        selectableOptionsCount: selectableCount,
        options: (values || []).map(val => ({ optionName: typeof val === 'string' ? val : (val.optionName || String(val)) }))
      }
````

Linha 32:
````javascript
messageContent = {
        pollCreationMessageV3: pollCreationMessage,
        messageContextInfo: {
          messageSecret
        }
      }
````

Linha 39:
````javascript
waMsg = generateWAMessageFromContent(jid, messageContent, {
        userJid: sock.user?.id || sock.user?.jid,
        quoted: options.quoted
      })
````


#### finishPoll — [start/dados/src/utils/quizGameManager.js:393](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/quizGameManager.js:393>)

Envio em start/dados/src/utils/quizGameManager.js:581 — `sendMessage`:

````javascript
sock.sendMessage(groupId, { text: resultMsg, mentions })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 436:
````javascript
correctLetter = questionObj.answer
````

Linha 437:
````javascript
optionsMap = questionObj.options
````

Linha 439:
````javascript
pointsWin = difficulty === 'facil' ? 10 : (difficulty === 'medio' ? 15 : 20)
````

Linha 440:
````javascript
pointsLoss = 5
````

Linha 467:
````javascript
scoresData = getQuizScoresData()
````

Linha 468:
````javascript
users = scoresData.users || {}
````

Linha 505:
````javascript
diffNote = ''
````

Linha 513:
````javascript
diffNote = '📈 *Dificuldade aumentada!* A maioria acertou. Próxima pergunta será de nível *MÉDIO*! 🟡'
````

Linha 516:
````javascript
diffNote = '📈 *Dificuldade aumentada!* A maioria acertou. Próxima pergunta será de nível *DIFÍCIL*! 🔴'
````

Linha 518:
````javascript
diffNote = '🔥 *Dificuldade Mantida no Nível MÁXIMO (DIFÍCIL)*! A maioria acertou!'
````

Linha 523:
````javascript
diffNote = '📉 *Dificuldade reduzida!* A maioria errou. Próxima pergunta será de nível *MÉDIO*! 🟡'
````

Linha 526:
````javascript
diffNote = '📉 *Dificuldade reduzida!* A maioria errou. Próxima pergunta será de nível *FÁCIL*! 🟢'
````

Linha 528:
````javascript
diffNote = '❄️ *Dificuldade Mantida no Nível FÁCIL*!'
````

Linha 531:
````javascript
diffNote = '⚖️ *Dificuldade mantida!* Empate na votação.'
````

Linha 541:
````javascript
mentions = []
````

Linha 542:
````javascript
resultMsg = `🏁 *RESULTADO DO QUIZ GAME* 🏁\n`
````

Linha 543:
````javascript
resultMsg += `─────────────────────────────\n`
````

Linha 544:
````javascript
resultMsg += `📌 *Tópico:* ${topicName}\n`
````

Linha 545:
````javascript
resultMsg += `❓ *Pergunta:* ${questionObj.question}\n\n`
````

Linha 546:
````javascript
resultMsg += `✅ *Resposta Correta:* Opção ${correctLetter}) ${optionsMap[correctLetter]}\n`
````

Linha 547:
````javascript
resultMsg += `💡 *Explicação:* ${questionObj.explanation}\n`
````

Linha 548:
````javascript
resultMsg += `─────────────────────────────\n\n`
````

Linha 550:
````javascript
resultMsg += `🎯 *ACERTARAM (+${pointsWin} pts):*\n`
````

Linha 552:
````javascript
resultMsg += `  _Ninguém acertou esta pergunta._\n`
````

Linha 555:
````javascript
cleanJid = normalizeJid(v)
````

Linha 556:
````javascript
num = cleanJid.split('@')[0]
````

Linha 557:
````javascript
uName = users[cleanJid]?.name || users[v]?.name || 'Jogador'
````

Linha 558:
````javascript
resultMsg += `  • @${num} (${uName}) ── +${pointsWin} pts\n`
````

Linha 563:
````javascript
resultMsg += `\n❌ *ERRARAM (-${pointsLoss} pts):*\n`
````

Linha 565:
````javascript
resultMsg += `  _Ninguém errou!_\n`
````

Linha 568:
````javascript
cleanJid = normalizeJid(v)
````

Linha 569:
````javascript
num = cleanJid.split('@')[0]
````

Linha 570:
````javascript
uName = users[cleanJid]?.name || users[v]?.name || 'Jogador'
````

Linha 571:
````javascript
resultMsg += `  • @${num} (${uName}) ── -${pointsLoss} pts\n`
````

Linha 576:
````javascript
resultMsg += `\n─────────────────────────────\n`
````

Linha 577:
````javascript
resultMsg += `${diffNote}\n`
````

Linha 578:
````javascript
resultMsg += `⏱️ *Próximo Quiz automático em 15 minutos!*`
````


### Retorno de getQuizGroupsData — [start/dados/src/utils/quizGameManager.js:212](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/quizGameManager.js:212>)

### Retorno de setGroupQuizStatus — [start/dados/src/utils/quizGameManager.js:712](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/quizGameManager.js:712>)

### Retorno de spawnQuizQuestion — [start/dados/src/utils/quizGameManager.js:590](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/quizGameManager.js:590>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 592:
````javascript
return { success: false, reason: 'Socket do bot não disponível' };
````

Linha 623:
````javascript
return { success: false, reason: `Não foram encontradas questões para o tópico '${resolvedKey}'.` };
````

Linha 672:
````javascript
return { success: true, pollId, game: questionObj.game, question: questionObj.question };
````

Linha 675:
````javascript
return { success: false, reason: err.message };
````

Montagem dos retornos:

Linha 591:
````javascript
sock = sockOverride || currentSocket
````

Linha 594:
````javascript
normId = normalizeGroupId(groupId)
````

Linha 595:
````javascript
groupsData = getQuizGroupsData()
````

Linha 596:
````javascript
groupConfig = groupsData[normId] || { enabled: true, topic: 'sortido', currentDifficulty: 'facil' }
````

Linha 598:
````javascript
selectedTopicKey = groupConfig.topic || 'sortido'
````

Linha 599:
````javascript
resolvedKey = selectedTopicKey
````

Linha 601:
````javascript
topicDef = TOPICS_MAP[selectedTopicKey]
````

Linha 605:
````javascript
allTopicKeys = Object.keys(TOPICS_MAP).filter(k => !TOPICS_MAP[k].isCategory)
````

Linha 606:
````javascript
resolvedKey = allTopicKeys[Math.floor(Math.random() * allTopicKeys.length)]
````

Linha 608:
````javascript
resolvedKey = topicDef.subKeys[Math.floor(Math.random() * topicDef.subKeys.length)]
````

Linha 612:
````javascript
difficulty = groupConfig.currentDifficulty || 'facil'
````

Linha 616:
````javascript
handleResetTopic = (resetKey) => {
    groupConfig.usedQuestions = groupConfig.usedQuestions.filter(qId => typeof qId === 'string' && !qId.startsWith(`${resetKey}_`));
  }
````

Linha 620:
````javascript
questionObj = getRandomQuizQuestion(resolvedKey, difficulty, groupConfig.usedQuestions, handleResetTopic)
````

Linha 632:
````javascript
diffEmoji = difficulty === 'facil' ? '🟢 FÁCIL' : (difficulty === 'medio' ? '🟡 MÉDIO' : '🔴 DIFÍCIL')
````

Linha 633:
````javascript
pointsWin = difficulty === 'facil' ? 10 : (difficulty === 'medio' ? 15 : 20)
````

Linha 635:
````javascript
pollName = `🧠 QUIZ GAME • 🏆 ${questionObj.game}\n\n❓ ${questionObj.question}\n\n📊 Dificuldade: ${diffEmoji} (+${pointsWin} pts)\n⏱️ Responda na enquete em 2 Minutos!`
````

Linha 637:
````javascript
values = [
    `A) ${questionObj.options.A}`,
    `B) ${questionObj.options.B}`,
    `C) ${questionObj.options.C}`,
    `D) ${questionObj.options.D}`
  ]
````

Linha 645:
````javascript
sentMsg = await sendPollMessage(sock, normId, {
      name: pollName,
      values: values,
      selectableCount: 1
    })
````

Linha 651:
````javascript
pollId = sentMsg.key.id
````

### Retorno de getQuizScoresData — [start/dados/src/utils/quizGameManager.js:226](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/quizGameManager.js:226>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 253:
````javascript
return data;
````

Montagem dos retornos:

Linha 227:
````javascript
data = loadJsonFileSafe(SCORES_FILE, { users: {} })
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
sendMenuWithMedia('quiz', menuQuiz)
````


Função sendPollMessage:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função finishPoll:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
6168: se (sub === 'menu' || sub === 'help')
6178: se (sub === 'ativar' || sub === 'on' || sub === 'ligar')
6179: se (!isGroup)
6183: se (!isGroupAdmin && !isOwner && !isSubdono)
6194: se (currentCfg.enabled && (!hasSpecificTopicArg || (args[1] && args[1].toLowerCase() === currentCfg.topic)))
6201: se (!TOPICS_MAP[topicArg])
6210: se (isTopicChangeOnly)
6219: se (sub === 'desativar' || sub === 'off' || sub === 'desligar')
6220: se (!isGroup)
6224: se (!isGroupAdmin && !isOwner && !isSubdono)
6233: se (!currentCfg || !currentCfg.enabled)
6243: se (sub === 'spawn')
6244: se (!isOwner && !isSubdono)
6248: se (!isGroup)
6253: se (!res.success)
6259: se (sub === 'topicos' || sub === 'categorias' || sub === 'lista')
6286: se (sub === 'status')
6287: se (!isGroup)
6310: se (sub === 'ranking' || sub === 'rank' || sub === 'rankingrupo')
6311: se (!isGroup)
6322: se (uData.groups && uData.groups[normId] && uData.groups[normId].points > 0)
6335: se (groupUsers.length === 0)
6358: se (sub === 'rankinglobal' || sub === 'rankglobal' || sub === 'globalrank')
6367: se (topicFilter && TOPICS_MAP[topicFilter])
6373: se (pts > 0)
6386: se (globalUsers.length === 0)
6411: se (sub === 'perfil' || sub === 'me' || sub === 'stats')
6415: se (!uData || (!uData.totalPoints && !uData.correctCount))
6430: se (isGroup)
6433: se (gStats)
````
Barreiras locais de papel/contexto:

index.js:6179
````javascript
if (!isGroup) {
            await reply('❌ O Quiz só pode ser ativado dentro de um grupo.');
            break;
          }
````

index.js:6183
````javascript
if (!isGroupAdmin && !isOwner && !isSubdono) {
            await reply('❌ Apenas administradores do grupo podem ativar/desativar o Quiz.');
            break;
          }
````

index.js:6220
````javascript
if (!isGroup) {
            await reply('❌ Este comando deve ser usado dentro de um grupo.');
            break;
          }
````

index.js:6224
````javascript
if (!isGroupAdmin && !isOwner && !isSubdono) {
            await reply('❌ Apenas administradores do grupo podem desativar o Quiz.');
            break;
          }
````

index.js:6244
````javascript
if (!isOwner && !isSubdono) {
            await reply(OWNER_ONLY_MESSAGE);
            break;
          }
````

index.js:6248
````javascript
if (!isGroup) {
            await reply('❌ Este comando deve ser usado dentro de um grupo.');
            break;
          }
````

index.js:6287
````javascript
if (!isGroup) {
            await reply('❌ Este comando deve ser usado dentro de um grupo.');
            break;
          }
````

index.js:6311
````javascript
if (!isGroup) {
            await reply('❌ Este comando deve ser executado dentro de um grupo.');
            break;
          }
````

**Local:** [index.js:6160](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6160>) até linha 6444.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'quizrank':
      case 'quiztop':
      case 'rankquiz':
      case 'topquiz':
      case 'quiz': {
        const isDirectRankCmd = ['quizrank', 'quiztop', 'rankquiz', 'topquiz'].includes(command.toLowerCase());
        const sub = isDirectRankCmd ? 'ranking' : (args[0] ? args[0].toLowerCase() : 'menu');

        if (sub === 'menu' || sub === 'help') {
          try {
            await sendMenuWithMedia('quiz', menuQuiz);
          } catch (error) {
            console.error('Erro ao enviar menu de quiz:', error);
            await reply("❌ Ocorreu um erro ao carregar o menu de quiz");
          }
          break;
        }

        if (sub === 'ativar' || sub === 'on' || sub === 'ligar') {
          if (!isGroup) {
            await reply('❌ O Quiz só pode ser ativado dentro de um grupo.');
            break;
          }
          if (!isGroupAdmin && !isOwner && !isSubdono) {
            await reply('❌ Apenas administradores do grupo podem ativar/desativar o Quiz.');
            break;
          }

          const normId = from.includes('@g.us') ? from : `${from}@g.us`;
          const groupsData = getQuizGroupsData();
          const currentCfg = groupsData[normId] || { enabled: false, topic: 'sortido' };
          const hasSpecificTopicArg = Boolean(args[1]);

          // Se já estiver ativado no grupo e nenhum novo tópico diferente foi especificado, alterna para desativado
          if (currentCfg.enabled && (!hasSpecificTopicArg || (args[1] && args[1].toLowerCase() === currentCfg.topic))) {
            setGroupQuizStatus(from, false);
            await reply(`🛑 *Quiz Game Desativado no Grupo!*\n\nOs spawns automáticos a cada 15 minutos foram pausados.`);
            break;
          }

          let topicArg = (args[1] || currentCfg.topic || 'sortido').toLowerCase();
          if (!TOPICS_MAP[topicArg]) {
            await reply(`❌ *Tópico ou Categoria inválido!*\n\n💡 Use *${prefixo}quiz topicos* para listar todas as opções disponíveis.\n\nExemplo: \`${prefixo}quiz ativar mobile_legends\` ou \`${prefixo}quiz ativar futebol\``);
            break;
          }

          const isTopicChangeOnly = currentCfg.enabled && hasSpecificTopicArg;
          const cfg = setGroupQuizStatus(from, true, topicArg);
          const tName = TOPICS_MAP[topicArg].name;

          if (isTopicChangeOnly) {
            await reply(`🔄 *TÓPICO DO QUIZ ATUALIZADO!* 🎉\n\n📌 *Novo Tópico:* ${tName}\n⏱️ *Próximo Quiz:* Em 15 minutos ou use \`${prefixo}quiz spawn\` para testar.`);
          } else {
            await reply(`✅ *QUIZ GAME ATIVADO NO GRUPO!* 🎉\n\n📌 *Tópico / Categoria:* ${tName}\n📊 *Dificuldade Inicial:* 🟢 FÁCIL (+10 pts por acerto / -5 por erro)\n⏱️ *Frequência:* Pergunta enviada a cada 15 minutos!\n\n⏳ *Enviando a primeira pergunta de teste...*`);
            await spawnQuizQuestion(from, nazu, true);
          }
          break;
        }

        if (sub === 'desativar' || sub === 'off' || sub === 'desligar') {
          if (!isGroup) {
            await reply('❌ Este comando deve ser usado dentro de um grupo.');
            break;
          }
          if (!isGroupAdmin && !isOwner && !isSubdono) {
            await reply('❌ Apenas administradores do grupo podem desativar o Quiz.');
            break;
          }

          const normId = from.includes('@g.us') ? from : `${from}@g.us`;
          const groupsData = getQuizGroupsData();
          const currentCfg = groupsData[normId];

          if (!currentCfg || !currentCfg.enabled) {
            await reply(`🛑 *O Quiz Game já está desativado neste grupo!*`);
            break;
          }

          setGroupQuizStatus(from, false);
          await reply(`🛑 *Quiz Game Desativado no Grupo!*\n\nOs spawns automáticos a cada 15 minutos foram pausados.`);
          break;
        }

        if (sub === 'spawn') {
          if (!isOwner && !isSubdono) {
            await reply(OWNER_ONLY_MESSAGE);
            break;
          }
          if (!isGroup) {
            await reply('❌ Este comando deve ser usado dentro de um grupo.');
            break;
          }
          const res = await spawnQuizQuestion(from, nazu, true);
          if (!res.success) {
            await reply(`❌ Erro ao forçar spawn: ${res.reason}`);
          }
          break;
        }

        if (sub === 'topicos' || sub === 'categorias' || sub === 'lista') {
          let tMsg = `🧠 *CATEGORIAS E TÓPICOS DISPONÍVEIS DO QUIZ* 🧠\n`;
          tMsg += `─────────────────────────────\n`;
          tMsg += `💡 *Conjuntos Sortidos por Categoria:*\n`;
          tMsg += `• \`jogos_mobile\` ── 🎮 Jogos Mobile\n`;
          tMsg += `• \`jogos_pc\` ── 🖥️ Jogos PC / Console\n`;
          tMsg += `• \`esportes\` ── ⚽ Esportes (Futebol, NBA, F1, UFC)\n`;
          tMsg += `• \`musica\` ── 🎵 Música (Funk, Rap, K-Pop, etc.)\n`;
          tMsg += `• \`entretenimento\` ── 🎬 Filmes, Séries, Marvel, DC\n`;
          tMsg += `• \`anime\` ── 🇯🇵 Naruto, One Piece, DBZ, etc.\n`;
          tMsg += `• \`internet\` ── 📱 TikTok, YouTube, Instagram, Memes\n`;
          tMsg += `• \`trivia\` ── 🧠 Curiosidades, Ciência, História, Geografia\n`;
          tMsg += `• \`sortido\` ── 🎲 Todos os Tópicos (Geral)\n\n`;
          tMsg += `🎮 *Tópicos Individuais Específicos:*\n`;
          tMsg += `• *Mobile:* \`mobile_legends\`, \`honor_of_kings\`, \`wild_rift\`, \`free_fire\`, \`pubg_mobile\`, \`cod_mobile\`, \`clash_royale\`, \`clash_of_clans\`, \`brawl_stars\`, \`genshin_impact\`, \`pokemon_go\`, \`roblox\`\n`;
          tMsg += `• *PC/Console:* \`league_of_legends\`, \`cs2\`, \`valorant\`, \`fortnite\`, \`minecraft\`, \`gta\`, \`pokemon\`, \`call_of_duty\`, \`resident_evil\`, \`fnaf\`, \`world_of_warcraft\`, \`dota_2\`\n`;
          tMsg += `• *Esportes:* \`futebol\`, \`nba\`, \`f1\`, \`ufc\`\n`;
          tMsg += `• *Música:* \`funk\`, \`rap\`, \`kpop\`, \`sertanejo\`, \`musica_internacional\`\n`;
          tMsg += `• *Entretenimento:* \`filmes\`, \`series\`, \`marvel\`, \`dc\`\n`;
          tMsg += `• *Anime:* \`naruto\`, \`one_piece\`, \`dragon_ball\`, \`demon_slayer\`, \`jujutsu_kaisen\`\n`;
          tMsg += `• *Internet:* \`tiktok\`, \`youtube\`, \`instagram\`, \`memes\`\n`;
          tMsg += `• *Trivia:* \`curiosidades\`, \`ciencia\`, \`historia\`, \`geografia\`\n\n`;
          tMsg += `📌 *Para ativar no grupo:* \`${prefixo}quiz ativar <nome_do_topico>\``;
          await reply(tMsg);
          break;
        }

        if (sub === 'status') {
          if (!isGroup) {
            await reply('❌ Este comando deve ser usado dentro de um grupo.');
            break;
          }
          const normId = from.includes('@g.us') ? from : `${from}@g.us`;
          const groupsData = getQuizGroupsData();
          const cfg = groupsData[normId] || { enabled: false, topic: 'sortido', currentDifficulty: 'facil', totalQuestions: 0, totalCorrect: 0, totalWrong: 0 };
          const topicInfo = TOPICS_MAP[cfg.topic] || { name: cfg.topic };
          const diffText = cfg.currentDifficulty === 'facil' ? '🟢 FÁCIL' : (cfg.currentDifficulty === 'medio' ? '🟡 MÉDIO' : '🔴 DIFÍCIL');

          let sMsg = `📊 *STATUS DO QUIZ NO GRUPO* 📊\n`;
          sMsg += `─────────────────────────────\n`;
          sMsg += `⚡ *Status:* ${cfg.enabled ? '🟢 ATIVO (Spawns a cada 15m)' : '🔴 INATIVO'}\n`;
          sMsg += `📌 *Tópico / Categoria:* ${topicInfo.name}\n`;
          sMsg += `📊 *Dificuldade Atual:* ${diffText}\n`;
          sMsg += `❓ *Perguntas Respondidas:* ${cfg.totalQuestions || 0}\n`;
          sMsg += `✅ *Total de Acertos do Grupo:* ${cfg.totalCorrect || 0}\n`;
          sMsg += `❌ *Total de Erros do Grupo:* ${cfg.totalWrong || 0}\n`;

          await reply(sMsg);
          break;
        }

        if (sub === 'ranking' || sub === 'rank' || sub === 'rankingrupo') {
          if (!isGroup) {
            await reply('❌ Este comando deve ser executado dentro de um grupo.');
            break;
          }
          const normId = from.includes('@g.us') ? from : `${from}@g.us`;
          const scoresData = getQuizScoresData();
          const usersObj = scoresData.users || {};

          const groupUsers = [];
          Object.entries(usersObj).forEach(([uJid, uData]) => {
            const cleanJid = uJid.split(':')[0].split('@')[0] + (uJid.includes('@lid') ? '@lid' : '@s.whatsapp.net');
            if (uData.groups && uData.groups[normId] && uData.groups[normId].points > 0) {
              groupUsers.push({
                jid: cleanJid,
                name: uData.name || 'Jogador',
                points: uData.groups[normId].points,
                correct: uData.groups[normId].correctCount || 0,
                wrong: uData.groups[normId].wrongCount || 0
              });
            }
          });

          groupUsers.sort((a, b) => b.points - a.points);

          if (groupUsers.length === 0) {
            await reply('📭 *Nenhum jogador pontuou no Quiz deste grupo ainda!* Aguarde o próximo spawn.');
            break;
          }

          const top10 = groupUsers.slice(0, 10);
          const mentions = [];
          let rMsg = `🏆 *RANKING DE QUIZ DO GRUPO* 🏆\n`;
          rMsg += `─────────────────────────────\n`;

          const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
          top10.forEach((u, idx) => {
            const cleanJid = u.jid.split(':')[0].split('@')[0] + (u.jid.includes('@lid') ? '@lid' : '@s.whatsapp.net');
            const num = cleanJid.split('@')[0];
            rMsg += `${medals[idx]} ${idx + 1}º @${num} (${u.name})\n`;
            rMsg += `   └─ 🎯 *${u.points} pts* (${u.correct} acertos | ${u.wrong} erros)\n\n`;
            mentions.push(cleanJid);
          });

          await nazu.sendMessage(from, { text: rMsg, mentions }, { quoted: info });
          break;
        }

        if (sub === 'rankinglobal' || sub === 'rankglobal' || sub === 'globalrank') {
          const topicFilter = (args[1] || '').toLowerCase();
          const scoresData = getQuizScoresData();
          const usersObj = scoresData.users || {};

          const globalUsers = [];
          Object.entries(usersObj).forEach(([uJid, uData]) => {
            const cleanJid = uJid.split(':')[0].split('@')[0] + (uJid.includes('@lid') ? '@lid' : '@s.whatsapp.net');
            let pts = 0;
            if (topicFilter && TOPICS_MAP[topicFilter]) {
              pts = uData.categories?.[topicFilter] || 0;
            } else {
              pts = uData.totalPoints || 0;
            }

            if (pts > 0) {
              globalUsers.push({
                jid: cleanJid,
                name: uData.name || 'Jogador',
                points: pts,
                correct: uData.correctCount || 0,
                wrong: uData.wrongCount || 0
              });
            }
          });

          globalUsers.sort((a, b) => b.points - a.points);

          if (globalUsers.length === 0) {
            await reply(`📭 *Nenhum registro encontrado no Ranking Global ${topicFilter ? `para '${topicFilter}'` : ''}.*`);
            break;
          }

          const top10 = globalUsers.slice(0, 10);
          const mentions = [];
          const filterName = topicFilter && TOPICS_MAP[topicFilter] ? `[${TOPICS_MAP[topicFilter].name}]` : '[Geral]';

          let rMsg = `🌐 *RANKING GLOBAL DE QUIZ* ${filterName} 🌐\n`;
          rMsg += `─────────────────────────────\n`;

          const medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟'];
          top10.forEach((u, idx) => {
            const cleanJid = u.jid.split(':')[0].split('@')[0] + (u.jid.includes('@lid') ? '@lid' : '@s.whatsapp.net');
            const num = cleanJid.split('@')[0];
            rMsg += `${medals[idx]} ${idx + 1}º @${num} (${u.name})\n`;
            rMsg += `   └─ 🎯 *${u.points} pts* (${u.correct} acertos totais)\n\n`;
            mentions.push(cleanJid);
          });

          await nazu.sendMessage(from, { text: rMsg, mentions }, { quoted: info });
          break;
        }

        if (sub === 'perfil' || sub === 'me' || sub === 'stats') {
          const scoresData = getQuizScoresData();
          const uData = scoresData.users?.[sender];

          if (!uData || (!uData.totalPoints && !uData.correctCount)) {
            await reply('👤 *Você ainda não possui pontos no Quiz Game!* Responda às enquetes nos grupos para subir no ranking.');
            break;
          }

          const totalAns = (uData.correctCount || 0) + (uData.wrongCount || 0);
          const winRate = totalAns > 0 ? ((uData.correctCount / totalAns) * 100).toFixed(1) : 0;

          let pMsg = `👤 *PERFIL DE QUIZ DE ${pushname || uData.name}* 👤\n`;
          pMsg += `─────────────────────────────\n`;
          pMsg += `🎯 *Pontuação Total Global:* ${uData.totalPoints || 0} pts\n`;
          pMsg += `✅ *Respostas Corretas:* ${uData.correctCount || 0}\n`;
          pMsg += `❌ *Respostas Incorretas:* ${uData.wrongCount || 0}\n`;
          pMsg += `📊 *Taxa de Precisão:* ${winRate}%\n`;

          if (isGroup) {
            const normId = from.includes('@g.us') ? from : `${from}@g.us`;
            const gStats = uData.groups?.[normId];
            if (gStats) {
              pMsg += `\n🏰 *Neste Grupo:* ${gStats.points || 0} pts (${gStats.correctCount || 0} acertos | ${gStats.wrongCount || 0} erros)\n`;
            }
          }

          await reply(pMsg);
          break;
        }

        await reply(`❓ Comando sub-opção não reconhecida. Use *${prefixo}quiz menu* ou *${prefixo}quiz topicos*.`);
        break;
      }
````

### Funções vinculadas

- [getQuizGroupsData — start/dados/src/utils/quizGameManager.js:212](../funcoes/F01575.md)
- [setGroupQuizStatus — start/dados/src/utils/quizGameManager.js:712](../funcoes/F01587.md)
- [spawnQuizQuestion — start/dados/src/utils/quizGameManager.js:590](../funcoes/F01584.md)
- [getQuizScoresData — start/dados/src/utils/quizGameManager.js:226](../funcoes/F01577.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [normalizeGroupId — start/dados/src/utils/quizGameManager.js:204](../funcoes/F01574.md)
- [saveQuizGroupsData — start/dados/src/utils/quizGameManager.js:219](../funcoes/F01576.md)
- [getRandomQuizQuestion — start/dados/src/utils/quizManager.js:34](../funcoes/F01591.md)
- [sendPollMessage — start/dados/src/utils/pollHelper.js:8](../funcoes/F01572.md)
- [finishPoll — start/dados/src/utils/quizGameManager.js:393](../funcoes/F01583.md)
- [normalizeJid — start/dados/src/utils/quizGameManager.js:273](../funcoes/F01580.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [loadGameQuizData — start/dados/src/utils/quizManager.js:22](../funcoes/F01590.md)
- [safeDecryptPollVote — start/dados/src/utils/quizGameManager.js:283](../funcoes/F01581.md)
- [saveQuizScoresData — start/dados/src/utils/quizGameManager.js:259](../funcoes/F01578.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`['quizrank', 'quiztop', 'rankquiz', 'topquiz'].includes`, `command.toLowerCase`, `args[0].toLowerCase`, `console.error`, `from.includes`, `Boolean`, `args[1].toLowerCase`, `(args[1] || currentCfg.topic || 'sortido').toLowerCase`, `Object.entries(usersObj).forEach`, `Object.entries`, `uJid.split(':')[0].split`, `uJid.split`, `uJid.includes`, `groupUsers.push`, `groupUsers.sort`, `groupUsers.slice`, `top10.forEach`, `u.jid.split(':')[0].split`, `u.jid.split`, `u.jid.includes`, `cleanJid.split`, `mentions.push`, `(args[1] || '').toLowerCase`, `globalUsers.push`, `globalUsers.sort`, `globalUsers.slice`, `((uData.correctCount / totalAns) * 100).toFixed`


# C0014 — !quizreset

---
**Comando(s):** `!quizreset`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:6448 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:6454 — `reply`:

````javascript
reply('🔄 *Ranking Global de Quiz resetado com sucesso pelo Dono!*')
````

Envio em index.js:6457 — `reply`:

````javascript
reply('❌ Informe o grupo ou execute este comando em um grupo.')
````

Envio em index.js:6468 — `reply`:

````javascript
reply(`🔄 *Ranking do Quiz do grupo \`${normId}\` foi resetado com sucesso!*`)
````

Envio em index.js:6472 — `reply`:

````javascript
reply('❌ Marque o usuário para resetar a pontuação. Ex: `!quizreset user @usuario`')
````

Envio em index.js:6479 — `reply`:

````javascript
reply(`🔄 *Pontuação do usuário @${mentioned.split('@')[0]} resetada!*`)
````

Envio em index.js:6481 — `reply`:

````javascript
reply('❌ Usuário não encontrado no banco de dados do Quiz.')
````

Envio em index.js:6484 — `reply`:

````javascript
reply(`💡 *Uso correto:* \n• \`${prefixo}quizreset global\`\n• \`${prefixo}quizreset grupo\`\n• \`${prefixo}quizreset user @user\``)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 6460:
````javascript
normId = from.includes('@g.us') ? from : `${from}@g.us`
````

Linha 6470:
````javascript
mentioned = info.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] || args[1]
````



### Retorno de saveQuizScoresData — [start/dados/src/utils/quizGameManager.js:259](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/quizGameManager.js:259>)

### Retorno de getQuizScoresData — [start/dados/src/utils/quizGameManager.js:226](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/quizGameManager.js:226>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 253:
````javascript
return data;
````

Montagem dos retornos:

Linha 227:
````javascript
data = loadJsonFileSafe(SCORES_FILE, { users: {} })
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
6447: se (!isOwner && !isSubdono)
6452: se (opt === 'global')
6455: se (opt === 'grupo' || opt === 'group')
6456: se (!isGroup)
6463: se (scoresData.users[uKey].groups && scoresData.users[uKey].groups[normId])
6469: se (opt === 'user' || opt === 'usuario')
6471: se (!mentioned)
6476: se (scoresData.users[mentioned])
````
Barreiras locais de papel/contexto:

index.js:6447
````javascript
if (!isOwner && !isSubdono) {
          await reply(OWNER_ONLY_MESSAGE);
          break;
        }
````

index.js:6456
````javascript
if (!isGroup) {
            await reply('❌ Informe o grupo ou execute este comando em um grupo.');
            break;
          }
````

**Local:** [index.js:6446](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6446>) até linha 6487.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'quizreset': {
        if (!isOwner && !isSubdono) {
          await reply(OWNER_ONLY_MESSAGE);
          break;
        }
        const opt = (args[0] || '').toLowerCase();
        if (opt === 'global') {
          saveQuizScoresData({ users: {} });
          await reply('🔄 *Ranking Global de Quiz resetado com sucesso pelo Dono!*');
        } else if (opt === 'grupo' || opt === 'group') {
          if (!isGroup) {
            await reply('❌ Informe o grupo ou execute este comando em um grupo.');
            break;
          }
          const normId = from.includes('@g.us') ? from : `${from}@g.us`;
          const scoresData = getQuizScoresData();
          Object.keys(scoresData.users || {}).forEach(uKey => {
            if (scoresData.users[uKey].groups && scoresData.users[uKey].groups[normId]) {
              delete scoresData.users[uKey].groups[normId];
            }
          });
          saveQuizScoresData(scoresData);
          await reply(`🔄 *Ranking do Quiz do grupo \`${normId}\` foi resetado com sucesso!*`);
        } else if (opt === 'user' || opt === 'usuario') {
          const mentioned = info.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0] || args[1];
          if (!mentioned) {
            await reply('❌ Marque o usuário para resetar a pontuação. Ex: `!quizreset user @usuario`');
            break;
          }
          const scoresData = getQuizScoresData();
          if (scoresData.users[mentioned]) {
            delete scoresData.users[mentioned];
            saveQuizScoresData(scoresData);
            await reply(`🔄 *Pontuação do usuário @${mentioned.split('@')[0]} resetada!*`);
          } else {
            await reply('❌ Usuário não encontrado no banco de dados do Quiz.');
          }
        } else {
          await reply(`💡 *Uso correto:* \n• \`${prefixo}quizreset global\`\n• \`${prefixo}quizreset grupo\`\n• \`${prefixo}quizreset user @user\``);
        }
        break;
      }
````

### Funções vinculadas

- [saveQuizScoresData — start/dados/src/utils/quizGameManager.js:259](../funcoes/F01578.md)
- [getQuizScoresData — start/dados/src/utils/quizGameManager.js:226](../funcoes/F01577.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [normalizeJid — start/dados/src/utils/quizGameManager.js:273](../funcoes/F01580.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`(args[0] || '').toLowerCase`, `from.includes`, `Object.keys(scoresData.users || {}).forEach`, `Object.keys`, `mentioned.split`


# C0015 — !quizstatus

---
**Comando(s):** `!quizstatus`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:6491 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:6513 — `reply`:

````javascript
reply(stMsg)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 6494:
````javascript
groupsData = getQuizGroupsData()
````

Linha 6495:
````javascript
activeGps = Object.entries(groupsData).filter(([id, cfg]) => cfg.enabled)
````

Linha 6497:
````javascript
stMsg = `📊 *PAINEL DE STATUS GLOBAL DO QUIZ* 📊\n`
````

Linha 6498:
````javascript
stMsg += `─────────────────────────────\n`
````

Linha 6499:
````javascript
stMsg += `👥 *Total de Grupos Ativos:* ${activeGps.length}\n\n`
````

Linha 6502:
````javascript
stMsg += `_Nenhum grupo com Quiz ativo no momento._`
````

Linha 6505:
````javascript
topicName = TOPICS_MAP[cfg.topic]?.name || cfg.topic
````

Linha 6506:
````javascript
diffText = cfg.currentDifficulty === 'facil' ? '🟢 FÁCIL' : (cfg.currentDifficulty === 'medio' ? '🟡 MÉDIO' : '🔴 DIFÍCIL')
````

Linha 6507:
````javascript
stMsg += `${idx + 1}. 🆔 \`${gId}\`\n`
````

Linha 6508:
````javascript
stMsg += `   📌 Tópico: ${topicName} | Diff: ${diffText}\n`
````

Linha 6509:
````javascript
stMsg += `   ❓ Perguntas: ${cfg.totalQuestions || 0} (${cfg.totalCorrect || 0} acertos | ${cfg.totalWrong || 0} erros)\n\n`
````



### Retorno de getQuizGroupsData — [start/dados/src/utils/quizGameManager.js:212](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/quizGameManager.js:212>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
6490: se (!isOwner && !isSubdono)
6501: se (activeGps.length === 0)
````
Barreiras locais de papel/contexto:

index.js:6490
````javascript
if (!isOwner && !isSubdono) {
          await reply(OWNER_ONLY_MESSAGE);
          break;
        }
````

**Local:** [index.js:6489](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6489>) até linha 6515.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'quizstatus': {
        if (!isOwner && !isSubdono) {
          await reply(OWNER_ONLY_MESSAGE);
          break;
        }
        const groupsData = getQuizGroupsData();
        const activeGps = Object.entries(groupsData).filter(([id, cfg]) => cfg.enabled);

        let stMsg = `📊 *PAINEL DE STATUS GLOBAL DO QUIZ* 📊\n`;
        stMsg += `─────────────────────────────\n`;
        stMsg += `👥 *Total de Grupos Ativos:* ${activeGps.length}\n\n`;

        if (activeGps.length === 0) {
          stMsg += `_Nenhum grupo com Quiz ativo no momento._`;
        } else {
          activeGps.forEach(([gId, cfg], idx) => {
            const topicName = TOPICS_MAP[cfg.topic]?.name || cfg.topic;
            const diffText = cfg.currentDifficulty === 'facil' ? '🟢 FÁCIL' : (cfg.currentDifficulty === 'medio' ? '🟡 MÉDIO' : '🔴 DIFÍCIL');
            stMsg += `${idx + 1}. 🆔 \`${gId}\`\n`;
            stMsg += `   📌 Tópico: ${topicName} | Diff: ${diffText}\n`;
            stMsg += `   ❓ Perguntas: ${cfg.totalQuestions || 0} (${cfg.totalCorrect || 0} acertos | ${cfg.totalWrong || 0} erros)\n\n`;
          });
        }

        await reply(stMsg);
        break;
      }
````

### Funções vinculadas

- [getQuizGroupsData — start/dados/src/utils/quizGameManager.js:212](../funcoes/F01575.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Object.entries(groupsData).filter`, `Object.entries`, `activeGps.forEach`


# C0016 — !ajuda_perfilnome

---
**Comando(s):** `!ajuda_perfilnome`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6519 — `reply`:

````javascript
reply("📝 *COMO ALTERAR SEU NOME NO TINDER:*\n\nPara mudar seu nome de exibição no Tinder do grupo, envie:\n👉 *!perfil editar nome (seu novo nome)*\n\n*Exemplo:*\n!perfil editar nome Lucas Silva")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6518](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6518>) até linha 6520.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_perfilnome':
        await reply("📝 *COMO ALTERAR SEU NOME NO TINDER:*\n\nPara mudar seu nome de exibição no Tinder do grupo, envie:\n👉 *!perfil editar nome (seu novo nome)*\n\n*Exemplo:*\n!perfil editar nome Lucas Silva");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0017 — !ajuda_perfilidade

---
**Comando(s):** `!ajuda_perfilidade`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6523 — `reply`:

````javascript
reply("🎂 *COMO ALTERAR SUA IDADE NO TINDER (EXCLUSIVO +18):*\n\nPara atualizar sua idade no perfil, envie:\n👉 *!perfil editar idade (sua idade)*\n\n🔞 *Aviso:* O Tinder é exclusivo para maiores de 18 anos! Digite uma idade igual ou superior a 18.\n\n*Exemplo:*\n!perfil editar idade 22")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6522](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6522>) até linha 6524.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_perfilidade':
        await reply("🎂 *COMO ALTERAR SUA IDADE NO TINDER (EXCLUSIVO +18):*\n\nPara atualizar sua idade no perfil, envie:\n👉 *!perfil editar idade (sua idade)*\n\n🔞 *Aviso:* O Tinder é exclusivo para maiores de 18 anos! Digite uma idade igual ou superior a 18.\n\n*Exemplo:*\n!perfil editar idade 22");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0018 — !ajuda_perfilcidade

---
**Comando(s):** `!ajuda_perfilcidade`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6527 — `reply`:

````javascript
reply("📍 *COMO ALTERAR SUA CIDADE NO TINDER:*\n\nPara informar ou mudar sua cidade, envie:\n👉 *!perfil editar cidade (nome da sua cidade)*\n\n*Exemplo:*\n!perfil editar cidade São Paulo - SP")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6526](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6526>) até linha 6528.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_perfilcidade':
        await reply("📍 *COMO ALTERAR SUA CIDADE NO TINDER:*\n\nPara informar ou mudar sua cidade, envie:\n👉 *!perfil editar cidade (nome da sua cidade)*\n\n*Exemplo:*\n!perfil editar cidade São Paulo - SP");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0019 — !ajuda_perfilbio

---
**Comando(s):** `!ajuda_perfilbio`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6531 — `reply`:

````javascript
reply("📝 *COMO ALTERAR SUA BIOGRAFIA NO TINDER:*\n\nPara escrever uma descrição sobre você no perfil, envie:\n👉 *!perfil editar bio (seu texto)*\n\n*Exemplo:*\n!perfil editar bio Amante de jogos, música e conversas boas!")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6530](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6530>) até linha 6532.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_perfilbio':
        await reply("📝 *COMO ALTERAR SUA BIOGRAFIA NO TINDER:*\n\nPara escrever uma descrição sobre você no perfil, envie:\n👉 *!perfil editar bio (seu texto)*\n\n*Exemplo:*\n!perfil editar bio Amante de jogos, música e conversas boas!");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0020 — !ajuda_perfilstatus

---
**Comando(s):** `!ajuda_perfilstatus`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6535 — `reply`:

````javascript
reply("💍 *COMO ALTERAR SEU STATUS DE RELACIONAMENTO:*\n\nPara atualizar seu status de relacionamento, envie:\n👉 *!perfil editar status (solteiro/namorando/etc)*\n\n*Exemplo:*\n!perfil editar status Solteiro(a)")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6534](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6534>) até linha 6536.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_perfilstatus':
        await reply("💍 *COMO ALTERAR SEU STATUS DE RELACIONAMENTO:*\n\nPara atualizar seu status de relacionamento, envie:\n👉 *!perfil editar status (solteiro/namorando/etc)*\n\n*Exemplo:*\n!perfil editar status Solteiro(a)");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0021 — !ajuda_perfilfoto

---
**Comando(s):** `!ajuda_perfilfoto`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6539 — `reply`:

````javascript
reply("🖼️ *COMO ALTERAR A FOTO DO SEU PERFIL:*\n\nEnvie ou responda a uma imagem com a legenda:\n👉 *!perfil editar foto*\n\nA foto será definida como imagem oficial do seu perfil no Tinder!")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6538](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6538>) até linha 6540.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_perfilfoto':
        await reply("🖼️ *COMO ALTERAR A FOTO DO SEU PERFIL:*\n\nEnvie ou responda a uma imagem com a legenda:\n👉 *!perfil editar foto*\n\nA foto será definida como imagem oficial do seu perfil no Tinder!");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0022 — !ajuda_seguir

---
**Comando(s):** `!ajuda_seguir`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6543 — `reply`:

````javascript
reply("💘 *COMO DAR CRUSH / SEGUIR ALGUÉM:*\n\nPara dar um Crush ou seguir um membro, você deve marcar a pessoa:\n👉 *!seguir @usuario*\n\n*Exemplo:*\n!seguir @5511999999999\n\n💡 *Dica:* Você também pode responder à mensagem da pessoa digitando apenas *!seguir*")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6542](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6542>) até linha 6544.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_seguir':
        await reply("💘 *COMO DAR CRUSH / SEGUIR ALGUÉM:*\n\nPara dar um Crush ou seguir um membro, você deve marcar a pessoa:\n👉 *!seguir @usuario*\n\n*Exemplo:*\n!seguir @5511999999999\n\n💡 *Dica:* Você também pode responder à mensagem da pessoa digitando apenas *!seguir*");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0023 — !ajuda_pararseguir

---
**Comando(s):** `!ajuda_pararseguir`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6547 — `reply`:

````javascript
reply("💔 *COMO PARAR DE SEGUIR ALGUÉM:*\n\nPara remover um crush ou deixar de seguir alguém, mencione o membro:\n👉 *!pararseguir @usuario*\n\n*Exemplo:*\n!pararseguir @5511999999999")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6546](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6546>) até linha 6548.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_pararseguir':
        await reply("💔 *COMO PARAR DE SEGUIR ALGUÉM:*\n\nPara remover um crush ou deixar de seguir alguém, mencione o membro:\n👉 *!pararseguir @usuario*\n\n*Exemplo:*\n!pararseguir @5511999999999");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0024 — !ajuda_removerperfil

---
**Comando(s):** `!ajuda_removerperfil`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6551 — `reply`:

````javascript
reply("🚫 *COMO REMOVER UM PERFIL (DONO/ADMIN):*\n\nPara excluir o perfil de um membro específico, mencione a pessoa:\n👉 *!removerperfil @usuario*\n\n*Exemplo:*\n!removerperfil @5511999999999")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6550](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6550>) até linha 6552.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_removerperfil':
        await reply("🚫 *COMO REMOVER UM PERFIL (DONO/ADMIN):*\n\nPara excluir o perfil de um membro específico, mencione a pessoa:\n👉 *!removerperfil @usuario*\n\n*Exemplo:*\n!removerperfil @5511999999999");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0025 — !ajuda_mlbbheroi

---
**Comando(s):** `!ajuda_mlbbheroi`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6555 — `reply`:

````javascript
reply("🦸 *COMO VER INFORMAÇÕES DE UM HERÓI MLBB:*\n\nPara consultar atributos e habilidades de um herói de Mobile Legends, envie:\n👉 *!mlbbheroi (nome do herói)*\n\n*Exemplo:*\n!mlbbheroi Alucard\n!mlbbheroi Fanny")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6554](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6554>) até linha 6556.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_mlbbheroi':
        await reply("🦸 *COMO VER INFORMAÇÕES DE UM HERÓI MLBB:*\n\nPara consultar atributos e habilidades de um herói de Mobile Legends, envie:\n👉 *!mlbbheroi (nome do herói)*\n\n*Exemplo:*\n!mlbbheroi Alucard\n!mlbbheroi Fanny");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0026 — !ajuda_mlbbbuild

---
**Comando(s):** `!ajuda_mlbbbuild`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6559 — `reply`:

````javascript
reply("⚔️ *COMO VER BUILDS RECOMENDADAS NO MLBB:*\n\nPara ver a melhor build de itens para um herói, envie:\n👉 *!mlbbbuild (nome do herói)*\n\n*Exemplo:*\n!mlbbbuild Chou\n!mlbbbuild Ling")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6558](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6558>) até linha 6560.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_mlbbbuild':
        await reply("⚔️ *COMO VER BUILDS RECOMENDADAS NO MLBB:*\n\nPara ver a melhor build de itens para um herói, envie:\n👉 *!mlbbbuild (nome do herói)*\n\n*Exemplo:*\n!mlbbbuild Chou\n!mlbbbuild Ling");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0027 — !ajuda_mlbbemblema

---
**Comando(s):** `!ajuda_mlbbemblema`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6563 — `reply`:

````javascript
reply("🛡️ *COMO VER EMBLEMAS DE UM HERÓI:*\n\nPara consultar os emblemas e talentos ideais de um herói, envie:\n👉 *!mlbbemblema (nome do herói)*\n\n*Exemplo:*\n!mlbbemblema Gusion")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6562>) até linha 6564.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_mlbbemblema':
        await reply("🛡️ *COMO VER EMBLEMAS DE UM HERÓI:*\n\nPara consultar os emblemas e talentos ideais de um herói, envie:\n👉 *!mlbbemblema (nome do herói)*\n\n*Exemplo:*\n!mlbbemblema Gusion");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0028 — !ajuda_mlbbcounter

---
**Comando(s):** `!ajuda_mlbbcounter`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6567 — `reply`:

````javascript
reply("💥 *COMO CONSULTAR COUNTERS NO MLBB:*\n\nPara saber quais heróis são fortes contra outro, envie:\n👉 *!mlbbcounter (nome do herói)*\n\n*Exemplo:*\n!mlbbcounter Wanwan")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6566](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6566>) até linha 6568.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_mlbbcounter':
        await reply("💥 *COMO CONSULTAR COUNTERS NO MLBB:*\n\nPara saber quais heróis são fortes contra outro, envie:\n👉 *!mlbbcounter (nome do herói)*\n\n*Exemplo:*\n!mlbbcounter Wanwan");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0029 — !ajuda_mlbbdicas

---
**Comando(s):** `!ajuda_mlbbdicas`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6571 — `reply`:

````javascript
reply("💡 *COMO CONSULTAR DICAS DE JOGO NO MLBB:*\n\nPara receber estratégias de rotação e posicionamento, envie:\n👉 *!mlbbdicas (nome do herói ou rota)*\n\n*Exemplo:*\n!mlbbdicas Hayabusa")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6570](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6570>) até linha 6572.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_mlbbdicas':
        await reply("💡 *COMO CONSULTAR DICAS DE JOGO NO MLBB:*\n\nPara receber estratégias de rotação e posicionamento, envie:\n👉 *!mlbbdicas (nome do herói ou rota)*\n\n*Exemplo:*\n!mlbbdicas Hayabusa");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0030 — !ajuda_mlbbcombo

---
**Comando(s):** `!ajuda_mlbbcombo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6575 — `reply`:

````javascript
reply("⚡ *COMO CONSULTAR COMBOS DE HABILIDADES:*\n\nPara ver a sequência correta de combos de um herói, envie:\n👉 *!mlbbcombo (nome do herói)*\n\n*Exemplo:*\n!mlbbcombo Kagura")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6574](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6574>) até linha 6576.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_mlbbcombo':
        await reply("⚡ *COMO CONSULTAR COMBOS DE HABILIDADES:*\n\nPara ver a sequência correta de combos de um herói, envie:\n👉 *!mlbbcombo (nome do herói)*\n\n*Exemplo:*\n!mlbbcombo Kagura");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0031 — !ajuda_draftfacil

---
**Comando(s):** `!ajuda_draftfacil`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6579 — `reply`:

````javascript
reply("🤖 *COMO USAR O DRAFT FÁCIL IA NO MLBB:*\n\nPara analisar partidas e counters 1v1 com Inteligência Artificial, envie:\n👉 *!draftfacil (herói inimigo vs seu herói)*\n\n*Exemplo:*\n!draftfacil Fanny vs Khufra")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6578](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6578>) até linha 6580.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_draftfacil':
        await reply("🤖 *COMO USAR O DRAFT FÁCIL IA NO MLBB:*\n\nPara analisar partidas e counters 1v1 com Inteligência Artificial, envie:\n👉 *!draftfacil (herói inimigo vs seu herói)*\n\n*Exemplo:*\n!draftfacil Fanny vs Khufra");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0032 — !ajuda_drafttime

---
**Comando(s):** `!ajuda_drafttime`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6583 — `reply`:

````javascript
reply("🤖 *COMO ANALISAR DRAFT DE TIME COMPLETO:*\n\nPara analisar a composição de 5 heróis do seu time, envie:\n👉 *!drafttime (herói1, herói2, herói3, herói4, herói5)*\n\n*Exemplo:*\n!drafttime Tigreal, Granger, Chou, Pharsa, Paquito")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6582](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6582>) até linha 6584.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_drafttime':
        await reply("🤖 *COMO ANALISAR DRAFT DE TIME COMPLETO:*\n\nPara analisar a composição de 5 heróis do seu time, envie:\n👉 *!drafttime (herói1, herói2, herói3, herói4, herói5)*\n\n*Exemplo:*\n!drafttime Tigreal, Granger, Chou, Pharsa, Paquito");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0033 — !ajuda_mlbbrecrutar

---
**Comando(s):** `!ajuda_mlbbrecrutar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6587 — `reply`:

````javascript
reply("📢 *COMO ANUNCIAR VAGAS / RECRUTAR SQUAD:*\n\nPara divulgar uma vaga de squad no grupo, envie:\n👉 *!mlbbrecrutar (rota desejada + requisitos)*\n\n*Exemplo:*\n!mlbbrecrutar Precisa-se de Jungler Mythic para Squad!")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6586](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6586>) até linha 6588.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_mlbbrecrutar':
        await reply("📢 *COMO ANUNCIAR VAGAS / RECRUTAR SQUAD:*\n\nPara divulgar uma vaga de squad no grupo, envie:\n👉 *!mlbbrecrutar (rota desejada + requisitos)*\n\n*Exemplo:*\n!mlbbrecrutar Precisa-se de Jungler Mythic para Squad!");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0034 — !ajuda_mlbbrank

---
**Comando(s):** `!ajuda_mlbbrank`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6591 — `reply`:

````javascript
reply("🎖️ *COMO ATUALIZAR SEU ELO NO MLBB:*\n\nPara atualizar seu elo atual no sistema, envie:\n👉 *!mlbbrank (seu elo atual)*\n\n*Exemplo:*\n!mlbbrank Mítico Glória 50 estrelas")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6590](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6590>) até linha 6592.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_mlbbrank':
        await reply("🎖️ *COMO ATUALIZAR SEU ELO NO MLBB:*\n\nPara atualizar seu elo atual no sistema, envie:\n👉 *!mlbbrank (seu elo atual)*\n\n*Exemplo:*\n!mlbbrank Mítico Glória 50 estrelas");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0035 — !ajuda_mlbbwinrate

---
**Comando(s):** `!ajuda_mlbbwinrate`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6595 — `reply`:

````javascript
reply("📈 *COMO ATUALIZAR SEU WIN RATE (%):*\n\nPara registrar sua taxa de vitórias no perfil, envie:\n👉 *!mlbbwinrate (sua %)*\n\n*Exemplo:*\n!mlbbwinrate 65%")
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6594](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6594>) até linha 6596.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'ajuda_mlbbwinrate':
        await reply("📈 *COMO ATUALIZAR SEU WIN RATE (%):*\n\nPara registrar sua taxa de vitórias no perfil, envie:\n👉 *!mlbbwinrate (sua %)*\n\n*Exemplo:*\n!mlbbwinrate 65%");
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.


# C0036 — !roles

---
**Comando(s):** `!roles` / `!role.lista` / `!listaroles`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:6604 — `reply`:

````javascript
reply('⚠️ Este comando só pode ser usado em grupos.')
````

Envio em index.js:6610 — `reply`:

````javascript
reply('🪩 Nenhum rolê ativo no momento.')
````

Envio em index.js:6621 — `sendMessage`:

````javascript
nazu.sendMessage(sendTarget, { text: listText })
````

Envio em index.js:6623 — `reply`:

````javascript
reply('📬 Enviei a lista de rolês no seu privado!', { mentions: [sender] })
````

Envio em index.js:6627 — `reply`:

````javascript
reply('❌ Não consegui enviar a lista de rolês agora. Tente novamente mais tarde.')
````

Envio em index.js:6631 — `reply`:

````javascript
reply('❌ Ocorreu um erro ao listar os rolês.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 6608:
````javascript
roleEntries = Object.entries(groupData.roles || {})
````

Linha 6617:
````javascript
listLines = roleEntries.map(([roleCode, roleData], index) => formatRoleSummary(roleCode, roleData, roleEntries.length > 1 ? index : null))
````

Linha 6618:
````javascript
listText = `🪩 *Rolês ativos*\n\n${listLines.join('\n\n')}\n\n🙋 Reaja com ${ROLE_GOING_BASE} ou use ${groupPrefix}role.vou CODIGO\n🤷 Reaja com ${ROLE_NOT_GOING_BASE} ou use ${groupPrefix}role.nvou CODIGO`
````



### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

### Retorno de formatRoleSummary — [index.js:3040](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3040>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
6603: se (!isGroup)
6609: se (!roleEntries.length)
6622: se (sendInPv && sendTarget !== from)
````
Barreiras locais de papel/contexto:

index.js:6603
````javascript
if (!isGroup) {
            await reply('⚠️ Este comando só pode ser usado em grupos.');
            break;
          }
````

**Local:** [index.js:6599](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6599>) até linha 6634.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'roles':
      case 'role.lista':
      case 'listaroles': {
        try {
          if (!isGroup) {
            await reply('⚠️ Este comando só pode ser usado em grupos.');
            break;
          }

          const roleEntries = Object.entries(groupData.roles || {});
          if (!roleEntries.length) {
            await reply('🪩 Nenhum rolê ativo no momento.');
            break;
          }

          const wantsPv = normalizar(args[0] || '') === 'pv';
          const sendInPv = !isGroupAdmin || wantsPv;
          const sendTarget = sendInPv ? sender : from;
          const listLines = roleEntries.map(([roleCode, roleData], index) => formatRoleSummary(roleCode, roleData, roleEntries.length > 1 ? index : null));
          const listText = `🪩 *Rolês ativos*\n\n${listLines.join('\n\n')}\n\n🙋 Reaja com ${ROLE_GOING_BASE} ou use ${groupPrefix}role.vou CODIGO\n🤷 Reaja com ${ROLE_NOT_GOING_BASE} ou use ${groupPrefix}role.nvou CODIGO`;

          try {
            await nazu.sendMessage(sendTarget, { text: listText });
            if (sendInPv && sendTarget !== from) {
              await reply('📬 Enviei a lista de rolês no seu privado!', { mentions: [sender] });
            }
          } catch (listError) {
            console.error('Erro ao enviar lista de rolês:', listError);
            await reply('❌ Não consegui enviar a lista de rolês agora. Tente novamente mais tarde.');
          }
        } catch (e) {
          console.error('Erro em listaroles:', e);
          await reply('❌ Ocorreu um erro ao listar os rolês.');
        }
        break;
      }
````

### Funções vinculadas

- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [formatRoleSummary — index.js:3040](../funcoes/F00059.md)
- [ensureRoleParticipants — index.js:1959](../funcoes/F00043.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Object.entries`, `roleEntries.map`, `listLines.join`, `console.error`


# C0037 — !perfil

---
**Comando(s):** `!perfil`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### perfilT — [start/dados/src/funcs/tinderT.js:121](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/tinderT.js:121>)

Envio em start/dados/src/funcs/tinderT.js:126 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
            text: "📖 *Comandos do Tinder:*\n\n" +
                  "• !perfil criar\n" +
                  "• !perfil editar nome|idade|cidade|bio|status|foto\n" +
                  "• !perfil ver [@menção | número | ranking]\n" +
                  "• !perfil excluir"
        }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:139 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Você já possui um perfil criado." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:161 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "💘 *Perfil criado com sucesso!*\nUse `!perfil editar` para completar seus dados." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:168 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não possui perfil. Crie um com `!perfil criar`." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:175 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
                text: "📝 *Como editar seu perfil:*\n\n" +
                      "!perfil editar nome [seu nome]\n" +
                      "!perfil editar idade [sua idade]\n" +
                      "!perfil editar cidade [sua cidade]\n" +
                      "!perfil editar bio [sua bio]\n" +
                      "!perfil editar status [seu status]\n" +
                      "!perfil editar foto (responda a uma imagem)"
            }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:194 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Responda a uma imagem ou envie uma imagem com o comando para defini-la como sua foto de perfil." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:209 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "📸 *Foto de perfil atualizada!*" }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:212 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Falha ao processar a imagem." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:217 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Informe o novo valor para o campo." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:222 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Nome muito longo (máximo 30 caracteres)." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:227 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "🔞 *ACESSO RESTRITO (SÓ +18):* O Tinder do grupo é exclusivo para maiores de 18 anos! Por favor, informe uma idade igual ou superior a 18 anos." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:231 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Cidade muito longa (máximo 50 caracteres)." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:235 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Bio muito longa (máximo 150 caracteres)." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:239 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Status muito longo (máximo 50 caracteres)." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:243 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Campo inválido. Use: nome, idade, cidade, bio, status ou foto." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:247 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "✅ *Campo atualizado com sucesso!*" }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:283 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `❌ Não há ninguém na posição ${arg} do ranking.` }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:300 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
                text: isSelf ? "❌ Você ainda não tem um perfil. Crie um com `!perfil criar`." : "❌ Este usuário não possui um perfil no Tinder."
            }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:310 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
                image: fs.readFileSync(perfil.foto),
                caption: texto,
                mentions: [resultado.chave]
            }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:317 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: texto, mentions: [resultado.chave] }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:324 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não possui um perfil para excluir." }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:344 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "🗑️ *Perfil excluído com sucesso.*" }, { quoted: info })
````

Envio em start/dados/src/funcs/tinderT.js:347 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
        text: "❓ Ação inválida. Use: criar, editar, ver ou excluir."
    }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 122:
````javascript
perfis = carregarPerfis()
````

Linha 166:
````javascript
resultado = encontrarPerfil(perfis, sender)
````

Linha 252:
````javascript
alvo = sender
````

Linha 256:
````javascript
quotedParticipant = info.message?.extendedTextMessage?.contextInfo?.participant
````

Linha 258:
````javascript
alvo = quotedParticipant
````

Linha 264:
````javascript
mentioned = info.message?.extendedTextMessage?.contextInfo?.mentionedJid
````

Linha 266:
````javascript
alvo = mentioned[0]
````

Linha 273:
````javascript
arg = args[1].trim()
````

Linha 277:
````javascript
lista = Object.values(perfis).sort((a, b) => b.totalSeguidores - a.totalSeguidores)
````

Linha 278:
````javascript
pos = parseInt(arg) - 1
````

Linha 280:
````javascript
alvo = lista[pos].id
````

Linha 288:
````javascript
cleanNumber = arg.replace(/[^\d]/g, '')
````

Linha 289:
````javascript
alvo = buildUserId(cleanNumber, config)
````

Linha 295:
````javascript
alvo = await normalizeUserId(nazu, alvo)
````

Linha 297:
````javascript
resultado = encontrarPerfil(perfis, alvo)
````

Linha 299:
````javascript
isSelf = idsMatch(alvo, sender)
````

Linha 305:
````javascript
perfil = resultado.perfil
````

Linha 306:
````javascript
ranking = calcularRanking(perfis, resultado.chave)
````

Linha 307:
````javascript
texto = formatarPerfil(perfil, ranking)
````

Linha 322:
````javascript
resultado = encontrarPerfil(perfis, sender)
````


### Retorno de perfilT — [start/dados/src/funcs/tinderT.js:121](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/tinderT.js:121>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função perfilT:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: fs.readFileSync(perfil.foto) (linha 311)

fs.readFileSync(perfil.foto)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6635](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6635>) até linha 6642.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'perfil': {
        try {
            await perfilT(nazu, info, sender, args, downloadContentFromMessage);
        } catch (err) {
            console.error('Erro no perfilT:', err);
        }
        break;
      }
````

### Funções vinculadas

- [perfilT — start/dados/src/funcs/tinderT.js:121](../funcoes/F00765.md)
- [carregarPerfis — start/dados/src/funcs/tinderT.js:23](../funcoes/F00760.md)
- [encontrarPerfil — start/dados/src/funcs/tinderT.js:74](../funcoes/F00763.md)
- [salvarPerfis — start/dados/src/funcs/tinderT.js:51](../funcoes/F00761.md)
- [buildUserId — start/dados/src/utils/helpers.js:476](../funcoes/F01404.md)
- [normalizeUserId — start/dados/src/utils/helpers.js:166](../funcoes/F01377.md)
- [idsMatch — start/dados/src/utils/helpers.js:135](../funcoes/F01375.md)
- [calcularRanking — start/dados/src/funcs/tinderT.js:64](../funcoes/F00762.md)
- [formatarPerfil — start/dados/src/funcs/tinderT.js:88](../funcoes/F00764.md)
- [isValidLid — start/dados/src/utils/helpers.js:447](../funcoes/F01400.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0038 — !mlbbperfil

---
**Comando(s):** `!mlbbperfil`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbPerfil — [start/dados/src/funcs/mlbb.js:616](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:616>)

Envio em start/dados/src/funcs/mlbb.js:633 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
            text: alvo === sender ? "❌ Você não possui um perfil MLBB registrado. Use `!mlbbregistrar ID SERVIDOR`." : "❌ Este usuário não possui um perfil MLBB registrado."
        }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:646 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text, mentions: [alvo] }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 617:
````javascript
alvo = sender
````

Linha 619:
````javascript
quotedParticipant = info.message?.extendedTextMessage?.contextInfo?.participant
````

Linha 620:
````javascript
alvo = quotedParticipant
````

Linha 622:
````javascript
mentioned = info.message?.extendedTextMessage?.contextInfo?.mentionedJid
````

Linha 623:
````javascript
alvo = mentioned[0]
````

Linha 626:
````javascript
n = args[0].replace(/[^\d]/g, '')
````

Linha 627:
````javascript
alvo = buildUserId(n, config)
````

Linha 629:
````javascript
alvo = await normalizeUserId(nazu, alvo)
````

Linha 630:
````javascript
db = loadDb()
````

Linha 631:
````javascript
player = db.players[alvo]
````

Linha 637:
````javascript
wr = player.win_rate_matches ? ((player.win_rate_wins / player.win_rate_matches) * 100).toFixed(2) + '%' : 'N/A'
````

Linha 638:
````javascript
text = `🎮 *Perfil MLBB — ${player.nickname || 'Desconhecido'}*\n\n` +
        `🆔 *ID do Jogo:* ${player.mlbb_id} (Servidor: ${player.server})\n` +
        `🏆 *Rank Atual:* ${player.rank || 'Não definido'}\n` +
        `🦸 *Herói Favorito:* ${player.favorite_hero || 'Não definido'}\n` +
        `🛣️ *Função Favorita:* ${player.favorite_role || 'Não definida'}\n` +
        `📊 *Taxa de Vitória:* ${wr} (${player.win_rate_wins || 0}V / ${player.win_rate_matches || 0} partidas)\n` +
        `${player.team_id ? `🛡️ *Time:* ${db.teams[player.team_id]?.name || 'Desconhecido'}\n` : ''}` +
        `\n_Use !mlbbeditar para atualizar seu perfil_`
````


### Retorno de mlbbPerfil — [start/dados/src/funcs/mlbb.js:616](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:616>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbPerfil:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6645](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6645>) até linha 6647.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbperfil':
        await mlbbPerfil(nazu, info, sender, args, config);
        break;
````

### Funções vinculadas

- [mlbbPerfil — start/dados/src/funcs/mlbb.js:616](../funcoes/F00272.md)
- [buildUserId — start/dados/src/utils/helpers.js:476](../funcoes/F01404.md)
- [normalizeUserId — start/dados/src/utils/helpers.js:166](../funcoes/F01377.md)
- [loadDb — start/dados/src/funcs/mlbb.js:33](../funcoes/F00235.md)
- [isValidLid — start/dados/src/utils/helpers.js:447](../funcoes/F01400.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)


# C0039 — !mlbbexcluirperfil

---
**Comando(s):** `!mlbbexcluirperfil`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbExcluirPerfil — [start/dados/src/funcs/mlbb.js:649](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:649>)

Envio em start/dados/src/funcs/mlbb.js:651 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não possui um perfil MLBB registrado." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:654 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "✅ Perfil MLBB excluído com sucesso." }, { quoted: info })
````


### Retorno de mlbbExcluirPerfil — [start/dados/src/funcs/mlbb.js:649](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:649>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbExcluirPerfil:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6648](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6648>) até linha 6650.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbexcluirperfil':
        await mlbbExcluirPerfil(nazu, info, sender);
        break;
````

### Funções vinculadas

- [mlbbExcluirPerfil — start/dados/src/funcs/mlbb.js:649](../funcoes/F00273.md)
- [loadDb — start/dados/src/funcs/mlbb.js:33](../funcoes/F00235.md)
- [saveDb — start/dados/src/funcs/mlbb.js:39](../funcoes/F00236.md)


# C0040 — !mlbbadmin

---
**Comando(s):** `!mlbbadmin`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbAdmin — [start/dados/src/funcs/mlbb.js:1069](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1069>)

Envio em start/dados/src/funcs/mlbb.js:1070 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "🚫 Este comando é apenas para o dono do bot!" }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1071 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
        text: "🔧 *Admin MLBB — Comandos*\n\n*Heróis:*\n• `!mlbbadmin addheroi [nome]`\n• `!mlbbadmin editheroi [nome] [campo] [valor]`\n• `!mlbbadmin delheroi [nome]`\n• `!mlbbadmin limpacache`\n\n*Campos:* role, build, emblem, counter, dicas, combo\n\n*Comunidades:*\n• `!mlbbadmin addcomunidade [nome] | [link]`\n• `!mlbbadmin editcomunidade [id] [campo] [valor]`\n• `!mlbbadmin delcomunidade [id]`\n• `!mlbbadmin listarcomunidades`"
    }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1081 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Forneça o nome do herói." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1082 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Este herói já existe." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1085 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `✅ Herói *${args[1]}* adicionado.` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1088 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Herói não encontrado." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1091 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Formato: `!mlbbadmin editheroi [nome] [campo] [valor]`" }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1094 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `✅ Herói *${heroes[heroName].name}* atualizado.` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1097 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Herói não encontrado." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1100 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `✅ Herói removido.` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1107 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `✅ Cache da API limpo com sucesso!` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1109 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `❌ Erro ao limpar cache: ${e.message}` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1115 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: '🔄 Sincronizando dados do MLBB...' }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1117 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `✅ Sincronização concluída! Total de heróis no banco local: *${resSync.total}*` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1119 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `❌ Erro na sincronização: ${e.message}` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1124 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Formato: `!mlbbadmin addcomunidade [nome] | [link]`" }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1129 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `✅ Comunidade *${partes[0]}* adicionada! ID: ${novoId}` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1136 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Formato: `!mlbbadmin editcomunidade [id] [campo] [valor]`" }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1139 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Comunidade não encontrada." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1142 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `✅ Comunidade atualizada!` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1149 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Comunidade não encontrada." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1152 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `✅ Comunidade removida!` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1157 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Nenhuma comunidade cadastrada." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1160 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:1164 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Subcomando inválido. Use `!mlbbadmin` para ver os comandos." }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 1076:
````javascript
heroes = loadHeroes()
````

Linha 1077:
````javascript
heroName = args[1]?.toLowerCase()
````

Linha 1116:
````javascript
resSync = await syncMLBBData()
````

Linha 1123:
````javascript
partes = args.slice(1).join(' ').split('|').map(p => p.trim())
````

Linha 1125:
````javascript
cd = loadComunidades()
````

Linha 1126:
````javascript
novoId = cd.comunidades.length > 0 ? Math.max(...cd.comunidades.map(c => c.id)) + 1 : 1
````

Linha 1137:
````javascript
cd = loadComunidades()
````

Linha 1147:
````javascript
cd = loadComunidades()
````

Linha 1156:
````javascript
cd = loadComunidades()
````

Linha 1158:
````javascript
text = "🌐 *Lista de Comunidades:*\n\n"
````

Linha 1159:
````javascript
text += `ID: ${c.id} | ${c.nome} | ${c.link}\n`
````


### Retorno de mlbbAdmin — [start/dados/src/funcs/mlbb.js:1069](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1069>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbAdmin:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6651](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6651>) até linha 6653.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbadmin':
        await mlbbAdmin(nazu, info, sender, args, isOwner);
        break;
````

### Funções vinculadas

- [mlbbAdmin — start/dados/src/funcs/mlbb.js:1069](../funcoes/F00302.md)
- [loadHeroes — start/dados/src/funcs/mlbb.js:40](../funcoes/F00237.md)
- [saveHeroes — start/dados/src/funcs/mlbb.js:46](../funcoes/F00238.md)
- [loadComunidades — start/dados/src/funcs/mlbb.js:47](../funcoes/F00239.md)
- [saveComunidades — start/dados/src/funcs/mlbb.js:53](../funcoes/F00240.md)


# C0041 — !mlbbregistrar

---
**Comando(s):** `!mlbbregistrar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbRegistrar — [start/dados/src/funcs/mlbb.js:657](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:657>)

Envio em start/dados/src/funcs/mlbb.js:658 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Uso: `!mlbbregistrar [ID] [SERVIDOR]`\n*Exemplo:* `!mlbbregistrar 123456789 2001`" }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:660 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Você já possui um perfil. Use `!mlbbeditar` para modificar." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:663 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `✅ Perfil MLBB registrado!\n\n🆔 *ID:* ${args[0]}\n🌐 *Servidor:* ${args[1]}\n\nUse *!mlbbeditar* para completar seu perfil.` }, { quoted: info })
````


### Retorno de mlbbRegistrar — [start/dados/src/funcs/mlbb.js:657](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:657>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbRegistrar:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6654](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6654>) até linha 6656.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbregistrar':
        await mlbbRegistrar(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbRegistrar — start/dados/src/funcs/mlbb.js:657](../funcoes/F00274.md)
- [loadDb — start/dados/src/funcs/mlbb.js:33](../funcoes/F00235.md)
- [saveDb — start/dados/src/funcs/mlbb.js:39](../funcoes/F00236.md)


# C0042 — !mlbbeditar

---
**Comando(s):** `!mlbbeditar`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbEditar — [start/dados/src/funcs/mlbb.js:666](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:666>)

Envio em start/dados/src/funcs/mlbb.js:669 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não possui um perfil MLBB. Use `!mlbbregistrar`." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:670 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Uso: `!mlbbeditar [campo] [valor]`\n\n*Campos:* nickname, rank, heroi, funcao, id, servidor\n\n*Exemplo:* `!mlbbeditar rank Mythic`" }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:673 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Campo inválido. Use: nickname, rank, heroi, funcao, id ou servidor." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:676 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `✅ *${campo}* atualizado para: *${player[campo]}*` }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 667:
````javascript
db = loadDb()
````

Linha 668:
````javascript
player = db.players[sender]
````

Linha 671:
````javascript
campos = { 'nickname': 'nickname', 'nick': 'nickname', 'rank': 'rank', 'heroi': 'favorite_hero', 'hero': 'favorite_hero', 'funcao': 'favorite_role', 'role': 'favorite_role', 'id': 'mlbb_id', 'servidor': 'server' }
````

Linha 672:
````javascript
campo = campos[args[0].toLowerCase()]
````


### Retorno de mlbbEditar — [start/dados/src/funcs/mlbb.js:666](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:666>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbEditar:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6657](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6657>) até linha 6659.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbeditar':
        await mlbbEditar(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbEditar — start/dados/src/funcs/mlbb.js:666](../funcoes/F00275.md)
- [loadDb — start/dados/src/funcs/mlbb.js:33](../funcoes/F00235.md)
- [saveDb — start/dados/src/funcs/mlbb.js:39](../funcoes/F00236.md)


# C0043 — !mlbbrank

---
**Comando(s):** `!mlbbrank`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbRank — [start/dados/src/funcs/mlbb.js:931](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:931>)

Envio em start/dados/src/funcs/mlbb.js:934 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não possui um perfil MLBB. Use `!mlbbregistrar`." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:935 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Uso: `!mlbbrank [rank]`\n*Exemplo:* `!mlbbrank Mythic`" }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:938 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `🏆 Rank atualizado para: *${player.rank}*` }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 932:
````javascript
db = loadDb()
````

Linha 933:
````javascript
player = db.players[sender]
````


### Retorno de mlbbRank — [start/dados/src/funcs/mlbb.js:931](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:931>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbRank:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6660](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6660>) até linha 6662.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbrank':
        await mlbbRank(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbRank — start/dados/src/funcs/mlbb.js:931](../funcoes/F00286.md)
- [loadDb — start/dados/src/funcs/mlbb.js:33](../funcoes/F00235.md)
- [saveDb — start/dados/src/funcs/mlbb.js:39](../funcoes/F00236.md)


# C0044 — !mlbbranking

---
**Comando(s):** `!mlbbranking`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbRanking — [start/dados/src/funcs/mlbb.js:941](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:941>)

Envio em start/dados/src/funcs/mlbb.js:944 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Nenhum jogador registrado." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:949 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text, mentions: players.slice(0, 10).map(p => p.id) }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 942:
````javascript
db = loadDb()
````

Linha 943:
````javascript
players = Object.values(db.players)
````

Linha 947:
````javascript
text = "🏆 *Ranking MLBB do Grupo* 🏆\n\n"
````

Linha 948:
````javascript
text += `${i+1}º — @${p.id.split('@')[0]} (${p.rank || 'N/A'})\n`
````


### Retorno de mlbbRanking — [start/dados/src/funcs/mlbb.js:941](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:941>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbRanking:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6663](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6663>) até linha 6665.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbranking':
        await mlbbRanking(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbRanking — start/dados/src/funcs/mlbb.js:941](../funcoes/F00287.md)
- [loadDb — start/dados/src/funcs/mlbb.js:33](../funcoes/F00235.md)


# C0045 — !mlbbtopglobal

---
**Comando(s):** `!mlbbtopglobal`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbTopGlobal — [start/dados/src/funcs/mlbb.js:952](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:952>)

Envio em start/dados/src/funcs/mlbb.js:955 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Nenhum jogador registrado." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:962 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text, mentions: players.slice(0, 10).map(p => p.id) }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 953:
````javascript
db = loadDb()
````

Linha 954:
````javascript
players = Object.values(db.players)
````

Linha 957:
````javascript
text = "🌍 *Top Global (Vitórias)* 🌍\n\n"
````

Linha 959:
````javascript
wr = p.win_rate_matches ? ((p.win_rate_wins / p.win_rate_matches) * 100).toFixed(1) + '%' : 'N/A'
````

Linha 960:
````javascript
text += `${i+1}º — @${p.id.split('@')[0]} (${p.win_rate_wins || 0}V | WR: ${wr})\n`
````


### Retorno de mlbbTopGlobal — [start/dados/src/funcs/mlbb.js:952](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:952>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbTopGlobal:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6666](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6666>) até linha 6668.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbtopglobal':
        await mlbbTopGlobal(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbTopGlobal — start/dados/src/funcs/mlbb.js:952](../funcoes/F00288.md)
- [loadDb — start/dados/src/funcs/mlbb.js:33](../funcoes/F00235.md)


# C0046 — !mlbbwinrate

---
**Comando(s):** `!mlbbwinrate`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbWinrate — [start/dados/src/funcs/mlbb.js:965](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:965>)

Envio em start/dados/src/funcs/mlbb.js:968 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Você não possui um perfil MLBB registrado." }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:969 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Uso: `!mlbbwinrate [partidas] [vitórias]`" }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:974 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `📊 Taxa de Vitória atualizada: *${wr}%* (${player.win_rate_wins}V / ${player.win_rate_matches} partidas)` }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 966:
````javascript
db = loadDb()
````

Linha 967:
````javascript
player = db.players[sender]
````

Linha 973:
````javascript
wr = ((player.win_rate_wins / player.win_rate_matches) * 100).toFixed(2)
````


### Retorno de mlbbWinrate — [start/dados/src/funcs/mlbb.js:965](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:965>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbWinrate:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6669](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6669>) até linha 6671.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbwinrate':
        await mlbbWinrate(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbWinrate — start/dados/src/funcs/mlbb.js:965](../funcoes/F00289.md)
- [loadDb — start/dados/src/funcs/mlbb.js:33](../funcoes/F00235.md)
- [saveDb — start/dados/src/funcs/mlbb.js:39](../funcoes/F00236.md)


# C0047 — !mlbbtime

---
**Comando(s):** `!mlbbtime`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbTime — [start/dados/src/funcs/mlbb.js:1006](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1006>)

Envio em start/dados/src/funcs/mlbb.js:1007 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "🛡️ *Sistema de Times MLBB*\n\nEm breve você poderá criar e gerenciar times!\n\n_Use !mlbbrecrutar para encontrar jogadores._" }, { quoted: info })
````


### Retorno de mlbbTime — [start/dados/src/funcs/mlbb.js:1006](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:1006>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbTime:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6672](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6672>) até linha 6674.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbtime':
        await mlbbTime(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbTime — start/dados/src/funcs/mlbb.js:1006](../funcoes/F00294.md)


# C0048 — !mlbbheroi

---
**Comando(s):** `!mlbbheroi`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbHeroi — [start/dados/src/funcs/mlbb.js:682](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:682>)

Envio em start/dados/src/funcs/mlbb.js:684 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Forneça o nome de um herói.\n*Exemplo:* `!mlbbheroi Wanwan`" }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:690 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `❌ Herói *${heroName}* não encontrado.\n\n💡 Verifique o nome e tente novamente.` }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 683:
````javascript
heroName = args.join(' ').trim()
````


#### mlbbHeroiLocal — [start/dados/src/funcs/mlbb.js:693](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:693>)

Envio em start/dados/src/funcs/mlbb.js:707 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
                image: imageBuffer,
                caption: text
            }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:716 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 694:
````javascript
buildList = Array.isArray(hero.build) ? hero.build.map((item, i) => `  ${i+1}️⃣ ${item}`).join('\n') : hero.build
````

Linha 695:
````javascript
text = `🎮 *${hero.name.toUpperCase()}* — GUIA DE HERÓI MLBB\n${'─'.repeat(32)}\n\n` +
        `⚔️ *Função:* ${hero.role || 'Herói MLBB'}\n` +
        `🔥 *Tier no Meta:* ${hero.tier || 'S'}\n\n` +
        `🛠️ *Build Recomendada:*\n${buildList}\n\n` +
        `🛡️ *Set de Emblema:*\n${hero.emblem || 'N/A'}\n\n` +
        `❌ *Counters & Ameaças:*\n${hero.counter || 'N/A'}\n\n` +
        `💡 *Dicas de Jogo:*\n${hero.dicas || 'Sem dicas disponíveis'}\n\n` +
        `💥 *Combo Recomendado:*\n${hero.combo || 'Sem combo disponível'}`
````

Linha 705:
````javascript
imageBuffer = await gerarHeroCanvas(hero)
````


### Retorno de mlbbHeroi — [start/dados/src/funcs/mlbb.js:682](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:682>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbHeroi:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbHeroiLocal:

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: imageBuffer (linha 708)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6675](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6675>) até linha 6677.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbheroi':
        await mlbbHeroi(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbHeroi — start/dados/src/funcs/mlbb.js:682](../funcoes/F00276.md)
- [encontrarHeroiLocal — start/dados/src/funcs/mlbb.js:383](../funcoes/F00257.md)
- [mlbbHeroiLocal — start/dados/src/funcs/mlbb.js:693](../funcoes/F00277.md)
- [loadHeroes — start/dados/src/funcs/mlbb.js:40](../funcoes/F00237.md)
- [normalizarNome — start/dados/src/funcs/mlbb.js:377](../funcoes/F00256.md)
- [gerarHeroCanvas — start/dados/src/funcs/mlbb.js:182](../funcoes/F00249.md)
- [cacheItemImage — start/dados/src/funcs/mlbb_scraper.js:59](../funcoes/F00322.md)


# C0049 — !mlbbbuild

---
**Comando(s):** `!mlbbbuild`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbBuild — [start/dados/src/funcs/mlbb.js:722](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:722>)

Envio em start/dados/src/funcs/mlbb.js:724 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Forneça o nome de um herói.\n*Exemplo:* `!mlbbbuild Layla`" }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:726 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `🔍 Buscando build de *${heroName}*...` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:741 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, {
                    text: `🛠️ *Build de ${h.name}* (dados locais)\n\n` + (Array.isArray(h.build) ? h.build.map((item, i) => `${i+1}️⃣ ${item}`).join('\n') : h.build)
                }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:745 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `❌ Build não encontrada para *${heroName}*.` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:768 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:770 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `❌ Erro ao buscar build de *${heroName}*.` }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 723:
````javascript
heroName = args.join(' ').trim()
````

Linha 731:
````javascript
laneUsada = 'gold'
````

Linha 733:
````javascript
data = await fetchHeroBuilds(heroName, lane)
````

Linha 734:
````javascript
laneUsada = lane
````

Linha 738:
````javascript
local = encontrarHeroiLocal(heroName)
````

Linha 740:
````javascript
h = local.hero
````

Linha 749:
````javascript
laneLabel = getLaneLabel(laneUsada.charAt(0).toUpperCase() + laneUsada.slice(1) + ' Lane')
````

Linha 750:
````javascript
equipMap = await getEquipmentMap()
````

Linha 752:
````javascript
text = `🛠️ *Builds de ${heroName}* — ${laneLabel}\n${'─'.repeat(30)}\n\n`
````

Linha 754:
````javascript
wr = (build.build_win_rate * 100).toFixed(1)
````

Linha 755:
````javascript
pr = (build.build_pick_rate * 100).toFixed(1)
````

Linha 756:
````javascript
emblem = translateEmblemName(build.emblem?.data?.emblemname || 'N/A')
````

Linha 757:
````javascript
spell = translateSpellName(build.battleskill?.data?.__data?.skillname || 'N/A')
````

Linha 758:
````javascript
equipIds = build.equipid || []
````

Linha 759:
````javascript
text += `${idx === 0 ? '🔥' : idx === 1 ? '⚡' : '💡'} *Build ${idx + 1}*\n`
````

Linha 760:
````javascript
text += `  📊 Taxa de Vitória: *${wr}%* | Taxa de Escolha: ${pr}%\n`
````

Linha 762:
````javascript
itemNames = equipIds.map((id, i) => `  ${i+1}️⃣ ${equipMap[id] || `Item #${id}`}`).join('\n')
````

Linha 763:
````javascript
text += `🔧 *Itens:*\n${itemNames}\n`
````

Linha 765:
````javascript
text += `  🛡️ Emblema: ${emblem}\n`
````

Linha 766:
````javascript
text += `  ✨ Feitiço: ${spell}\n\n`
````


### Retorno de mlbbBuild — [start/dados/src/funcs/mlbb.js:722](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:722>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbBuild:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6678](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6678>) até linha 6680.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbbuild':
        await mlbbBuild(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbBuild — start/dados/src/funcs/mlbb.js:722](../funcoes/F00278.md)
- [fetchHeroBuilds — start/dados/src/funcs/mlbb.js:326](../funcoes/F00252.md)
- [encontrarHeroiLocal — start/dados/src/funcs/mlbb.js:383](../funcoes/F00257.md)
- [getLaneLabel — start/dados/src/funcs/mlbb.js:422](../funcoes/F00263.md)
- [getEquipmentMap — start/dados/src/funcs/mlbb.js:142](../funcoes/F00248.md)
- [translateEmblemName — start/dados/src/funcs/mlbb.js:578](../funcoes/F00270.md)
- [translateSpellName — start/dados/src/funcs/mlbb.js:560](../funcoes/F00269.md)
- [getCache — start/dados/src/funcs/mlbb.js:64](../funcoes/F00244.md)
- [fetchApi — start/dados/src/funcs/mlbb.js:83](../funcoes/F00246.md)
- [setCache — start/dados/src/funcs/mlbb.js:74](../funcoes/F00245.md)
- [loadHeroes — start/dados/src/funcs/mlbb.js:40](../funcoes/F00237.md)
- [normalizarNome — start/dados/src/funcs/mlbb.js:377](../funcoes/F00256.md)
- [translateEquipmentName — start/dados/src/funcs/mlbb.js:449](../funcoes/F00268.md)
- [translateByMap — start/dados/src/funcs/mlbb.js:435](../funcoes/F00266.md)
- [ensureCacheDir — start/dados/src/funcs/mlbb.js:61](../funcoes/F00243.md)
- [replaceAllText — start/dados/src/funcs/mlbb.js:440](../funcoes/F00267.md)


# C0050 — !mlbbemblema

---
**Comando(s):** `!mlbbemblema`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Nenhum envio direto neste bloco. A resposta depende das chamadas listadas abaixo (ou o bloco só altera estado/reage).


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### mlbbEmblema — [start/dados/src/funcs/mlbb.js:826](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:826>)

Envio em start/dados/src/funcs/mlbb.js:828 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: "❌ Forneça o nome de um herói.\n*Exemplo:* `!mlbbemblema Layla`" }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:846 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:849 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `🛡️ *Emblema de ${local.hero.name}*\n\n${local.hero.emblem}` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:850 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `❌ Emblema não encontrado para *${heroName}*.` }, { quoted: info })
````

Envio em start/dados/src/funcs/mlbb.js:851 — `sendMessage`:

````javascript
nazu.sendMessage(info.key.remoteJid, { text: `❌ Erro ao buscar emblema de *${heroName}*.` }, { quoted: info })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 827:
````javascript
heroName = args.join(' ').trim()
````

Linha 831:
````javascript
buildsData = null
````

Linha 833:
````javascript
data = await fetchHeroBuilds(heroName, lane)
````

Linha 834:
````javascript
buildsData = data
````

Linha 837:
````javascript
best = buildsData.build.sort((a, b) => b.build_win_rate - a.build_win_rate)[0]
````

Linha 838:
````javascript
emblem = best.emblem?.data || {}
````

Linha 840:
````javascript
text = `🛡️ *Emblema Recomendado para ${heroName}*\n\n📛 *Emblema:* ${translateEmblemName(emblem.emblemname || 'N/A')}\n`
````

Linha 842:
````javascript
text += `📊 *Atributos:*\n`
````

Linha 843:
````javascript
text += `  • ${l.trim()}\n`
````

Linha 848:
````javascript
local = encontrarHeroiLocal(heroName)
````


### Retorno de mlbbEmblema — [start/dados/src/funcs/mlbb.js:826](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/mlbb.js:826>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função mlbbEmblema:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:6681](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:6681>) até linha 6683.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'mlbbemblema':
        await mlbbEmblema(nazu, info, sender, args);
        break;
````

### Funções vinculadas

- [mlbbEmblema — start/dados/src/funcs/mlbb.js:826](../funcoes/F00280.md)
- [fetchHeroBuilds — start/dados/src/funcs/mlbb.js:326](../funcoes/F00252.md)
- [translateEmblemAttributes — start/dados/src/funcs/mlbb.js:591](../funcoes/F00271.md)
- [translateEmblemName — start/dados/src/funcs/mlbb.js:578](../funcoes/F00270.md)
- [encontrarHeroiLocal — start/dados/src/funcs/mlbb.js:383](../funcoes/F00257.md)
- [getCache — start/dados/src/funcs/mlbb.js:64](../funcoes/F00244.md)
- [fetchApi — start/dados/src/funcs/mlbb.js:83](../funcoes/F00246.md)
- [setCache — start/dados/src/funcs/mlbb.js:74](../funcoes/F00245.md)
- [replaceAllText — start/dados/src/funcs/mlbb.js:440](../funcoes/F00267.md)
- [translateByMap — start/dados/src/funcs/mlbb.js:435](../funcoes/F00266.md)
- [loadHeroes — start/dados/src/funcs/mlbb.js:40](../funcoes/F00237.md)
- [normalizarNome — start/dados/src/funcs/mlbb.js:377](../funcoes/F00256.md)
- [ensureCacheDir — start/dados/src/funcs/mlbb.js:61](../funcoes/F00243.md)
