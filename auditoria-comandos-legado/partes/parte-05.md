# Catálogo — C0201 a C0250

Parte do inventário estático. Consulte README e REGRAS-GLOBAIS antes de interpretar permissões e condições.

# C0201 — !verificarurl

---
**Comando(s):** `!verificarurl` / `!checkurl` / `!urlsafe` / `!linkseguro`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:16653 — `reply`:

````javascript
reply(`🔒 *Verificador de Links*\n\n💡 *Como usar:*\n• ${prefix}verificarurl <link>\n\n✨ Verifica se um link é seguro ou malicioso usando a API FishFish.\n\n📌 *Exemplo:*\n${prefix}verificarurl exemplo.com`)
````

Envio em index.js:16664 — `reply`:

````javascript
reply('🔍 Verificando segurança do link... Aguarde!')
````

Envio em index.js:16675 — `reply`:

````javascript
reply(`✅ *Link Verificado*\n\n🔗 *Domínio:* ${domain}\n\n🟢 *Status:* Não encontrado em listas de ameaças\n\n⚠️ *Nota:* Isso não garante 100% de segurança, apenas que o link não está em bases de dados conhecidas de malware/phishing.`)
````

Envio em index.js:16698 — `reply`:

````javascript
reply(`🔒 *Resultado da Verificação*\n\n🔗 *Domínio:* ${domain}\n\n${emoji} *Status:* ${status}\n📋 *Categoria:* ${categoria}\n\n${descricao}${data.description ? `\n\n📝 *Detalhes:* ${data.description}` : ''}`)
````

Envio em index.js:16702 — `reply`:

````javascript
reply(`⚠️ Não foi possível verificar o link no momento.\n\nTente novamente mais tarde ou verifique manualmente em: https://www.virustotal.com`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 16657:
````javascript
urlToCheck = q.trim().toLowerCase()
````

Linha 16658:
````javascript
urlToCheck = urlToCheck.replace(/^https?:\/\//, '').replace(/\/$/, '')
````

Linha 16661:
````javascript
domainMatch = urlToCheck.match(/^([^\/]+)/)
````

Linha 16662:
````javascript
domain = domainMatch ? domainMatch[1] : urlToCheck
````

Linha 16668:
````javascript
response = await axios.get(`https://api.fishfish.gg/v1/domains/${encodeURIComponent(domain)}`, {
            timeout: 120000,
            validateStatus: (status) => status < 500
          })
````

Linha 16677:
````javascript
data = response.data
````

Linha 16678:
````javascript
categoria = data.category || 'unknown'
````

Linha 16680:
````javascript
emoji = '🔴'
````

Linha 16681:
````javascript
status = 'PERIGOSO'
````

Linha 16682:
````javascript
descricao = 'Este link foi identificado como malicioso!'
````

Linha 16685:
````javascript
emoji = '🟢'
````

Linha 16686:
````javascript
status = 'SEGURO'
````

Linha 16687:
````javascript
descricao = 'Este link é considerado seguro.'
````

Linha 16689:
````javascript
emoji = '🔴'
````

Linha 16690:
````javascript
status = 'PHISHING'
````

Linha 16691:
````javascript
descricao = '⚠️ Este link é usado para roubar dados pessoais!'
````

Linha 16693:
````javascript
emoji = '🔴'
````

Linha 16694:
````javascript
status = 'MALWARE'
````

Linha 16695:
````javascript
descricao = '⚠️ Este link pode infectar seu dispositivo!'
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
16652: se (!q)
16673: se (response.status === 404)
16676: se (response.data)
16684: se (categoria === 'safe')
16688: se (categoria === 'phishing')
16692: se (categoria === 'malware')
````

**Local:** [index.js:16648](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:16648>) até linha 16705.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'verificarurl':
      case 'checkurl':
      case 'urlsafe':
      case 'linkseguro': {
        if (!q) {
          return reply(`🔒 *Verificador de Links*\n\n💡 *Como usar:*\n• ${prefix}verificarurl <link>\n\n✨ Verifica se um link é seguro ou malicioso usando a API FishFish.\n\n📌 *Exemplo:*\n${prefix}verificarurl exemplo.com`);
        }

        // Limpar a URL
        let urlToCheck = q.trim().toLowerCase();
        urlToCheck = urlToCheck.replace(/^https?:\/\//, '').replace(/\/$/, '');
        
        // Extrair domínio
        const domainMatch = urlToCheck.match(/^([^\/]+)/);
        const domain = domainMatch ? domainMatch[1] : urlToCheck;

        await reply('🔍 Verificando segurança do link... Aguarde!');

        try {
          // Verificar domínio na API FishFish
          const response = await axios.get(`https://api.fishfish.gg/v1/domains/${encodeURIComponent(domain)}`, {
            timeout: 120000,
            validateStatus: (status) => status < 500
          });

          if (response.status === 404) {
            // Domínio não encontrado na base de dados maliciosos = provavelmente seguro
            await reply(`✅ *Link Verificado*\n\n🔗 *Domínio:* ${domain}\n\n🟢 *Status:* Não encontrado em listas de ameaças\n\n⚠️ *Nota:* Isso não garante 100% de segurança, apenas que o link não está em bases de dados conhecidas de malware/phishing.`);
          } else if (response.data) {
            const data = response.data;
            const categoria = data.category || 'unknown';
            
            let emoji = '🔴';
            let status = 'PERIGOSO';
            let descricao = 'Este link foi identificado como malicioso!';
            
            if (categoria === 'safe') {
              emoji = '🟢';
              status = 'SEGURO';
              descricao = 'Este link é considerado seguro.';
            } else if (categoria === 'phishing') {
              emoji = '🔴';
              status = 'PHISHING';
              descricao = '⚠️ Este link é usado para roubar dados pessoais!';
            } else if (categoria === 'malware') {
              emoji = '🔴';
              status = 'MALWARE';
              descricao = '⚠️ Este link pode infectar seu dispositivo!';
            }

            await reply(`🔒 *Resultado da Verificação*\n\n🔗 *Domínio:* ${domain}\n\n${emoji} *Status:* ${status}\n📋 *Categoria:* ${categoria}\n\n${descricao}${data.description ? `\n\n📝 *Detalhes:* ${data.description}` : ''}`);
          }
        } catch (e) {
          console.error('Erro ao verificar URL:', e);
          await reply(`⚠️ Não foi possível verificar o link no momento.\n\nTente novamente mais tarde ou verifique manualmente em: https://www.virustotal.com`);
        }
        break;
      }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().toLowerCase`, `q.trim`, `urlToCheck.replace(/^https?:\/\//, '').replace`, `urlToCheck.replace`, `urlToCheck.match`, `axios.get`, `encodeURIComponent`, `console.error`


# C0202 — !clima

---
**Comando(s):** `!clima` / `!tempo` / `!weather` / `!previsao`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:16715 — `reply`:

````javascript
reply(`🌤️ *Previsão do Tempo*\n\n💡 *Como usar:*\n• ${prefix}clima <cidade>\n\n📌 *Exemplos:*\n• ${prefix}clima São Paulo\n• ${prefix}clima Rio de Janeiro\n• ${prefix}clima Tokyo`)
````

Envio em index.js:16718 — `reply`:

````javascript
reply('🌤️ Consultando previsão do tempo... ⏳')
````

Envio em index.js:16769 — `reply`:

````javascript
reply(`${weatherEmoji} *Clima em ${cityName}*\n📍 ${region}, ${country}\n\n🌡️ *Temperatura:* ${tempC}°C\n🤒 *Sensação:* ${feelsLike}°C\n💧 *Umidade:* ${humidity}%\n💨 *Vento:* ${windKmph} km/h (${windDir})\n☀️ *Índice UV:* ${uvIndex}\n👁️ *Visibilidade:* ${visibility} km\n☁️ *Nuvens:* ${cloudcover}%\n\n📋 *Condição:* ${descPt}${forecast}`)
````

Envio em index.js:16772 — `reply`:

````javascript
reply('❌ Não consegui encontrar informações do clima para essa cidade. Verifique o nome e tente novamente!')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 16722:
````javascript
cidade = encodeURIComponent(q)
````

Linha 16723:
````javascript
response = await axios.get(`https://wttr.in/${cidade}?format=j1&lang=pt`, {
            timeout: 120000,
            headers: { 'User-Agent': 'curl/7.68.0' }
          })
````

Linha 16728:
````javascript
data = response.data
````

Linha 16729:
````javascript
current = data.current_condition[0]
````

Linha 16730:
````javascript
location = data.nearest_area[0]
````

Linha 16732:
````javascript
tempC = current.temp_C
````

Linha 16733:
````javascript
feelsLike = current.FeelsLikeC
````

Linha 16734:
````javascript
humidity = current.humidity
````

Linha 16735:
````javascript
windKmph = current.windspeedKmph
````

Linha 16736:
````javascript
windDir = current.winddir16Point
````

Linha 16737:
````javascript
uvIndex = current.uvIndex
````

Linha 16738:
````javascript
visibility = current.visibility
````

Linha 16739:
````javascript
cloudcover = current.cloudcover
````

Linha 16740:
````javascript
descPt = current.lang_pt?.[0]?.value || current.weatherDesc[0].value
````

Linha 16742:
````javascript
cityName = location.areaName[0].value
````

Linha 16743:
````javascript
region = location.region[0].value
````

Linha 16744:
````javascript
country = location.country[0].value
````

Linha 16747:
````javascript
weatherEmoji = '☀️'
````

Linha 16749:
````javascript
weatherEmoji = '🌧️'
````

Linha 16750:
````javascript
weatherEmoji = '☁️'
````

Linha 16751:
````javascript
weatherEmoji = '❄️'
````

Linha 16752:
````javascript
weatherEmoji = '⛈️'
````

Linha 16753:
````javascript
weatherEmoji = '🌫️'
````

Linha 16754:
````javascript
weatherEmoji = '⛅'
````

Linha 16755:
````javascript
weatherEmoji = '☀️'
````

Linha 16758:
````javascript
forecast = ''
````

Linha 16760:
````javascript
forecast = '\n\n📅 *Próximos dias:*\n'
````

Linha 16762:
````javascript
date = day.date.split('-').reverse().join('/')
````

Linha 16763:
````javascript
maxC = day.maxtempC
````

Linha 16764:
````javascript
minC = day.mintempC
````

Linha 16765:
````javascript
forecast += `• ${date}: ${minC}°C - ${maxC}°C\n`
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
16714: se (!q)
16749: se (desc.includes('chuva') || desc.includes('rain'))
16750: se (desc.includes('nublado') || desc.includes('cloud'))
16751: se (desc.includes('neve') || desc.includes('snow'))
16752: se (desc.includes('trovoada') || desc.includes('thunder'))
16753: se (desc.includes('nevoeiro') || desc.includes('fog'))
16754: se (desc.includes('parcialmente'))
16755: se (desc.includes('sol') || desc.includes('clear'))
16759: se (data.weather && data.weather.length > 0)
````

**Local:** [index.js:16710](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:16710>) até linha 16775.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'clima':
      case 'tempo':
      case 'weather':
      case 'previsao': {
        if (!q) {
          return reply(`🌤️ *Previsão do Tempo*\n\n💡 *Como usar:*\n• ${prefix}clima <cidade>\n\n📌 *Exemplos:*\n• ${prefix}clima São Paulo\n• ${prefix}clima Rio de Janeiro\n• ${prefix}clima Tokyo`);
        }

        await reply('🌤️ Consultando previsão do tempo... ⏳');

        try {
          // Usar wttr.in que é gratuito e não precisa de API key
          const cidade = encodeURIComponent(q);
          const response = await axios.get(`https://wttr.in/${cidade}?format=j1&lang=pt`, {
            timeout: 120000,
            headers: { 'User-Agent': 'curl/7.68.0' }
          });

          const data = response.data;
          const current = data.current_condition[0];
          const location = data.nearest_area[0];
          
          const tempC = current.temp_C;
          const feelsLike = current.FeelsLikeC;
          const humidity = current.humidity;
          const windKmph = current.windspeedKmph;
          const windDir = current.winddir16Point;
          const uvIndex = current.uvIndex;
          const visibility = current.visibility;
          const cloudcover = current.cloudcover;
          const descPt = current.lang_pt?.[0]?.value || current.weatherDesc[0].value;
          
          const cityName = location.areaName[0].value;
          const region = location.region[0].value;
          const country = location.country[0].value;

          // Emoji baseado na condição
          let weatherEmoji = '☀️';
          const desc = descPt.toLowerCase();
          if (desc.includes('chuva') || desc.includes('rain')) weatherEmoji = '🌧️';
          else if (desc.includes('nublado') || desc.includes('cloud')) weatherEmoji = '☁️';
          else if (desc.includes('neve') || desc.includes('snow')) weatherEmoji = '❄️';
          else if (desc.includes('trovoada') || desc.includes('thunder')) weatherEmoji = '⛈️';
          else if (desc.includes('nevoeiro') || desc.includes('fog')) weatherEmoji = '🌫️';
          else if (desc.includes('parcialmente')) weatherEmoji = '⛅';
          else if (desc.includes('sol') || desc.includes('clear')) weatherEmoji = '☀️';

          // Previsão dos próximos dias
          let forecast = '';
          if (data.weather && data.weather.length > 0) {
            forecast = '\n\n📅 *Próximos dias:*\n';
            data.weather.slice(0, 3).forEach((day, i) => {
              const date = day.date.split('-').reverse().join('/');
              const maxC = day.maxtempC;
              const minC = day.mintempC;
              forecast += `• ${date}: ${minC}°C - ${maxC}°C\n`;
            });
          }

          await reply(`${weatherEmoji} *Clima em ${cityName}*\n📍 ${region}, ${country}\n\n🌡️ *Temperatura:* ${tempC}°C\n🤒 *Sensação:* ${feelsLike}°C\n💧 *Umidade:* ${humidity}%\n💨 *Vento:* ${windKmph} km/h (${windDir})\n☀️ *Índice UV:* ${uvIndex}\n👁️ *Visibilidade:* ${visibility} km\n☁️ *Nuvens:* ${cloudcover}%\n\n📋 *Condição:* ${descPt}${forecast}`);
        } catch (e) {
          console.error('Erro ao buscar clima:', e);
          await reply('❌ Não consegui encontrar informações do clima para essa cidade. Verifique o nome e tente novamente!');
        }
        break;
      }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`encodeURIComponent`, `axios.get`, `descPt.toLowerCase`, `desc.includes`, `data.weather.slice(0, 3).forEach`, `data.weather.slice`, `day.date.split('-').reverse().join`, `day.date.split('-').reverse`, `day.date.split`, `console.error`


# C0203 — !hora

---
**Comando(s):** `!hora` / `!fuso` / `!horario` / `!timezone`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:16834 — `reply`:

````javascript
reply(`🕐 *Horário Atual*\n\n🇧🇷 *Brasil (Brasília):*\n⏰ ${horaBrasil}\n📅 ${dataBrasil}\n\n💡 *Ver outro fuso:*\n${prefix}hora <local>\n\n📍 *Locais disponíveis:*\nbrasil, eua, japao, china, coreia, londres, paris, portugal, dubai, australia, argentina...`)
````

Envio em index.js:16841 — `reply`:

````javascript
reply(`❌ Fuso horário "${q}" não encontrado!\n\n📍 *Locais disponíveis:*\nbrasil, eua, newyork, losangeles, japao, china, coreia, londres, paris, alemanha, portugal, russia, dubai, india, australia, argentina`)
````

Envio em index.js:16855 — `reply`:

````javascript
reply(`🕐 *Horário em ${q}*\n\n⏰ *Hora:* ${hora}\n📅 *Data:* ${data}\n\n🇧🇷 *Diferença do Brasil:* ${diffStr}`)
````

Envio em index.js:16858 — `reply`:

````javascript
reply('❌ Erro ao obter o horário. Tente novamente!')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 16784:
````javascript
fusos = {
          'brasil': 'America/Sao_Paulo',
          'br': 'America/Sao_Paulo',
          'saopaulo': 'America/Sao_Paulo',
          'sp': 'America/Sao_Paulo',
          'rio': 'America/Sao_Paulo',
          'brasilia': 'America/Sao_Paulo',
          'manaus': 'America/Manaus',
          'am': 'America/Manaus',
          'acre': 'America/Rio_Branco',
          'fernando': 'America/Noronha',
          'eua': 'America/New_York',
          'usa': 'America/New_York',
          'newyork': 'America/New_York',
          'ny': 'America/New_York',
          'losangeles': 'America/Los_Angeles',
          'la': 'America/Los_Angeles',
          'california': 'America/Los_Angeles',
          'japao': 'Asia/Tokyo',
          'japan': 'Asia/Tokyo',
          'tokyo': 'Asia/Tokyo',
          'china': 'Asia/Shanghai',
          'pequim': 'Asia/Shanghai',
          'coreia': 'Asia/Seoul',
          'korea': 'Asia/Seoul',
          'seul': 'Asia/Seoul',
          'londres': 'Europe/London',
          'london': 'Europe/London',
          'uk': 'Europe/London',
          'paris': 'Europe/Paris',
          'franca': 'Europe/Paris',
          'berlin': 'Europe/Berlin',
          'alemanha': 'Europe/Berlin',
          'portugal': 'Europe/Lisbon',
          'lisboa': 'Europe/Lisbon',
          'moscow': 'Europe/Moscow',
          'russia': 'Europe/Moscow',
          'dubai': 'Asia/Dubai',
          'india': 'Asia/Kolkata',
          'australia': 'Australia/Sydney',
          'sydney': 'Australia/Sydney',
          'argentina': 'America/Argentina/Buenos_Aires',
          'buenosaires': 'America/Argentina/Buenos_Aires'
        }
````

Linha 16830:
````javascript
agora = new Date()
````

Linha 16831:
````javascript
horaBrasil = agora.toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', second: '2-digit' })
````

Linha 16832:
````javascript
dataBrasil = agora.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo', weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })
````

Linha 16837:
````javascript
local = normalizar(q.toLowerCase().replace(/\s+/g, ''))
````

Linha 16838:
````javascript
timezone = fusos[local]
````

Linha 16845:
````javascript
agora = new Date()
````

Linha 16846:
````javascript
hora = agora.toLocaleString('pt-BR', { timeZone: timezone, hour: '2-digit', minute: '2-digit', second: '2-digit' })
````

Linha 16847:
````javascript
data = agora.toLocaleDateString('pt-BR', { timeZone: timezone, weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' })
````

Linha 16850:
````javascript
brTime = new Date(agora.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }))
````

Linha 16851:
````javascript
localTime = new Date(agora.toLocaleString('en-US', { timeZone: timezone }))
````

Linha 16852:
````javascript
diffHours = Math.round((localTime - brTime) / (1000 * 60 * 60))
````

Linha 16853:
````javascript
diffStr = diffHours >= 0 ? `+${diffHours}h` : `${diffHours}h`
````



### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
16829: se (!q)
16840: se (!timezone)
````

**Local:** [index.js:16780](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:16780>) até linha 16861.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'hora':
      case 'fuso':
      case 'horario':
      case 'timezone': {
        const fusos = {
          'brasil': 'America/Sao_Paulo',
          'br': 'America/Sao_Paulo',
          'saopaulo': 'America/Sao_Paulo',
          'sp': 'America/Sao_Paulo',
          'rio': 'America/Sao_Paulo',
          'brasilia': 'America/Sao_Paulo',
          'manaus': 'America/Manaus',
          'am': 'America/Manaus',
          'acre': 'America/Rio_Branco',
          'fernando': 'America/Noronha',
          'eua': 'America/New_York',
          'usa': 'America/New_York',
          'newyork': 'America/New_York',
          'ny': 'America/New_York',
          'losangeles': 'America/Los_Angeles',
          'la': 'America/Los_Angeles',
          'california': 'America/Los_Angeles',
          'japao': 'Asia/Tokyo',
          'japan': 'Asia/Tokyo',
          'tokyo': 'Asia/Tokyo',
          'china': 'Asia/Shanghai',
          'pequim': 'Asia/Shanghai',
          'coreia': 'Asia/Seoul',
          'korea': 'Asia/Seoul',
          'seul': 'Asia/Seoul',
          'londres': 'Europe/London',
          'london': 'Europe/London',
          'uk': 'Europe/London',
          'paris': 'Europe/Paris',
          'franca': 'Europe/Paris',
          'berlin': 'Europe/Berlin',
          'alemanha': 'Europe/Berlin',
          'portugal': 'Europe/Lisbon',
          'lisboa': 'Europe/Lisbon',
          'moscow': 'Europe/Moscow',
          'russia': 'Europe/Moscow',
          'dubai': 'Asia/Dubai',
          'india': 'Asia/Kolkata',
          'australia': 'Australia/Sydney',
          'sydney': 'Australia/Sydney',
          'argentina': 'America/Argentina/Buenos_Aires',
          'buenosaires': 'America/Argentina/Buenos_Aires'
        };

        if (!q) {
          const agora = new Date();
          const horaBrasil = agora.toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit', second: '2-digit' });
          const dataBrasil = agora.toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo', weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
          
          return reply(`🕐 *Horário Atual*\n\n🇧🇷 *Brasil (Brasília):*\n⏰ ${horaBrasil}\n📅 ${dataBrasil}\n\n💡 *Ver outro fuso:*\n${prefix}hora <local>\n\n📍 *Locais disponíveis:*\nbrasil, eua, japao, china, coreia, londres, paris, portugal, dubai, australia, argentina...`);
        }

        const local = normalizar(q.toLowerCase().replace(/\s+/g, ''));
        const timezone = fusos[local];

        if (!timezone) {
          return reply(`❌ Fuso horário "${q}" não encontrado!\n\n📍 *Locais disponíveis:*\nbrasil, eua, newyork, losangeles, japao, china, coreia, londres, paris, alemanha, portugal, russia, dubai, india, australia, argentina`);
        }

        try {
          const agora = new Date();
          const hora = agora.toLocaleString('pt-BR', { timeZone: timezone, hour: '2-digit', minute: '2-digit', second: '2-digit' });
          const data = agora.toLocaleDateString('pt-BR', { timeZone: timezone, weekday: 'long', day: '2-digit', month: 'long', year: 'numeric' });
          
          // Calcular diferença com Brasil
          const brTime = new Date(agora.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
          const localTime = new Date(agora.toLocaleString('en-US', { timeZone: timezone }));
          const diffHours = Math.round((localTime - brTime) / (1000 * 60 * 60));
          const diffStr = diffHours >= 0 ? `+${diffHours}h` : `${diffHours}h`;

          await reply(`🕐 *Horário em ${q}*\n\n⏰ *Hora:* ${hora}\n📅 *Data:* ${data}\n\n🇧🇷 *Diferença do Brasil:* ${diffStr}`);
        } catch (e) {
          console.error('Erro ao converter fuso:', e);
          await reply('❌ Erro ao obter o horário. Tente novamente!');
        }
        break;
      }
````

### Funções vinculadas

- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`agora.toLocaleString`, `agora.toLocaleDateString`, `q.toLowerCase().replace`, `q.toLowerCase`, `Math.round`, `console.error`


# C0204 — !aniversario

---
**Comando(s):** `!aniversario` / `!niver` / `!birthday`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:16870 — `reply`:

````javascript
reply('⚠️ Este comando só funciona em grupos!')
````

Envio em index.js:16890 — `reply`:

````javascript
reply(`🎂 *Definir Aniversário*\n\n💡 Use: ${prefix}aniversario definir DD/MM\n\n📌 Exemplo: ${prefix}aniversario definir 25/12`)
````

Envio em index.js:16895 — `reply`:

````javascript
reply('❌ Data inválida! Use o formato DD/MM')
````

Envio em index.js:16901 — `reply`:

````javascript
reply(`🎂 Aniversário definido!\n\n📅 *Data:* ${dia.toString().padStart(2, '0')}/${mes.toString().padStart(2, '0')}\n👤 *Nome:* ${pushname}`)
````

Envio em index.js:16912 — `reply`:

````javascript
reply('📅 Nenhum aniversariante registrado para este mês!')
````

Envio em index.js:16920 — `reply`:

````javascript
reply(lista)
````

Envio em index.js:16943 — `reply`:

````javascript
reply(`🎂 *Sistema de Aniversários*\n\nNenhum aniversário registrado!\n\n💡 *Comandos:*\n• ${prefix}aniversario definir DD/MM\n• ${prefix}aniversario mes\n• ${prefix}aniversario proximos`)
````

Envio em index.js:16955 — `reply`:

````javascript
reply(lista)
````

Envio em index.js:16958 — `reply`:

````javascript
reply(`🎂 *Sistema de Aniversários*\n\n💡 *Comandos:*\n• ${prefix}aniversario - Ver próximos\n• ${prefix}aniversario definir DD/MM\n• ${prefix}aniversario mes\n• ${prefix}aniversario proximos`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 16888:
````javascript
data = args[1]
````

Linha 16906:
````javascript
mesAtual = new Date().getMonth() + 1
````

Linha 16915:
````javascript
lista = `🎂 *Aniversariantes de ${new Date().toLocaleDateString('pt-BR', { month: 'long' })}*\n\n`
````

Linha 16917:
````javascript
lista += `• ${data.dia.toString().padStart(2, '0')}/${data.mes.toString().padStart(2, '0')} - ${data.nome}\n`
````

Linha 16925:
````javascript
hoje = new Date()
````

Linha 16926:
````javascript
diaAtual = hoje.getDate()
````

Linha 16927:
````javascript
mesAtual = hoje.getMonth() + 1
````

Linha 16931:
````javascript
diasAte = 0
````

Linha 16933:
````javascript
diasAte = (data.mes - mesAtual) * 30 + (data.dia - diaAtual)
````

Linha 16935:
````javascript
diasAte = (12 - mesAtual + data.mes) * 30 + (data.dia - diaAtual)
````

Linha 16946:
````javascript
lista = '🎂 *Próximos Aniversários*\n\n'
````

Linha 16948:
````javascript
emoji = data.diasAte === 0 ? '🎉' : data.diasAte <= 7 ? '🔔' : '📅'
````

Linha 16949:
````javascript
status = data.diasAte === 0 ? '(HOJE!)' : `(em ${data.diasAte} dias)`
````

Linha 16950:
````javascript
lista += `${emoji} ${data.dia.toString().padStart(2, '0')}/${data.mes.toString().padStart(2, '0')} - ${data.nome} ${status}\n`
````

Linha 16953:
````javascript
lista += `\n💡 *Comandos:*\n• ${prefix}aniversario definir DD/MM\n• ${prefix}aniversario mes`
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(aniversariosPath, 'utf-8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
16869: se (!isGroup)
16877: se (fs.existsSync(aniversariosPath))
16887: se (subCmd === 'definir' || subCmd === 'set')
16889: se (!data || !/^\d{1,2}\/\d{1,2}$/.test(data))
16894: se (dia < 1 || dia > 31 || mes < 1 || mes > 12)
16905: se (subCmd === 'mes' || subCmd === 'month')
16911: se (aniversariantes.length === 0)
16924: se (subCmd === 'proximos' || subCmd === 'next' || !subCmd)
16932: se (data.mes > mesAtual || (data.mes === mesAtual && data.dia >= diaAtual))
16942: se (aniversariantes.length === 0)
````
Barreiras locais de papel/contexto:

index.js:16869
````javascript
if (!isGroup) {
          return reply('⚠️ Este comando só funciona em grupos!');
        }
````

**Local:** [index.js:16866](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:16866>) até linha 16959.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'aniversario':
      case 'niver':
      case 'birthday': {
        if (!isGroup) {
          return reply('⚠️ Este comando só funciona em grupos!');
        }

        // Carregar dados de aniversários do grupo
        const aniversariosPath = pathz.join(GRUPOS_DIR, `${from}_aniversarios.json`);
        let aniversarios = {};
        try {
          if (fs.existsSync(aniversariosPath)) {
            aniversarios = JSON.parse(fs.readFileSync(aniversariosPath, 'utf-8'));
          }
        } catch (e) {
          aniversarios = {};
        }

        const subCmd = args[0]?.toLowerCase();

        // Definir aniversário
        if (subCmd === 'definir' || subCmd === 'set') {
          const data = args[1];
          if (!data || !/^\d{1,2}\/\d{1,2}$/.test(data)) {
            return reply(`🎂 *Definir Aniversário*\n\n💡 Use: ${prefix}aniversario definir DD/MM\n\n📌 Exemplo: ${prefix}aniversario definir 25/12`);
          }
          
          const [dia, mes] = data.split('/').map(Number);
          if (dia < 1 || dia > 31 || mes < 1 || mes > 12) {
            return reply('❌ Data inválida! Use o formato DD/MM');
          }

          aniversarios[sender] = { dia, mes, nome: pushname };
          fs.writeFileSync(aniversariosPath, JSON.stringify(aniversarios, null, 2));
          
          return reply(`🎂 Aniversário definido!\n\n📅 *Data:* ${dia.toString().padStart(2, '0')}/${mes.toString().padStart(2, '0')}\n👤 *Nome:* ${pushname}`);
        }

        // Listar aniversariantes do mês
        if (subCmd === 'mes' || subCmd === 'month') {
          const mesAtual = new Date().getMonth() + 1;
          const aniversariantes = Object.entries(aniversarios)
            .filter(([_, data]) => data.mes === mesAtual)
            .sort((a, b) => a[1].dia - b[1].dia);
          
          if (aniversariantes.length === 0) {
            return reply('📅 Nenhum aniversariante registrado para este mês!');
          }

          let lista = `🎂 *Aniversariantes de ${new Date().toLocaleDateString('pt-BR', { month: 'long' })}*\n\n`;
          aniversariantes.forEach(([id, data]) => {
            lista += `• ${data.dia.toString().padStart(2, '0')}/${data.mes.toString().padStart(2, '0')} - ${data.nome}\n`;
          });

          return reply(lista);
        }

        // Listar próximos aniversários
        if (subCmd === 'proximos' || subCmd === 'next' || !subCmd) {
          const hoje = new Date();
          const diaAtual = hoje.getDate();
          const mesAtual = hoje.getMonth() + 1;

          const aniversariantes = Object.entries(aniversarios)
            .map(([id, data]) => {
              let diasAte = 0;
              if (data.mes > mesAtual || (data.mes === mesAtual && data.dia >= diaAtual)) {
                diasAte = (data.mes - mesAtual) * 30 + (data.dia - diaAtual);
              } else {
                diasAte = (12 - mesAtual + data.mes) * 30 + (data.dia - diaAtual);
              }
              return { ...data, id, diasAte };
            })
            .sort((a, b) => a.diasAte - b.diasAte)
            .slice(0, 10);

          if (aniversariantes.length === 0) {
            return reply(`🎂 *Sistema de Aniversários*\n\nNenhum aniversário registrado!\n\n💡 *Comandos:*\n• ${prefix}aniversario definir DD/MM\n• ${prefix}aniversario mes\n• ${prefix}aniversario proximos`);
          }

          let lista = '🎂 *Próximos Aniversários*\n\n';
          aniversariantes.forEach((data, i) => {
            const emoji = data.diasAte === 0 ? '🎉' : data.diasAte <= 7 ? '🔔' : '📅';
            const status = data.diasAte === 0 ? '(HOJE!)' : `(em ${data.diasAte} dias)`;
            lista += `${emoji} ${data.dia.toString().padStart(2, '0')}/${data.mes.toString().padStart(2, '0')} - ${data.nome} ${status}\n`;
          });

          lista += `\n💡 *Comandos:*\n• ${prefix}aniversario definir DD/MM\n• ${prefix}aniversario mes`;

          return reply(lista);
        }

        return reply(`🎂 *Sistema de Aniversários*\n\n💡 *Comandos:*\n• ${prefix}aniversario - Ver próximos\n• ${prefix}aniversario definir DD/MM\n• ${prefix}aniversario mes\n• ${prefix}aniversario proximos`);
      }
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `fs.existsSync`, `JSON.parse`, `fs.readFileSync`, `args[0]?.toLowerCase`, `/^\d{1,2}\/\d{1,2}$/.test`, `data.split('/').map`, `data.split`, `fs.writeFileSync`, `JSON.stringify`, `dia.toString().padStart`, `dia.toString`, `mes.toString().padStart`, `mes.toString`, `new Date().getMonth`, `Object.entries(aniversarios)
            .filter(([_, data]) => data.mes === mesAtual)
            .sort`, `Object.entries(aniversarios)
            .filter`, `Object.entries`, `new Date().toLocaleDateString`, `aniversariantes.forEach`, `data.dia.toString().padStart`, `data.dia.toString`, `data.mes.toString().padStart`, `data.mes.toString`, `hoje.getDate`, `hoje.getMonth`, `Object.entries(aniversarios)
            .map(([id, data]) => {
              let diasAte = 0;
              if (data.mes > mesAtual || (data.mes === mesAtual && data.dia >= diaAtual)) {
                diasAte = (data.mes - mesAtual) * 30 + (data.dia - diaAtual);
              } else {
                diasAte = (12 - mesAtual + data.mes) * 30 + (data.dia - diaAtual);
              }
              return { ...data, id, diasAte };
            })
            .sort((a, b) => a.diasAte - b.diasAte)
            .slice`, `Object.entries(aniversarios)
            .map(([id, data]) => {
              let diasAte = 0;
              if (data.mes > mesAtual || (data.mes === mesAtual && data.dia >= diaAtual)) {
                diasAte = (data.mes - mesAtual) * 30 + (data.dia - diaAtual);
              } else {
                diasAte = (12 - mesAtual + data.mes) * 30 + (data.dia - diaAtual);
              }
              return { ...data, id, diasAte };
            })
            .sort`, `Object.entries(aniversarios)
            .map`


# C0205 — !groupstats

---
**Comando(s):** `!groupstats` / `!estatisticas` / `!statsgrupo`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:16968 — `reply`:

````javascript
reply('⚠️ Este comando só funciona em grupos!')
````

Envio em index.js:16971 — `reply`:

````javascript
reply('📊 Calculando estatísticas do grupo... ⏳')
````

Envio em index.js:17004 — `reply`:

````javascript
reply(`📊 *Estatísticas do Grupo*\n\n📛 *Nome:* ${groupName}\n📅 *Criado em:* ${groupCreation}\n\n👥 *Membros:* ${members}\n👑 *Admins:* ${admins}\n👤 *Membros comuns:* ${members - admins}${activityStats}${recursosStr}\n\n📝 *Descrição:*\n${groupDesc.substring(0, 200)}${groupDesc.length > 200 ? '...' : ''}`)
````

Envio em index.js:17007 — `reply`:

````javascript
reply('❌ Erro ao obter estatísticas do grupo.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 16974:
````javascript
groupMeta = await getCachedGroupMetadata(from)
````

Linha 16975:
````javascript
participants = groupMeta.participants || []
````

Linha 16976:
````javascript
admins = participants.filter(p => p.admin).length
````

Linha 16977:
````javascript
members = participants.length
````

Linha 16980:
````javascript
groupCreation = groupMeta.creation ? new Date(groupMeta.creation * 1000).toLocaleDateString('pt-BR') : 'Desconhecido'
````

Linha 16981:
````javascript
groupName = groupMeta.subject || 'Grupo'
````

Linha 16982:
````javascript
groupDesc = groupMeta.desc || 'Sem descrição'
````

Linha 16985:
````javascript
activityStats = ''
````

Linha 16987:
````javascript
totalMsgs = groupData.activity.totalMessages || 0
````

Linha 16988:
````javascript
today = new Date().toISOString().split('T')[0]
````

Linha 16989:
````javascript
todayMsgs = groupData.activity.daily?.[today] || 0
````

Linha 16990:
````javascript
activityStats = `\n\n📈 *Atividade:*\n• Total de mensagens: ${totalMsgs.toLocaleString()}\n• Mensagens hoje: ${todayMsgs}`
````

Linha 16994:
````javascript
recursos = []
````

Linha 17002:
````javascript
recursosStr = recursos.length > 0 ? `\n\n✨ *Recursos ativos:*\n${recursos.join('\n')}` : ''
````



### Retorno de getCachedGroupMetadata — [index.js:1088](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1088>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1094:
````javascript
return cached;
````

Linha 1099:
````javascript
return freshData;
````

Montagem dos retornos:

Linha 1090:
````javascript
optimizer = await initializePerformanceOptimizer()
````

Linha 1092:
````javascript
cached = await optimizer.modules.cacheManager.getIndexGroupMeta(groupId)
````

Linha 1097:
````javascript
freshData = await nazu.groupMetadata(groupId).catch(() => ({}))
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
16967: se (!isGroup)
16986: se (groupData.activity)
16995: se (groupData.modorpg)
16996: se (groupData.welcome)
16997: se (groupData.antifake)
16998: se (groupData.antilink)
16999: se (groupData.antilinksoft)
17000: se (groupData.antiflood)
````
Barreiras locais de papel/contexto:

index.js:16967
````javascript
if (!isGroup) {
          return reply('⚠️ Este comando só funciona em grupos!');
        }
````

**Local:** [index.js:16964](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:16964>) até linha 17010.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'groupstats':
      case 'estatisticas':
      case 'statsgrupo': {
        if (!isGroup) {
          return reply('⚠️ Este comando só funciona em grupos!');
        }

        await reply('📊 Calculando estatísticas do grupo... ⏳');

        try {
          const groupMeta = await getCachedGroupMetadata(from);
          const participants = groupMeta.participants || [];
          const admins = participants.filter(p => p.admin).length;
          const members = participants.length;

          // Buscar dados do grupo
          const groupCreation = groupMeta.creation ? new Date(groupMeta.creation * 1000).toLocaleDateString('pt-BR') : 'Desconhecido';
          const groupName = groupMeta.subject || 'Grupo';
          const groupDesc = groupMeta.desc || 'Sem descrição';

          // Estatísticas de atividade do grupo (se disponível)
          let activityStats = '';
          if (groupData.activity) {
            const totalMsgs = groupData.activity.totalMessages || 0;
            const today = new Date().toISOString().split('T')[0];
            const todayMsgs = groupData.activity.daily?.[today] || 0;
            activityStats = `\n\n📈 *Atividade:*\n• Total de mensagens: ${totalMsgs.toLocaleString()}\n• Mensagens hoje: ${todayMsgs}`;
          }

          // Recursos ativos
          let recursos = [];
          if (groupData.modorpg) recursos.push('⚔️ Modo RPG');
          if (groupData.welcome) recursos.push('👋 Boas-vindas');
          if (groupData.antifake) recursos.push('🛡️ Anti-fake');
          if (groupData.antilink) recursos.push('🔗 Anti-link');
          if (groupData.antilinksoft) recursos.push('🔗 Anti-link Soft');
          if (groupData.antiflood) recursos.push('🌊 Anti-flood');
          
          const recursosStr = recursos.length > 0 ? `\n\n✨ *Recursos ativos:*\n${recursos.join('\n')}` : '';

          await reply(`📊 *Estatísticas do Grupo*\n\n📛 *Nome:* ${groupName}\n📅 *Criado em:* ${groupCreation}\n\n👥 *Membros:* ${members}\n👑 *Admins:* ${admins}\n👤 *Membros comuns:* ${members - admins}${activityStats}${recursosStr}\n\n📝 *Descrição:*\n${groupDesc.substring(0, 200)}${groupDesc.length > 200 ? '...' : ''}`);
        } catch (e) {
          console.error('Erro ao buscar estatísticas:', e);
          await reply('❌ Erro ao obter estatísticas do grupo.');
        }
        break;
      }
````

### Funções vinculadas

- [getCachedGroupMetadata — index.js:1088](../funcoes/F00031.md)
- [initializePerformanceOptimizer — index.js:851](../funcoes/F00021.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`participants.filter`, `new Date(groupMeta.creation * 1000).toLocaleDateString`, `new Date().toISOString().split`, `new Date().toISOString`, `totalMsgs.toLocaleString`, `recursos.push`, `recursos.join`, `groupDesc.substring`, `console.error`


# C0206 — !cog

---
**Comando(s):** `!cog`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:17013 — `reply`:

````javascript
reply(`📢 Ei, falta a pergunta! Me diga o que quer saber após o comando ${prefix}cog! 😴`)
````

Envio em index.js:17015 — `reply`:

````javascript
reply('⏳ Um momentinho, estou pensando na melhor resposta... 🌟')
````

Envio em index.js:17017 — `reply`:

````javascript
reply(formatAIResponse(response.data.choices[0].message.content))
````

Envio em index.js:17020 — `reply`:

````javascript
reply('😓 Vixe, algo deu errado por aqui! Tente novamente em breve, combinado? 🌈')
````



### Retorno de makeCognimaRequest — [start/dados/src/funcs/private/ia.js:186](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/ia.js:186>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 218:
````javascript
return textReply;
````

Montagem dos retornos:

Linha 187:
````javascript
messages = buildCleanMessages(systemPrompt, historicoMsg, texto)
````

Linha 188:
````javascript
formattedPrompt = formatMessagesToInputPrompt(messages)
````

Linha 193:
````javascript
response = await axios.post(
      OPENCODE_API_URL,
      {
        model: OPENCODE_MODEL,
        stream: false,
        reasoning: {
          effort: 'medium'
        },
        input: formattedPrompt
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENCODE_API_KEY}`,
          'Content-Type': 'application/json',
          'User-Agent': 'GameverseBot/1.0'
        },
        timeout: API_TIMEOUT
      }
    )
````

Linha 213:
````javascript
msgObj = response.data?.output?.find(o => o.type === 'message')
````

Linha 214:
````javascript
textReply = msgObj?.content?.[0]?.text
````

Linha 230:
````javascript
key = getNextGroqKey()
````

Linha 233:
````javascript
response = await axios.post(
        GROQ_API_URL,
        {
          messages: messages,
          model: GROQ_MODEL,
          temperature: 0.7,
          max_tokens: 1024
        },
        {
          headers: {
            'Authorization': `Bearer ${key}`,
            'Content-Type': 'application/json'
          },
          timeout: API_TIMEOUT
        }
      )
````

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17013: se (!q)
````

**Local:** [index.js:17012](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17012>) até linha 17023.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'cog':
        if (!q) return reply(`📢 Ei, falta a pergunta! Me diga o que quer saber após o comando ${prefix}cog! 😴`);
        
        reply('⏳ Um momentinho, estou pensando na melhor resposta... 🌟').then(() => {
          ia.makeCognimaRequest('cognima/CognimAI', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch((e) => {
            console.error('Erro na API CognimAI:', e);
            reply('😓 Vixe, algo deu errado por aqui! Tente novamente em breve, combinado? 🌈');
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply('⏳ Um momentinho, estou pensando na melhor resposta... 🌟').then`, `ia.makeCognimaRequest('cognima/CognimAI', q, null).then((response) => {
            reply(formatAIResponse(response.data.choices[0].message.content));
          }).catch`, `ia.makeCognimaRequest('cognima/CognimAI', q, null).then`, `console.error`


# C0207 — !tradutor

---
**Comando(s):** `!tradutor` / `!translator`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:17026 — `reply`:

````javascript
reply(`🌍 Quer traduzir algo? Me diga o idioma e o texto assim: ${prefix}${command} idioma | texto
Exemplo: ${prefix}tradutor inglês | Bom dia! 😊`)
````

Envio em index.js:17032 — `reply`:

````javascript
reply(`Formato incorreto! 😅 Use: ${prefix}tradutor idioma | texto
Exemplo: ${prefix}tradutor espanhol | Olá mundo! ✨`)
````

Envio em index.js:17037 — `reply`:

````javascript
reply('Aguarde um momentinho... ☀️')
````

Envio em index.js:17040 — `reply`:

````javascript
reply(`🌐✨ *Prontinho! Sua tradução para ${idioma.toUpperCase()} está aqui:*\n\n${formatAIResponse(bahz.data.choices[0].message.content)}`)
````

Envio em index.js:17043 — `reply`:

````javascript
reply("❌ Não foi possível realizar a tradução no momento. Tente novamente mais tarde.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17030:
````javascript
partes = q.split('|')
````

Linha 17035:
````javascript
idioma = partes[0].trim()
````



### Retorno de makeCognimaRequest — [start/dados/src/funcs/private/ia.js:186](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/ia.js:186>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 218:
````javascript
return textReply;
````

Montagem dos retornos:

Linha 187:
````javascript
messages = buildCleanMessages(systemPrompt, historicoMsg, texto)
````

Linha 188:
````javascript
formattedPrompt = formatMessagesToInputPrompt(messages)
````

Linha 193:
````javascript
response = await axios.post(
      OPENCODE_API_URL,
      {
        model: OPENCODE_MODEL,
        stream: false,
        reasoning: {
          effort: 'medium'
        },
        input: formattedPrompt
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENCODE_API_KEY}`,
          'Content-Type': 'application/json',
          'User-Agent': 'GameverseBot/1.0'
        },
        timeout: API_TIMEOUT
      }
    )
````

Linha 213:
````javascript
msgObj = response.data?.output?.find(o => o.type === 'message')
````

Linha 214:
````javascript
textReply = msgObj?.content?.[0]?.text
````

Linha 230:
````javascript
key = getNextGroqKey()
````

Linha 233:
````javascript
response = await axios.post(
        GROQ_API_URL,
        {
          messages: messages,
          model: GROQ_MODEL,
          temperature: 0.7,
          max_tokens: 1024
        },
        {
          headers: {
            'Authorization': `Bearer ${key}`,
            'Content-Type': 'application/json'
          },
          timeout: API_TIMEOUT
        }
      )
````

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17026: se (!q)
17031: se (partes.length < 2)
````

**Local:** [index.js:17024](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17024>) até linha 17047.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'tradutor':
      case 'translator':
        if (!q) return reply(`🌍 Quer traduzir algo? Me diga o idioma e o texto assim: ${prefix}${command} idioma | texto
Exemplo: ${prefix}tradutor inglês | Bom dia! 😊`);
        
        {
          const partes = q.split('|');
          if (partes.length < 2) {
            return reply(`Formato incorreto! 😅 Use: ${prefix}tradutor idioma | texto
Exemplo: ${prefix}tradutor espanhol | Olá mundo! ✨`);
          }
          const idioma = partes[0].trim();
          const texto = partes.slice(1).join('|').trim();
          reply('Aguarde um momentinho... ☀️').then(() => {
            const prompt = `Traduza o seguinte texto para ${idioma}:\n\n${texto}\n\nForneça apenas a tradução, sem explicações adicionais.`;
            ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then((bahz) => {
              reply(`🌐✨ *Prontinho! Sua tradução para ${idioma.toUpperCase()} está aqui:*\n\n${formatAIResponse(bahz.data.choices[0].message.content)}`);
            }).catch((e) => {
              console.error("Erro ao traduzir texto:", e);
              reply("❌ Não foi possível realizar a tradução no momento. Tente novamente mais tarde.");
            });
          });
        }
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.split`, `partes[0].trim`, `partes.slice(1).join('|').trim`, `partes.slice(1).join`, `partes.slice`, `reply('Aguarde um momentinho... ☀️').then`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then((bahz) => {
              reply(`🌐✨ *Prontinho! Sua tradução para ${idioma.toUpperCase()} está aqui:*\n\n${formatAIResponse(bahz.data.choices[0].message.content)}`);
            }).catch`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then`, `idioma.toUpperCase`, `console.error`


# C0208 — !qrcode

---
**Comando(s):** `!qrcode`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:17049 — `reply`:

````javascript
reply(`📲 *Gerador de QR Code*\n\n💡 *Como usar:*\n• Envie o texto ou link após o comando\n• Ex: ${prefix}qrcode https://exemplo.com\n• Ex: ${prefix}qrcode Seu texto aqui\n\n✨ O QR Code será gerado instantaneamente!`)
````

Envio em index.js:17050 — `reply`:

````javascript
reply('Aguarde um momentinho... ☀️')
````

Envio em index.js:17052 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
            image: { url: qrUrl },
            caption: `📱✨ *Seu QR Code super fofo está pronto!*\n\nConteúdo: ${q.substring(0, 100)}${q.length > 100 ? '...' : ''}`
          }, { quoted: info })
````

Envio em index.js:17058 — `reply`:

````javascript
reply("❌ Erro ao gerar QR Code. Tente novamente mais tarde.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17051:
````javascript
qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(q)}`
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: { url: qrUrl } (linha 17053)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17049: se (!q)
````

**Local:** [index.js:17048](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17048>) até linha 17060.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'qrcode':
        if (!q) return reply(`📲 *Gerador de QR Code*\n\n💡 *Como usar:*\n• Envie o texto ou link após o comando\n• Ex: ${prefix}qrcode https://exemplo.com\n• Ex: ${prefix}qrcode Seu texto aqui\n\n✨ O QR Code será gerado instantaneamente!`);
        reply('Aguarde um momentinho... ☀️').then(() => {
          const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(q)}`;
          return nazu.sendMessage(from, {
            image: { url: qrUrl },
            caption: `📱✨ *Seu QR Code super fofo está pronto!*\n\nConteúdo: ${q.substring(0, 100)}${q.length > 100 ? '...' : ''}`
          }, { quoted: info });
        }).catch((e) => {
          console.error("Erro ao gerar QR Code:", e);
          reply("❌ Erro ao gerar QR Code. Tente novamente mais tarde.");
        });
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply('Aguarde um momentinho... ☀️').then(() => {
          const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${encodeURIComponent(q)}`;
          return nazu.sendMessage(from, {
            image: { url: qrUrl },
            caption: `📱✨ *Seu QR Code super fofo está pronto!*\n\nConteúdo: ${q.substring(0, 100)}${q.length > 100 ? '...' : ''}`
          }, { quoted: info });
        }).catch`, `reply('Aguarde um momentinho... ☀️').then`, `encodeURIComponent`, `q.substring`, `console.error`


# C0209 — !wikipedia

---
**Comando(s):** `!wikipedia`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:17062 — `reply`:

````javascript
reply(`📚 O que você quer pesquisar na Wikipédia? Me diga o termo após o comando ${prefix}wikipedia! 😊`)
````

Envio em index.js:17063 — `reply`:

````javascript
reply("📚 Consultando a Wikipédia... Só um instante! ⏳")
````

Envio em index.js:17083 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                  image: {
                    url: thumbUrl
                  },
                  caption: mensagem
                }, {
                  quoted: info
                })
````

Envio em index.js:17092 — `reply`:

````javascript
reply(mensagem)
````

Envio em index.js:17118 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
                    image: {
                      url: thumbUrl
                    },
                    caption: mensagem
                  }, {
                    quoted: info
                  })
````

Envio em index.js:17127 — `reply`:

````javascript
reply(mensagem)
````

Envio em index.js:17137 — `reply`:

````javascript
reply("Awnn... 🥺 Não consegui encontrar nada sobre isso na Wikipédia... Tente uma palavra diferente, talvez? 💔")
````

Envio em index.js:17141 — `reply`:

````javascript
reply("📚 Erro ao acessar a Wikipédia no momento. Tente novamente mais tarde.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17075:
````javascript
link = content_urls?.desktop?.page || ''
````

Linha 17076:
````javascript
thumbUrl = thumbnail?.source || ''
````

Linha 17077:
````javascript
mensagem = `📖✨ *Encontrei isso na Wikipédia (PT):*\n\n*${title || q}*\n\n${extract}\n\n`
````

Linha 17080:
````javascript
mensagem += `🔗 *Saiba mais:* ${link}\n`
````

Linha 17110:
````javascript
link = content_urls?.desktop?.page || ''
````

Linha 17111:
````javascript
thumbUrl = thumbnail?.source || ''
````

Linha 17112:
````javascript
mensagem = `📖✨ *Encontrei isso na Wikipédia (EN):*\n\n*${title || q}*\n\n${extract}\n\n`
````

Linha 17115:
````javascript
mensagem += `🔗 *Saiba mais:* ${link}\n`
````



**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: {
                    url: thumbUrl
                  } (linha 17084)

image: {
                      url: thumbUrl
                    } (linha 17119)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17062: se (!q)
17068: se (respPT.data && respPT.data.extract)
17078: se (link)
17082: se (thumbUrl)
17100: se (!found)
17103: se (respEN.data && respEN.data.extract)
17113: se (link)
17117: se (thumbUrl)
17136: se (!found)
````

**Local:** [index.js:17061](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17061>) até linha 17143.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'wikipedia':
        if (!q) return reply(`📚 O que você quer pesquisar na Wikipédia? Me diga o termo após o comando ${prefix}wikipedia! 😊`);
        reply("📚 Consultando a Wikipédia... Só um instante! ⏳");
        try {
          let found = false;
          try {
            const respPT = await axios.get(`https://pt.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(q)}`);
            if (respPT.data && respPT.data.extract) {
              const {
                title,
                extract,
                content_urls,
                thumbnail
              } = respPT.data;
              const link = content_urls?.desktop?.page || '';
              const thumbUrl = thumbnail?.source || '';
              let mensagem = `📖✨ *Encontrei isso na Wikipédia (PT):*\n\n*${title || q}*\n\n${extract}\n\n`;
              if (link) {
                
                mensagem += `🔗 *Saiba mais:* ${link}\n`;
              }
              if (thumbUrl) {
                await nazu.sendMessage(from, {
                  image: {
                    url: thumbUrl
                  },
                  caption: mensagem
                }, {
                  quoted: info
                });
              } else {
                await reply(mensagem);
              }
              
              found = true;
            }
          } catch (err) {
            console.log("Busca PT falhou, tentando EN...");
          }
          if (!found) {
            try {
              const respEN = await axios.get(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(q)}`);
              if (respEN.data && respEN.data.extract) {
                const {
                  title,
                  extract,
                  content_urls,
                  thumbnail
                } = respEN.data;
                const link = content_urls?.desktop?.page || '';
                const thumbUrl = thumbnail?.source || '';
                let mensagem = `📖✨ *Encontrei isso na Wikipédia (EN):*\n\n*${title || q}*\n\n${extract}\n\n`;
                if (link) {
                  
                  mensagem += `🔗 *Saiba mais:* ${link}\n`;
                }
                if (thumbUrl) {
                  await nazu.sendMessage(from, {
                    image: {
                      url: thumbUrl
                    },
                    caption: mensagem
                  }, {
                    quoted: info
                  });
                } else {
                  await reply(mensagem);
                }
                
                found = true;
              }
            } catch (err) {
              console.log("Busca EN também falhou.");
            }
          }
          if (!found) {
            await reply("Awnn... 🥺 Não consegui encontrar nada sobre isso na Wikipédia... Tente uma palavra diferente, talvez? 💔");
          }
        } catch (e) {
          console.error("Erro ao buscar na Wikipédia:", e);
          await reply("📚 Erro ao acessar a Wikipédia no momento. Tente novamente mais tarde.");
        }
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`axios.get`, `encodeURIComponent`, `console.log`, `console.error`


# C0210 — !dicionario

---
**Comando(s):** `!dicionario` / `!dictionary`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:17146 — `reply`:

````javascript
reply(`📔 Qual palavra você quer procurar no dicionário? Me diga após o comando ${prefix}${command}! 😊`)
````

Envio em index.js:17148 — `reply`:

````javascript
reply("📔 Procurando no dicionário... Aguarde um pouquinho! ⏳")
````

Envio em index.js:17167 — `reply`:

````javascript
reply(mensagem)
````

Envio em index.js:17175 — `reply`:

````javascript
reply(formatAIResponse(bahz.data.choices[0].message.content))
````

Envio em index.js:17178 — `reply`:

````javascript
reply("❌ Palavra não encontrada. Verifique a ortografia e tente novamente.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17149:
````javascript
palavra = q.trim().toLowerCase()
````

Linha 17152:
````javascript
significados = resp.data[0]
````

Linha 17153:
````javascript
mensagem = `📘✨ *Significado de "${palavra.toUpperCase()}":*\n\n`
````

Linha 17155:
````javascript
mensagem += `*Classe:* ${significados.class}\n\n`
````

Linha 17158:
````javascript
mensagem += `*Significados:*\n`
````

Linha 17160:
````javascript
mensagem += `${index + 1}. ${significado}\n`
````

Linha 17162:
````javascript
mensagem += '\n'
````

Linha 17165:
````javascript
mensagem += `*Etimologia:* ${significados.etymology}\n\n`
````



### Retorno de makeCognimaRequest — [start/dados/src/funcs/private/ia.js:186](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/private/ia.js:186>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 218:
````javascript
return textReply;
````

Montagem dos retornos:

Linha 187:
````javascript
messages = buildCleanMessages(systemPrompt, historicoMsg, texto)
````

Linha 188:
````javascript
formattedPrompt = formatMessagesToInputPrompt(messages)
````

Linha 193:
````javascript
response = await axios.post(
      OPENCODE_API_URL,
      {
        model: OPENCODE_MODEL,
        stream: false,
        reasoning: {
          effort: 'medium'
        },
        input: formattedPrompt
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENCODE_API_KEY}`,
          'Content-Type': 'application/json',
          'User-Agent': 'GameverseBot/1.0'
        },
        timeout: API_TIMEOUT
      }
    )
````

Linha 213:
````javascript
msgObj = response.data?.output?.find(o => o.type === 'message')
````

Linha 214:
````javascript
textReply = msgObj?.content?.[0]?.text
````

Linha 230:
````javascript
key = getNextGroqKey()
````

Linha 233:
````javascript
response = await axios.post(
        GROQ_API_URL,
        {
          messages: messages,
          model: GROQ_MODEL,
          temperature: 0.7,
          max_tokens: 1024
        },
        {
          headers: {
            'Authorization': `Bearer ${key}`,
            'Content-Type': 'application/json'
          },
          timeout: API_TIMEOUT
        }
      )
````

### Retorno de formatAIResponse — [index.js:497](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:497>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 498:
````javascript
return text;
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17146: se (!q)
17151: se (resp.data && resp.data.length > 0 && resp.data[0].meanings)
17154: se (significados.class)
17157: se (significados.meanings && significados.meanings.length > 0)
17164: se (significados.etymology)
````

**Local:** [index.js:17144](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17144>) até linha 17182.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'dicionario':
      case 'dictionary':
        if (!q) return reply(`📔 Qual palavra você quer procurar no dicionário? Me diga após o comando ${prefix}${command}! 😊`);
        
        reply("📔 Procurando no dicionário... Aguarde um pouquinho! ⏳").then(() => {
          const palavra = q.trim().toLowerCase();
          axios.get(`https://significado.herokuapp.com/${encodeURIComponent(palavra)}`).then((resp) => {
            if (resp.data && resp.data.length > 0 && resp.data[0].meanings) {
              const significados = resp.data[0];
              let mensagem = `📘✨ *Significado de "${palavra.toUpperCase()}":*\n\n`;
              if (significados.class) {
                mensagem += `*Classe:* ${significados.class}\n\n`;
              }
              if (significados.meanings && significados.meanings.length > 0) {
                mensagem += `*Significados:*\n`;
                significados.meanings.forEach((significado, index) => {
                  mensagem += `${index + 1}. ${significado}\n`;
                });
                mensagem += '\n';
              }
              if (significados.etymology) {
                mensagem += `*Etimologia:* ${significados.etymology}\n\n`;
              }
              reply(mensagem);
            } else {
              throw new Error('Sem resultados');
            }
          }).catch(() => {
            console.log("API primária do dicionário falhou, tentando IA...");
            const prompt = `Defina a palavra "${palavra}" em português de forma completa e fofa. Inclua a classe gramatical, os principais significados e um exemplo de uso em uma frase curta e bonitinha.`;
            ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then((bahz) => {
              reply(formatAIResponse(bahz.data.choices[0].message.content));
            }).catch((e) => {
              console.error("Erro geral ao buscar no dicionário:", e);
              reply("❌ Palavra não encontrada. Verifique a ortografia e tente novamente.");
            });
          });
        });
        break;
````

### Funções vinculadas

- [makeCognimaRequest — start/dados/src/funcs/private/ia.js:186](../funcoes/F00731.md)
- [formatAIResponse — index.js:497](../funcoes/F00008.md)
- [buildCleanMessages — start/dados/src/funcs/private/ia.js:131](../funcoes/F00729.md)
- [formatMessagesToInputPrompt — start/dados/src/funcs/private/ia.js:167](../funcoes/F00730.md)
- [getNextGroqKey — start/dados/src/funcs/private/ia.js:29](../funcoes/F00723.md)
- [sanitizeText — start/dados/src/funcs/private/ia.js:101](../funcoes/F00727.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply("📔 Procurando no dicionário... Aguarde um pouquinho! ⏳").then`, `q.trim().toLowerCase`, `q.trim`, `axios.get(`https://significado.herokuapp.com/${encodeURIComponent(palavra)}`).then((resp) => {
            if (resp.data && resp.data.length > 0 && resp.data[0].meanings) {
              const significados = resp.data[0];
              let mensagem = `📘✨ *Significado de "${palavra.toUpperCase()}":*\n\n`;
              if (significados.class) {
                mensagem += `*Classe:* ${significados.class}\n\n`;
              }
              if (significados.meanings && significados.meanings.length > 0) {
                mensagem += `*Significados:*\n`;
                significados.meanings.forEach((significado, index) => {
                  mensagem += `${index + 1}. ${significado}\n`;
                });
                mensagem += '\n';
              }
              if (significados.etymology) {
                mensagem += `*Etimologia:* ${significados.etymology}\n\n`;
              }
              reply(mensagem);
            } else {
              throw new Error('Sem resultados');
            }
          }).catch`, `axios.get(`https://significado.herokuapp.com/${encodeURIComponent(palavra)}`).then`, `axios.get`, `encodeURIComponent`, `palavra.toUpperCase`, `significados.meanings.forEach`, `console.log`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then((bahz) => {
              reply(formatAIResponse(bahz.data.choices[0].message.content));
            }).catch`, `ia.makeCognimaRequest('qwen/qwen3-235b-a22b', prompt, null).then`, `console.error`


# C0211 — !updates

---
**Comando(s):** `!updates`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:17185 — `reply`:

````javascript
reply("🚫 Apenas o Dono principal pode utilizar esse comando!")
````

Envio em index.js:17186 — `reply`:

````javascript
reply('❌ Sua versão não tem suporte a esse sistema ainda.')
````

Envio em index.js:17197 — `reply`:

````javascript
reply(TextZin)
````

Envio em index.js:17199 — `reply`:

````javascript
reply('Você ja esta utilizando a versão mais recente da bot.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17187:
````javascript
AtualCom = await axios.get('https://api.github.com/repos/Kimy/gameverse/commits?per_page=1', {
            headers: {
              Accept: 'application/vnd.github+json'
            }
          }).then(r => r.headers.link?.match(/page=(\d+)>;\s*rel="last"/)?.[1])
````

Linha 17196:
````javascript
TextZin = await VerifyUpdate('Kimy/gameverse', AtualCom - total)
````



### Retorno de RenderUpdates — [start/dados/src/funcs/utils/update-verify.js:16](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/update-verify.js:16>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 91:
````javascript
return resultado;
````

Linha 94:
````javascript
return `❌ Erro: Repositório ${repo} não encontrado.`;
````

Linha 96:
````javascript
return `❌ Erro ao buscar commits: ${error.message}`;
````

Montagem dos retornos:

Linha 18:
````javascript
response = await makeRequest(
      `https://api.github.com/repos/${repo}/commits`,
      { per_page: quantidade }
    )
````

Linha 23:
````javascript
commits = response.data
````

Linha 52:
````javascript
traduzirStatus = (statusSet) => {
      const statusMap = {
        added: 'Novo',
        removed: 'Excluído',
        modified: 'Modificado',
        renamed: 'Renomeado',
        changed: 'Alterado',
        copied: 'Copiado'
      };
      return Array.from(statusSet)
        .map(status => statusMap[status] || status)
        .join(', ');
    }
````

Linha 53:
````javascript
statusMap = {
        added: 'Novo',
        removed: 'Excluído',
        modified: 'Modificado',
        renamed: 'Renomeado',
        changed: 'Alterado',
        copied: 'Copiado'
      }
````

Linha 66:
````javascript
resultado = `═══════════════════════\n\n`
````

Linha 67:
````javascript
resultado += `📊 Total de Atualizações: ${commits.length}\n\n`
````

Linha 68:
````javascript
resultado += `═══════════════════════\n\n`
````

Linha 70:
````javascript
resultado += `📝 Descrições das Atualizações:\n`
````

Linha 73:
````javascript
resultado += `  ${index + 1}. ${desc}\n`
````

Linha 76:
````javascript
resultado += `  ℹ️ Nenhuma descrição disponível.\n`
````

Linha 78:
````javascript
resultado += `\n═══════════════════════\n`
````

Linha 79:
````javascript
resultado += `\n📂 Arquivos Editados:\n`
````

Linha 82:
````javascript
resultado += `  📄 ${arquivo} (${traduzirStatus(info.status)})\n`
````

Linha 83:
````javascript
resultado += `     ➕ Adicionadas: ${info.adicoes} linhas\n`
````

Linha 84:
````javascript
resultado += `     ➖ Removidas: ${info.remocoes} linhas\n`
````

Linha 87:
````javascript
resultado += `  ℹ️ Nenhum arquivo editado encontrado.\n`
````

Linha 89:
````javascript
resultado += `\n═══════════════════════\n`
````

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
fs.readFileSync(pathz.join(__dirname, '..', 'database', 'updateSave.json'), 'utf-8')
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17185: se (!isOwner || isOwner && isSubOwner)
17186: se (!fs.existsSync(pathz.join(__dirname, '..', 'database', 'updateSave.json')))
17195: se (AtualCom > total)
````
Barreiras locais de papel/contexto:

index.js:17185
````javascript
if (!isOwner || isOwner && isSubOwner) return reply("🚫 Apenas o Dono principal pode utilizar esse comando!");
````

**Local:** [index.js:17183](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17183>) até linha 17204.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'updates':
        try {
          if (!isOwner || isOwner && isSubOwner) return reply("🚫 Apenas o Dono principal pode utilizar esse comando!");
          if (!fs.existsSync(pathz.join(__dirname, '..', 'database', 'updateSave.json'))) return reply('❌ Sua versão não tem suporte a esse sistema ainda.');
          const AtualCom = await axios.get('https://api.github.com/repos/Kimy/gameverse/commits?per_page=1', {
            headers: {
              Accept: 'application/vnd.github+json'
            }
          }).then(r => r.headers.link?.match(/page=(\d+)>;\s*rel="last"/)?.[1]);
          const {
            total
          } = JSON.parse(fs.readFileSync(pathz.join(__dirname, '..', 'database', 'updateSave.json'), 'utf-8'));
          if (AtualCom > total) {
            const TextZin = await VerifyUpdate('Kimy/gameverse', AtualCom - total);
            await reply(TextZin);
          } else {
            await reply('Você ja esta utilizando a versão mais recente da bot.');
          }
        } catch (e) {
          console.error(e);
        }
        break;
````

### Funções vinculadas

- [RenderUpdates — start/dados/src/funcs/utils/update-verify.js:16](../funcoes/F01161.md)
- [makeRequest — start/dados/src/funcs/utils/update-verify.js:3](../funcoes/F01160.md)
- [traduzirStatus — start/dados/src/funcs/utils/update-verify.js:52](../funcoes/F01162.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`fs.existsSync`, `pathz.join`, `axios.get('https://api.github.com/repos/Kimy/gameverse/commits?per_page=1', {
            headers: {
              Accept: 'application/vnd.github+json'
            }
          }).then`, `axios.get`, `r.headers.link?.match`, `JSON.parse`, `fs.readFileSync`, `console.error`


# C0212 — !addsubdono

---
**Comando(s):** `!addsubdono`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode adicionar subdonos!");
````


**Resposta:**

Envio em index.js:17206 — `reply`:

````javascript
reply("🚫 Apenas o Dono principal pode adicionar subdonos!")
````

Envio em index.js:17207 — `reply`:

````javascript
reply("🚫 Subdonos não podem adicionar outros subdonos!")
````

Envio em index.js:17263 — `reply`:

````javascript
reply("❌ Número inválido! Use um número completo (ex: 5511999998888)")
````

Envio em index.js:17266 — `reply`:

````javascript
reply(`📝 *Como usar:*\n\n1️⃣ Marque o usuário: ${prefix}addsubdono @usuario\n2️⃣ Ou digite o número: ${prefix}addsubdono 5511999998888`)
````

Envio em index.js:17270 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:17273 — `reply`:

````javascript
reply("❌ Ocorreu um erro inesperado ao tentar adicionar o subdono.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17213:
````javascript
targetUserId = menc_jid2[0]
````

Linha 17217:
````javascript
participant = groupMetadata.participants.find(p => 
                p.id === targetUserId || p.lid === targetUserId
              )
````

Linha 17221:
````javascript
targetUserId = participant.lid
````

Linha 17228:
````javascript
targetUserId = result.lid
````

Linha 17230:
````javascript
targetUserId = result.jid
````

Linha 17237:
````javascript
cleanNumber = q.replace(/\D/g, '')
````

Linha 17239:
````javascript
targetUserId = `${cleanNumber}@s.whatsapp.net`
````

Linha 17243:
````javascript
participant = groupMetadata.participants.find(p => 
                  p.id === targetUserId
                )
````

Linha 17247:
````javascript
targetUserId = participant.lid
````

Linha 17254:
````javascript
targetUserId = result.lid
````

Linha 17256:
````javascript
targetUserId = result.jid
````

Linha 17269:
````javascript
result = await addSubdono(targetUserId, numerodono, nazu)
````



### Retorno de addSubdono — [start/dados/src/utils/database.js:922](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:922>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 924:
````javascript
return {
      success: false,
      message: 'ID de usuário inválido. Use o LID ou marque o usuário.'
    };
````

Linha 950:
````javascript
return {
      success: false,
      message: '✨ Este usuário já é um subdono!'
    };
````

Linha 968:
````javascript
return {
      success: false,
      message: '🤔 O Dono principal já tem todos os superpoderes! Não dá pra adicionar como subdono. 😉'
    };
````

Linha 976:
````javascript
return {
      success: true,
      message: '🎉 Pronto! Novo subdono adicionado com sucesso! ✨'
    };
````

Linha 981:
````javascript
return {
      success: false,
      message: '❌ Erro ao salvar a lista de subdonos. Tente novamente.'
    };
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17206: se (!isOwner)
17207: se (isSubOwner && !isOwner)
17211: se (menc_jid2 && menc_jid2.length > 0)
17216: se (isGroup && groupMetadata?.participants)
17220: se (participant && participant.lid)
17227: se (result && result.lid)
17229: se (result && result.jid)
17236: se (q && q.trim())
17238: se (cleanNumber.length >= 10)
17242: se (isGroup && groupMetadata?.participants)
17246: se (participant && participant.lid)
17253: se (result && result.lid)
17255: se (result && result.jid)
````
Barreiras locais de papel/contexto:

index.js:17206
````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode adicionar subdonos!");
````

index.js:17207
````javascript
if (isSubOwner && !isOwner) return reply("🚫 Subdonos não podem adicionar outros subdonos!");
````

**Local:** [index.js:17205](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17205>) até linha 17275.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addsubdono':
        if (!isOwner) return reply("🚫 Apenas o Dono principal pode adicionar subdonos!");
        if (isSubOwner && !isOwner) return reply("🚫 Subdonos não podem adicionar outros subdonos!");
        try {
          let targetUserId;
          
          if (menc_jid2 && menc_jid2.length > 0) {
            // Pegar o LID do usuário mencionado
            targetUserId = menc_jid2[0];
            
            // Tentar obter o LID real do participante
            if (isGroup && groupMetadata?.participants) {
              const participant = groupMetadata.participants.find(p => 
                p.id === targetUserId || p.lid === targetUserId
              );
              if (participant && participant.lid) {
                targetUserId = participant.lid;
              }
            } else {
              // Se não for grupo, usar onWhatsApp para pegar LID
              try {
                const [result] = await nazu.onWhatsApp(targetUserId.replace(/@s\.whatsapp\.net|@lid/g, ''));
                if (result && result.lid) {
                  targetUserId = result.lid;
                } else if (result && result.jid) {
                  targetUserId = result.jid;
                }
              } catch (err) {
                console.log('Não foi possível obter LID via onWhatsApp:', err.message);
              }
            }
          } else if (q && q.trim()) {
            const cleanNumber = q.replace(/\D/g, '');
            if (cleanNumber.length >= 10) {
              targetUserId = `${cleanNumber}@s.whatsapp.net`;
              
              // Tentar buscar LID
              if (isGroup && groupMetadata?.participants) {
                const participant = groupMetadata.participants.find(p => 
                  p.id === targetUserId
                );
                if (participant && participant.lid) {
                  targetUserId = participant.lid;
                }
              } else {
                // Se não for grupo, usar onWhatsApp para pegar LID
                try {
                  const [result] = await nazu.onWhatsApp(cleanNumber);
                  if (result && result.lid) {
                    targetUserId = result.lid;
                  } else if (result && result.jid) {
                    targetUserId = result.jid;
                  }
                } catch (err) {
                  console.log('Não foi possível obter LID via onWhatsApp:', err.message);
                }
              }
            } else {
              return reply("❌ Número inválido! Use um número completo (ex: 5511999998888)");
            }
          } else {
            return reply(`📝 *Como usar:*\n\n1️⃣ Marque o usuário: ${prefix}addsubdono @usuario\n2️⃣ Ou digite o número: ${prefix}addsubdono 5511999998888`);
          }
          
          const result = await addSubdono(targetUserId, numerodono, nazu);
          await reply(result.message);
        } catch (e) {
          console.error("Erro ao adicionar subdono:", e);
          await reply("❌ Ocorreu um erro inesperado ao tentar adicionar o subdono.");
        }
        break;
````

### Funções vinculadas

- [addSubdono — start/dados/src/utils/database.js:922](../funcoes/F01251.md)
- [isUserId — start/dados/src/utils/helpers.js:446](../funcoes/F01399.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)
- [loadSubdonos — start/dados/src/utils/database.js:890](../funcoes/F01248.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [buildUserId — start/dados/src/utils/helpers.js:476](../funcoes/F01404.md)
- [saveSubdonos — start/dados/src/utils/database.js:896](../funcoes/F01249.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`groupMetadata.participants.find`, `nazu.onWhatsApp`, `targetUserId.replace`, `console.log`, `q.trim`, `q.replace`, `console.error`


# C0213 — !remsubdono

---
**Comando(s):** `!remsubdono` / `!rmsubdono` / `!delsubdono`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode remover subdonos!");
````


**Resposta:**

Envio em index.js:17279 — `reply`:

````javascript
reply("🚫 Apenas o Dono principal pode remover subdonos!")
````

Envio em index.js:17280 — `reply`:

````javascript
reply("🚫 Subdonos não podem remover outros subdonos!")
````

Envio em index.js:17340 — `reply`:

````javascript
reply("❌ Número/índice inválido! Use um número completo ou o índice da lista de subdonos.")
````

Envio em index.js:17344 — `reply`:

````javascript
reply(`📝 *Como usar:*\n\n1️⃣ Marque o usuário: ${prefix}remsubdono @usuario\n2️⃣ Digite o número: ${prefix}remsubdono 5511999998888\n3️⃣ Use o índice da lista: ${prefix}remsubdono 1`)
````

Envio em index.js:17348 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:17351 — `reply`:

````javascript
reply("❌ Ocorreu um erro inesperado ao tentar remover o subdono.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17285:
````javascript
targetUserId = menc_jid2[0]
````

Linha 17289:
````javascript
participant = groupMetadata.participants.find(p => 
                p.id === targetUserId || p.lid === targetUserId
              )
````

Linha 17293:
````javascript
targetUserId = participant.lid
````

Linha 17300:
````javascript
targetUserId = result.lid
````

Linha 17302:
````javascript
targetUserId = result.jid
````

Linha 17309:
````javascript
cleanNumber = q.replace(/\D/g, '')
````

Linha 17311:
````javascript
targetUserId = `${cleanNumber}@s.whatsapp.net`
````

Linha 17315:
````javascript
participant = groupMetadata.participants.find(p => 
                  p.id === targetUserId
                )
````

Linha 17319:
````javascript
targetUserId = participant.lid
````

Linha 17326:
````javascript
targetUserId = result.lid
````

Linha 17328:
````javascript
targetUserId = result.jid
````

Linha 17335:
````javascript
subdonos = getSubdonos()
````

Linha 17336:
````javascript
index = parseInt(q) - 1
````

Linha 17338:
````javascript
targetUserId = subdonos[index]
````

Linha 17347:
````javascript
result = await removeSubdono(targetUserId, nazu)
````



### Retorno de getSubdonos — [start/dados/src/utils/database.js:1045](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1045>)

### Retorno de removeSubdono — [start/dados/src/utils/database.js:988](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:988>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 990:
````javascript
return {
      success: false,
      message: 'ID de usuário inválido. Use o LID ou marque o usuário.'
    };
````

Linha 1013:
````javascript
return {
      success: false,
      message: '🤔 Este usuário não está na lista de subdonos.'
    };
````

Linha 1027:
````javascript
return {
      success: false,
      message: 'Usuário não encontrado na lista (erro inesperado). 🤷'
    };
````

Linha 1033:
````javascript
return {
      success: true,
      message: '👋 Pronto! Subdono removido com sucesso! ✨'
    };
````

Linha 1038:
````javascript
return {
      success: false,
      message: '❌ Erro ao salvar a lista após remover o subdono. Tente novamente.'
    };
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17279: se (!isOwner)
17280: se (isSubOwner && !isOwner)
17284: se (menc_jid2 && menc_jid2.length > 0)
17288: se (isGroup && groupMetadata?.participants)
17292: se (participant && participant.lid)
17299: se (result && result.lid)
17301: se (result && result.jid)
17308: se (q && q.trim())
17310: se (cleanNumber.length >= 10)
17314: se (isGroup && groupMetadata?.participants)
17318: se (participant && participant.lid)
17325: se (result && result.lid)
17327: se (result && result.jid)
17337: se (index >= 0 && index < subdonos.length)
````
Barreiras locais de papel/contexto:

index.js:17279
````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode remover subdonos!");
````

index.js:17280
````javascript
if (isSubOwner && !isOwner) return reply("🚫 Subdonos não podem remover outros subdonos!");
````

**Local:** [index.js:17276](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17276>) até linha 17353.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'remsubdono':
      case 'rmsubdono':
      case 'delsubdono':
        if (!isOwner) return reply("🚫 Apenas o Dono principal pode remover subdonos!");
        if (isSubOwner && !isOwner) return reply("🚫 Subdonos não podem remover outros subdonos!");
        try {
          let targetUserId;
          
          if (menc_jid2 && menc_jid2.length > 0) {
            targetUserId = menc_jid2[0];
            
            // Tentar obter o LID real
            if (isGroup && groupMetadata?.participants) {
              const participant = groupMetadata.participants.find(p => 
                p.id === targetUserId || p.lid === targetUserId
              );
              if (participant && participant.lid) {
                targetUserId = participant.lid;
              }
            } else {
              // Se não for grupo, usar onWhatsApp para pegar LID
              try {
                const [result] = await nazu.onWhatsApp(targetUserId.replace(/@s\.whatsapp\.net|@lid/g, ''));
                if (result && result.lid) {
                  targetUserId = result.lid;
                } else if (result && result.jid) {
                  targetUserId = result.jid;
                }
              } catch (err) {
                console.log('Não foi possível obter LID via onWhatsApp:', err.message);
              }
            }
          } else if (q && q.trim()) {
            const cleanNumber = q.replace(/\D/g, '');
            if (cleanNumber.length >= 10) {
              targetUserId = `${cleanNumber}@s.whatsapp.net`;
              
              // Tentar buscar LID
              if (isGroup && groupMetadata?.participants) {
                const participant = groupMetadata.participants.find(p => 
                  p.id === targetUserId
                );
                if (participant && participant.lid) {
                  targetUserId = participant.lid;
                }
              } else {
                // Se não for grupo, usar onWhatsApp para pegar LID
                try {
                  const [result] = await nazu.onWhatsApp(cleanNumber);
                  if (result && result.lid) {
                    targetUserId = result.lid;
                  } else if (result && result.jid) {
                    targetUserId = result.jid;
                  }
                } catch (err) {
                  console.log('Não foi possível obter LID via onWhatsApp:', err.message);
                }
              }
            } else {
              const subdonos = getSubdonos();
              const index = parseInt(q) - 1;
              if (index >= 0 && index < subdonos.length) {
                targetUserId = subdonos[index];
              } else {
                return reply("❌ Número/índice inválido! Use um número completo ou o índice da lista de subdonos.");
              }
            }
          } else {
            return reply(`📝 *Como usar:*\n\n1️⃣ Marque o usuário: ${prefix}remsubdono @usuario\n2️⃣ Digite o número: ${prefix}remsubdono 5511999998888\n3️⃣ Use o índice da lista: ${prefix}remsubdono 1`);
          }
          
          const result = await removeSubdono(targetUserId, nazu);
          await reply(result.message);
        } catch (e) {
          console.error("Erro ao remover subdono:", e);
          await reply("❌ Ocorreu um erro inesperado ao tentar remover o subdono.");
        }
        break;
````

### Funções vinculadas

- [getSubdonos — start/dados/src/utils/database.js:1045](../funcoes/F01253.md)
- [removeSubdono — start/dados/src/utils/database.js:988](../funcoes/F01252.md)
- [loadSubdonos — start/dados/src/utils/database.js:890](../funcoes/F01248.md)
- [isUserId — start/dados/src/utils/helpers.js:446](../funcoes/F01399.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)
- [saveSubdonos — start/dados/src/utils/database.js:896](../funcoes/F01249.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`groupMetadata.participants.find`, `nazu.onWhatsApp`, `targetUserId.replace`, `console.log`, `q.trim`, `q.replace`, `parseInt`, `console.error`


# C0214 — !listasubdonos

---
**Comando(s):** `!listasubdonos` / `!listsubdonos`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:17356 — `reply`:

````javascript
reply("🚫 Apenas o Dono e Subdonos podem ver a lista!")
````

Envio em index.js:17360 — `reply`:

````javascript
reply("✨ Nenhum subdono cadastrado no momento.")
````

Envio em index.js:17375 — `reply`:

````javascript
reply(listaMsg.trim(), {
            mentions
          })
````

Envio em index.js:17380 — `reply`:

````javascript
reply("❌ Ocorreu um erro inesperado ao tentar listar os subdonos.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17362:
````javascript
listaMsg = "👑 *Lista de Subdonos Atuais:*\n\n"
````

Linha 17364:
````javascript
participantsInfo = {}
````

Linha 17371:
````javascript
nameOrNumber = participantsInfo[jid] || getUserName(jid)
````

Linha 17372:
````javascript
listaMsg += `${index + 1}. @${getUserName(jid)} (${nameOrNumber})\n`
````



### Retorno de getSubdonos — [start/dados/src/utils/database.js:1045](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1045>)

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17356: se (!isOwnerOrSub)
17359: se (subdonos.length === 0)
17365: se (isGroup && groupMetadata.participants)
````

**Local:** [index.js:17354](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17354>) até linha 17382.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listasubdonos':
      case 'listsubdonos':
        if (!isOwnerOrSub) return reply("🚫 Apenas o Dono e Subdonos podem ver a lista!");
        try {
          const subdonos = getSubdonos();
          if (subdonos.length === 0) {
            return reply("✨ Nenhum subdono cadastrado no momento.");
          }
          let listaMsg = "👑 *Lista de Subdonos Atuais:*\n\n";
          const mentions = [];
          let participantsInfo = {};
          if (isGroup && groupMetadata.participants) {
            groupMetadata.participants.forEach(p => {
              participantsInfo[p.lid || p.id] = p.pushname || getUserName(p.lid || p.id);
            });
          }
          subdonos.forEach((jid, index) => {
            const nameOrNumber = participantsInfo[jid] || getUserName(jid);
            listaMsg += `${index + 1}. @${getUserName(jid)} (${nameOrNumber})\n`;
            mentions.push(jid);
          });
          await reply(listaMsg.trim(), {
            mentions
          });
        } catch (e) {
          console.error("Erro ao listar subdonos:", e);
          await reply("❌ Ocorreu um erro inesperado ao tentar listar os subdonos.");
        }
        break;
````

### Funções vinculadas

- [getSubdonos — start/dados/src/utils/database.js:1045](../funcoes/F01253.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [loadSubdonos — start/dados/src/utils/database.js:890](../funcoes/F01248.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`groupMetadata.participants.forEach`, `subdonos.forEach`, `mentions.push`, `listaMsg.trim`, `console.error`


# C0215 — !addsubbot

---
**Comando(s):** `!addsubbot`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode adicionar sub-bots!");
````


**Resposta:**

Envio em index.js:17385 — `reply`:

````javascript
reply("🚫 Apenas o Dono principal pode adicionar sub-bots!")
````

Envio em index.js:17390 — `reply`:

````javascript
reply(`📝 *Como usar:*\n\n${prefix}addsubbot <número>\n\n*Exemplo:*\n${prefix}addsubbot 5511999999999\n\n⚠️ O número deve incluir o código do país (Brasil: 55)`)
````

Envio em index.js:17396 — `reply`:

````javascript
reply('❌ Número inválido! Use um número válido com código de país.\n\n*Exemplo:* 5511999999999')
````

Envio em index.js:17399 — `reply`:

````javascript
reply('⏳ Verificando número e registrando sub-bot... Aguarde...')
````

Envio em index.js:17406 — `reply`:

````javascript
reply(`❌ O número ${phoneNumber} não está registrado no WhatsApp!`)
````

Envio em index.js:17417 — `reply`:

````javascript
reply(addResult.message)
````

Envio em index.js:17420 — `reply`:

````javascript
reply(`❌ Erro ao verificar o número no WhatsApp: ${verifyError.message}`)
````

Envio em index.js:17425 — `reply`:

````javascript
reply(`❌ Erro ao criar sub-bot: ${error.message}`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17387:
````javascript
subBotManager = await import('./utils/subBotManager.js')
````

Linha 17393:
````javascript
phoneNumber = q.trim().replace(/\D/g, '')
````

Linha 17409:
````javascript
subBotLid = result.lid
````

Linha 17412:
````javascript
ownerCandidate = buildUserId(numerodono, config)
````

Linha 17413:
````javascript
ownerLid = await getLidFromJidCached(nazu, ownerCandidate)
````

Linha 17415:
````javascript
addResult = await subBotManager.addSubBot(phoneNumber, ownerLid, subBotLid)
````



### Retorno de buildUserId — [start/dados/src/utils/helpers.js:476](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:476>)

### Retorno de getLidFromJidCached — [start/dados/src/utils/helpers.js:71](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:71>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 73:
````javascript
return jid;
````

Linha 100:
````javascript
return lid;
````

Linha 107:
````javascript
return jid;
````

Montagem dos retornos:

Linha 85:
````javascript
result = await nazu.onWhatsApp(jid)
````

Linha 87:
````javascript
lid = result[0].lid
````

Linha 91:
````javascript
lid = lid.split(':')[0] + '@lid'
````

### Retorno de addSubBot — [start/dados/src/utils/subBotManager.js:397](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/subBotManager.js:397>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 402:
````javascript
return {
                success: false,
                message: '❌ Número inválido! Use formato: 5511999999999'
            };
````

Linha 410:
````javascript
return {
                success: false,
                message: '❌ LID do sub-bot inválido! Marque o número do sub-bot.'
            };
````

Linha 423:
````javascript
return {
                success: false,
                message: '❌ Já existe um sub-bot com este número!'
            };
````

Linha 432:
````javascript
return {
                success: false,
                message: '❌ Este número já está cadastrado como sub-bot!'
            };
````

Linha 473:
````javascript
return {
            success: true,
            message,
            botId,
            phoneNumber,
            subBotLid
        };
````

Linha 482:
````javascript
return {
            success: false,
            message: `❌ Erro ao criar sub-bot: ${error.message}`
        };
````

Montagem dos retornos:

Linha 417:
````javascript
botId = `subbot_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
````

Linha 462:
````javascript
message = `✅ *SUB-BOT REGISTRADO COM SUCESSO!*\n\n`
````

Linha 463:
````javascript
message += `📱 *Número:* ${phoneNumber}\n`
````

Linha 464:
````javascript
message += `🆔 *ID:* \`${botId}\`\n`
````

Linha 465:
````javascript
message += `� *LID:* \`${subBotLid}\`\n\n`
````

Linha 466:
````javascript
message += `⚠️ *IMPORTANTE:*\n`
````

Linha 467:
````javascript
message += `O sub-bot foi registrado mas ainda não está ativo.\n\n`
````

Linha 468:
````javascript
message += `📲 *Próximo passo:*\n`
````

Linha 469:
````javascript
message += `O dono do sub-bot (${phoneNumber}) deve usar o comando:\n`
````

Linha 470:
````javascript
message += `\`!gerarcodigo\`\n\n`
````

Linha 471:
````javascript
message += `Isso gerará o código de pareamento para conectar o sub-bot!`
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17385: se (!isOwner)
17389: se (!q || !q.trim())
17395: se (!/^\d{10,15}$/.test(phoneNumber) || !phoneNumber.startsWith('55'))
17405: se (!result || !result.exists)
````
Barreiras locais de papel/contexto:

index.js:17385
````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode adicionar sub-bots!");
````

**Local:** [index.js:17384](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17384>) até linha 17427.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addsubbot':
        if (!isOwner) return reply("🚫 Apenas o Dono principal pode adicionar sub-bots!");
        try {
          const subBotManager = await import('./utils/subBotManager.js');
          
          if (!q || !q.trim()) {
            return reply(`📝 *Como usar:*\n\n${prefix}addsubbot <número>\n\n*Exemplo:*\n${prefix}addsubbot 5511999999999\n\n⚠️ O número deve incluir o código do país (Brasil: 55)`);
          }
          
          const phoneNumber = q.trim().replace(/\D/g, '');
          
          if (!/^\d{10,15}$/.test(phoneNumber) || !phoneNumber.startsWith('55')) {
            return reply('❌ Número inválido! Use um número válido com código de país.\n\n*Exemplo:* 5511999999999');
          }
          
          await reply('⏳ Verificando número e registrando sub-bot... Aguarde...');
          
          // Verifica se o número existe no WhatsApp e pega o LID
          try {
            const [result] = await nazu.onWhatsApp(phoneNumber);
            
            if (!result || !result.exists) {
              return reply(`❌ O número ${phoneNumber} não está registrado no WhatsApp!`);
            }
            
            const subBotLid = result.lid;

            // Normalize owner to LID if possible before passing to subBotManager
            const ownerCandidate = buildUserId(numerodono, config);
            const ownerLid = await getLidFromJidCached(nazu, ownerCandidate);

            const addResult = await subBotManager.addSubBot(phoneNumber, ownerLid, subBotLid);
            
            await reply(addResult.message);
          } catch (verifyError) {
            console.error("Erro ao verificar número:", verifyError);
            return reply(`❌ Erro ao verificar o número no WhatsApp: ${verifyError.message}`);
          }
          
        } catch (error) {
          console.error("Erro ao adicionar sub-bot:", error);
          await reply(`❌ Erro ao criar sub-bot: ${error.message}`);
        }
        break;
````

### Funções vinculadas

- [buildUserId — start/dados/src/utils/helpers.js:476](../funcoes/F01404.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)
- [addSubBot — start/dados/src/utils/subBotManager.js:397](../funcoes/F01634.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)
- [loadSubBots — start/dados/src/utils/subBotManager.js:50](../funcoes/F01627.md)
- [saveSubBots — start/dados/src/utils/subBotManager.js:67](../funcoes/F01628.md)
- [createSubBotDirectories — start/dados/src/utils/subBotManager.js:81](../funcoes/F01629.md)
- [createSubBotConfig — start/dados/src/utils/subBotManager.js:110](../funcoes/F01630.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `q.trim().replace`, `/^\d{10,15}$/.test`, `phoneNumber.startsWith`, `nazu.onWhatsApp`, `console.error`


# C0216 — !removesubbot

---
**Comando(s):** `!removesubbot` / `!delsubbot` / `!rmsubbot`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode remover sub-bots!");
````


**Resposta:**

Envio em index.js:17432 — `reply`:

````javascript
reply("🚫 Apenas o Dono principal pode remover sub-bots!")
````

Envio em index.js:17439 — `reply`:

````javascript
reply('❌ Nenhum sub-bot cadastrado para remover.')
````

Envio em index.js:17450 — `reply`:

````javascript
reply(msg)
````

Envio em index.js:17459 — `reply`:

````javascript
reply('⏳ Removendo sub-bot... Aguarde...')
````

Envio em index.js:17461 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:17466 — `reply`:

````javascript
reply('⏳ Removendo sub-bot... Aguarde...')
````

Envio em index.js:17468 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:17471 — `reply`:

````javascript
reply(`❌ Erro ao remover sub-bot: ${error.message}`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17434:
````javascript
subBotManager = await import('./utils/subBotManager.js')
````

Linha 17437:
````javascript
listResult = subBotManager.listSubBots()
````

Linha 17442:
````javascript
msg = `📋 *Sub-Bots Disponíveis:*\n\n`
````

Linha 17444:
````javascript
msg += `${index + 1}. *ID:* ${bot.id.substring(0, 20)}...\n`
````

Linha 17445:
````javascript
msg += `   📱 *Número:* ${bot.phoneNumber}\n`
````

Linha 17446:
````javascript
msg += `   🔌 *Status:* ${bot.status}\n\n`
````

Linha 17448:
````javascript
msg += `\n💡 *Use:* ${prefix}removesubbot <número>\n\n*Exemplo:*\n${prefix}removesubbot 1`
````

Linha 17454:
````javascript
listResult = subBotManager.listSubBots()
````

Linha 17456:
````javascript
index = parseInt(q) - 1
````

Linha 17458:
````javascript
botId = listResult.subbots[index].id
````

Linha 17460:
````javascript
result = await subBotManager.removeSubBot(botId)
````

Linha 17467:
````javascript
result = await subBotManager.removeSubBot(q.trim())
````



### Retorno de listSubBots — [start/dados/src/utils/subBotManager.js:540](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/subBotManager.js:540>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 546:
````javascript
return {
                success: true,
                message: '📋 Nenhum sub-bot cadastrado.',
                subbots: []
            };
````

Linha 553:
````javascript
return {
            success: true,
            subbots: list.map(bot => ({
                id: bot.id,
                phoneNumber: bot.phoneNumber,
                number: bot.number || 'N/A',
                status: bot.status || 'desconhecido',
                createdAt: bot.createdAt,
                lastConnection: bot.lastConnection || 'Nunca',
                isActive: activeSubBots.has(bot.id)
            }))
        };
````

Linha 567:
````javascript
return {
            success: false,
            message: `❌ Erro ao listar sub-bots: ${error.message}`,
            subbots: []
        };
````

Montagem dos retornos:

Linha 542:
````javascript
subbots = loadSubBots()
````

Linha 543:
````javascript
list = Object.values(subbots)
````

### Retorno de removeSubBot — [start/dados/src/utils/subBotManager.js:492](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/subBotManager.js:492>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 497:
````javascript
return {
                success: false,
                message: '❌ Sub-bot não encontrado!'
            };
````

Linha 524:
````javascript
return {
            success: true,
            message: `✅ Sub-bot ${botId} removido com sucesso!`
        };
````

Linha 530:
````javascript
return {
            success: false,
            message: `❌ Erro ao remover sub-bot: ${error.message}`
        };
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17432: se (!isOwner)
17436: se (!q || !q.trim())
17438: se (!listResult.success || listResult.subbots.length === 0)
17455: se (listResult.success && listResult.subbots.length > 0)
17457: se (index >= 0 && index < listResult.subbots.length)
````
Barreiras locais de papel/contexto:

index.js:17432
````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode remover sub-bots!");
````

**Local:** [index.js:17429](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17429>) até linha 17473.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'removesubbot':
      case 'delsubbot':
      case 'rmsubbot':
        if (!isOwner) return reply("🚫 Apenas o Dono principal pode remover sub-bots!");
        try {
          const subBotManager = await import('./utils/subBotManager.js');
          
          if (!q || !q.trim()) {
            const listResult = subBotManager.listSubBots();
            if (!listResult.success || listResult.subbots.length === 0) {
              return reply('❌ Nenhum sub-bot cadastrado para remover.');
            }
            
            let msg = `📋 *Sub-Bots Disponíveis:*\n\n`;
            listResult.subbots.forEach((bot, index) => {
              msg += `${index + 1}. *ID:* ${bot.id.substring(0, 20)}...\n`;
              msg += `   📱 *Número:* ${bot.phoneNumber}\n`;
              msg += `   🔌 *Status:* ${bot.status}\n\n`;
            });
            msg += `\n💡 *Use:* ${prefix}removesubbot <número>\n\n*Exemplo:*\n${prefix}removesubbot 1`;
            
            return reply(msg);
          }
          
          // Tenta remover por índice primeiro
          const listResult = subBotManager.listSubBots();
          if (listResult.success && listResult.subbots.length > 0) {
            const index = parseInt(q) - 1;
            if (index >= 0 && index < listResult.subbots.length) {
              const botId = listResult.subbots[index].id;
              await reply('⏳ Removendo sub-bot... Aguarde...');
              const result = await subBotManager.removeSubBot(botId);
              return reply(result.message);
            }
          }
          
          // Se não for índice, tenta pelo ID direto
          await reply('⏳ Removendo sub-bot... Aguarde...');
          const result = await subBotManager.removeSubBot(q.trim());
          await reply(result.message);
        } catch (error) {
          console.error("Erro ao remover sub-bot:", error);
          await reply(`❌ Erro ao remover sub-bot: ${error.message}`);
        }
        break;
````

### Funções vinculadas

- [listSubBots — start/dados/src/utils/subBotManager.js:540](../funcoes/F01636.md)
- [removeSubBot — start/dados/src/utils/subBotManager.js:492](../funcoes/F01635.md)
- [loadSubBots — start/dados/src/utils/subBotManager.js:50](../funcoes/F01627.md)
- [saveSubBots — start/dados/src/utils/subBotManager.js:67](../funcoes/F01628.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `listResult.subbots.forEach`, `bot.id.substring`, `parseInt`, `console.error`


# C0217 — !listarsubbots

---
**Comando(s):** `!listarsubbots` / `!listsubbots` / `!subbots`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode ver os sub-bots!");
````


**Resposta:**

Envio em index.js:17478 — `reply`:

````javascript
reply("🚫 Apenas o Dono principal pode ver os sub-bots!")
````

Envio em index.js:17485 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:17489 — `reply`:

````javascript
reply(`📋 *Nenhum sub-bot cadastrado.*\n\n💡 Use ${prefix}addsubbot <número> para adicionar um sub-bot.`)
````

Envio em index.js:17511 — `reply`:

````javascript
reply(msg)
````

Envio em index.js:17514 — `reply`:

````javascript
reply(`❌ Erro ao listar sub-bots: ${error.message}`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17480:
````javascript
subBotManager = await import('./utils/subBotManager.js')
````

Linha 17482:
````javascript
result = subBotManager.listSubBots()
````

Linha 17492:
````javascript
msg = `🤖 *Sub-Bots Ativos* 🤖\n`
````

Linha 17493:
````javascript
msg += `═══════════════════\n\n`
````

Linha 17496:
````javascript
statusEmoji = bot.status === 'conectado' ? '🟢' : bot.status === 'aguardando_pareamento' ? '🟡' : '🔴'
````

Linha 17497:
````javascript
activeText = bot.isActive ? '✅ Ativo' : '⏸️ Inativo'
````

Linha 17499:
````javascript
msg += `*${index + 1}.* ${statusEmoji} ${activeText}\n`
````

Linha 17500:
````javascript
msg += `📱 *Número:* ${bot.phoneNumber}\n`
````

Linha 17501:
````javascript
msg += `🆔 *ID:* \`${bot.id.substring(0, 25)}...\`\n`
````

Linha 17502:
````javascript
msg += `📊 *Status:* ${bot.status}\n`
````

Linha 17503:
````javascript
msg += `📅 *Criado:* ${new Date(bot.createdAt).toLocaleString('pt-BR')}\n`
````

Linha 17504:
````javascript
msg += `🔌 *Última conexão:* ${bot.lastConnection !== 'Nunca' ? new Date(bot.lastConnection).toLocaleString('pt-BR') : 'Nunca'}\n`
````

Linha 17505:
````javascript
msg += `\n`
````

Linha 17508:
````javascript
msg += `═══════════════════\n`
````

Linha 17509:
````javascript
msg += `Total: ${result.subbots.length} sub-bot(s)`
````



### Retorno de listSubBots — [start/dados/src/utils/subBotManager.js:540](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/subBotManager.js:540>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 546:
````javascript
return {
                success: true,
                message: '📋 Nenhum sub-bot cadastrado.',
                subbots: []
            };
````

Linha 553:
````javascript
return {
            success: true,
            subbots: list.map(bot => ({
                id: bot.id,
                phoneNumber: bot.phoneNumber,
                number: bot.number || 'N/A',
                status: bot.status || 'desconhecido',
                createdAt: bot.createdAt,
                lastConnection: bot.lastConnection || 'Nunca',
                isActive: activeSubBots.has(bot.id)
            }))
        };
````

Linha 567:
````javascript
return {
            success: false,
            message: `❌ Erro ao listar sub-bots: ${error.message}`,
            subbots: []
        };
````

Montagem dos retornos:

Linha 542:
````javascript
subbots = loadSubBots()
````

Linha 543:
````javascript
list = Object.values(subbots)
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17478: se (!isOwner)
17484: se (!result.success)
17488: se (result.subbots.length === 0)
````
Barreiras locais de papel/contexto:

index.js:17478
````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode ver os sub-bots!");
````

**Local:** [index.js:17475](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17475>) até linha 17516.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listarsubbots':
      case 'listsubbots':
      case 'subbots':
        if (!isOwner) return reply("🚫 Apenas o Dono principal pode ver os sub-bots!");
        try {
          const subBotManager = await import('./utils/subBotManager.js');
          
          const result = subBotManager.listSubBots();
          
          if (!result.success) {
            return reply(result.message);
          }
          
          if (result.subbots.length === 0) {
            return reply(`📋 *Nenhum sub-bot cadastrado.*\n\n💡 Use ${prefix}addsubbot <número> para adicionar um sub-bot.`);
          }
          
          let msg = `🤖 *Sub-Bots Ativos* 🤖\n`;
          msg += `═══════════════════\n\n`;
          
          result.subbots.forEach((bot, index) => {
            const statusEmoji = bot.status === 'conectado' ? '🟢' : bot.status === 'aguardando_pareamento' ? '🟡' : '🔴';
            const activeText = bot.isActive ? '✅ Ativo' : '⏸️ Inativo';
            
            msg += `*${index + 1}.* ${statusEmoji} ${activeText}\n`;
            msg += `📱 *Número:* ${bot.phoneNumber}\n`;
            msg += `🆔 *ID:* \`${bot.id.substring(0, 25)}...\`\n`;
            msg += `📊 *Status:* ${bot.status}\n`;
            msg += `📅 *Criado:* ${new Date(bot.createdAt).toLocaleString('pt-BR')}\n`;
            msg += `🔌 *Última conexão:* ${bot.lastConnection !== 'Nunca' ? new Date(bot.lastConnection).toLocaleString('pt-BR') : 'Nunca'}\n`;
            msg += `\n`;
          });
          
          msg += `═══════════════════\n`;
          msg += `Total: ${result.subbots.length} sub-bot(s)`;
          
          await reply(msg);
        } catch (error) {
          console.error("Erro ao listar sub-bots:", error);
          await reply(`❌ Erro ao listar sub-bots: ${error.message}`);
        }
        break;
````

### Funções vinculadas

- [listSubBots — start/dados/src/utils/subBotManager.js:540](../funcoes/F01636.md)
- [loadSubBots — start/dados/src/utils/subBotManager.js:50](../funcoes/F01627.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`result.subbots.forEach`, `bot.id.substring`, `new Date(bot.createdAt).toLocaleString`, `new Date(bot.lastConnection).toLocaleString`, `console.error`


# C0218 — !conectarsubbot

---
**Comando(s):** `!conectarsubbot` / `!reconnectsubbot`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode reconectar sub-bots!");
````


**Resposta:**

Envio em index.js:17520 — `reply`:

````javascript
reply("🚫 Apenas o Dono principal pode reconectar sub-bots!")
````

Envio em index.js:17525 — `reply`:

````javascript
reply(`📝 *Como usar:*\n\n${prefix}conectarsubbot <id>\n\n*Exemplo:*\n${prefix}conectarsubbot subbot_1234567890_abc123\n\n💡 Use \`${prefix}listarsubbots\` para ver os IDs`)
````

Envio em index.js:17530 — `reply`:

````javascript
reply('⏳ Conectando sub-bot... Aguarde...')
````

Envio em index.js:17534 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:17537 — `reply`:

````javascript
reply(`❌ Erro ao reconectar sub-bot: ${error.message}`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17522:
````javascript
subBotManager = await import('./utils/subBotManager.js')
````

Linha 17528:
````javascript
botId = q.trim()
````

Linha 17532:
````javascript
result = await subBotManager.reconnectSubBot(botId)
````



### Retorno de reconnectSubBot — [start/dados/src/utils/subBotManager.js:668](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/subBotManager.js:668>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 674:
````javascript
return {
                success: false,
                message: '❌ Sub-bot não encontrado!'
            };
````

Linha 681:
````javascript
return {
                success: false,
                message: '⚠️ Sub-bot já está conectado!'
            };
````

Linha 690:
````javascript
return {
            success: true,
            message: `✅ Sub-bot ${botId} reconectando...`
        };
````

Linha 696:
````javascript
return {
            success: false,
            message: `❌ Erro ao reconectar: ${error.message}`
        };
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17520: se (!isOwner)
17524: se (!q || !q.trim())
````
Barreiras locais de papel/contexto:

index.js:17520
````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode reconectar sub-bots!");
````

**Local:** [index.js:17518](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17518>) até linha 17539.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'conectarsubbot':
      case 'reconnectsubbot':
        if (!isOwner) return reply("🚫 Apenas o Dono principal pode reconectar sub-bots!");
        try {
          const subBotManager = await import('./utils/subBotManager.js');
          
          if (!q || !q.trim()) {
            return reply(`📝 *Como usar:*\n\n${prefix}conectarsubbot <id>\n\n*Exemplo:*\n${prefix}conectarsubbot subbot_1234567890_abc123\n\n💡 Use \`${prefix}listarsubbots\` para ver os IDs`);
          }
          
          const botId = q.trim();
          
          await reply('⏳ Conectando sub-bot... Aguarde...');
          
          const result = await subBotManager.reconnectSubBot(botId);
          
          await reply(result.message);
        } catch (error) {
          console.error("Erro ao reconectar sub-bot:", error);
          await reply(`❌ Erro ao reconectar sub-bot: ${error.message}`);
        }
        break;
````

### Funções vinculadas

- [reconnectSubBot — start/dados/src/utils/subBotManager.js:668](../funcoes/F01640.md)
- [loadSubBots — start/dados/src/utils/subBotManager.js:50](../funcoes/F01627.md)
- [initializeSubBot — start/dados/src/utils/subBotManager.js:166](../funcoes/F01632.md)
- [createSubBotConfig — start/dados/src/utils/subBotManager.js:110](../funcoes/F01630.md)
- [useCustomMultiFileAuthState — start/dados/src/utils/subBotManager.js:146](../funcoes/F01631.md)
- [saveSubBots — start/dados/src/utils/subBotManager.js:67](../funcoes/F01628.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)
- [removeSubBot — start/dados/src/utils/subBotManager.js:492](../funcoes/F01635.md)
- [createSubBotDirectories — start/dados/src/utils/subBotManager.js:81](../funcoes/F01629.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `console.error`


# C0219 — !gerarcodigo

---
**Comando(s):** `!gerarcodigo` / `!pairingcode` / `!codigosubbot`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:17551 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:17555 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:17559 — `reply`:

````javascript
reply(`❌ Erro ao gerar código: ${error.message}`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17545:
````javascript
subBotManager = await import('./utils/subBotManager.js')
````

Linha 17548:
````javascript
result = await subBotManager.generatePairingCodeForSubBot(sender)
````



### Retorno de generatePairingCodeForSubBot — [start/dados/src/utils/subBotManager.js:707](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/subBotManager.js:707>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 715:
````javascript
return {
                success: false,
                message: '❌ Você não está cadastrado como sub-bot!'
            };
````

Linha 725:
````javascript
return {
                success: false,
                message: '⏳ Já existe uma geração de código em andamento! Aguarde alguns segundos e tente novamente.'
            };
````

Linha 759:
````javascript
return {
                    success: false,
                    message: '❌ Erro ao gerar código de pareamento!'
                };
````

Linha 780:
````javascript
return {
                success: true,
                message,
                pairingCode: result.pairingCode,
                botId
            };
````

Linha 796:
````javascript
return {
            success: false,
            message: `❌ Erro ao gerar código: ${error.message}`
        };
````

Montagem dos retornos:

Linha 756:
````javascript
result = await initializeSubBot(botId, bot.phoneNumber, bot.ownerNumber, true)
````

Linha 766:
````javascript
message = `🔑 *CÓDIGO DE PAREAMENTO GERADO!*\n\n`
````

Linha 767:
````javascript
message += `📱 *Seu número:* ${bot.phoneNumber}\n`
````

Linha 768:
````javascript
message += `🆔 *ID:* \`${botId}\`\n\n`
````

Linha 769:
````javascript
message += `🔢 *CÓDIGO:*\n`
````

Linha 770:
````javascript
message += `\`\`\`${result.pairingCode}\`\`\`\n\n`
````

Linha 771:
````javascript
message += `📲 *Instruções:*\n`
````

Linha 772:
````javascript
message += `1. Abra o WhatsApp no seu número\n`
````

Linha 773:
````javascript
message += `2. Vá em *Configurações > Aparelhos conectados*\n`
````

Linha 774:
````javascript
message += `3. Clique em *"Conectar um aparelho"*\n`
````

Linha 775:
````javascript
message += `4. Clique em *"Conectar com número de telefone"*\n`
````

Linha 776:
````javascript
message += `5. Digite o código acima\n\n`
````

Linha 777:
````javascript
message += `⏱️ *Atenção:* O código expira em alguns minutos!\n`
````

Linha 778:
````javascript
message += `🔄 Após parear, você será conectado automaticamente como sub-bot!`
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17550: se (!result.success)
````

**Local:** [index.js:17541](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17541>) até linha 17561.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'gerarcodigo':
      case 'pairingcode':
      case 'codigosubbot':
        try {
          const subBotManager = await import('./utils/subBotManager.js');
          
          // Verifica se o usuário é um sub-bot cadastrado
          const result = await subBotManager.generatePairingCodeForSubBot(sender);
          
          if (!result.success) {
            return reply(result.message);
          }
          
          // Envia o código no privado do sub-bot
          await reply(result.message);
          
        } catch (error) {
          console.error("Erro ao gerar código de pareamento:", error);
          await reply(`❌ Erro ao gerar código: ${error.message}`);
        }
        break;
````

### Funções vinculadas

- [generatePairingCodeForSubBot — start/dados/src/utils/subBotManager.js:707](../funcoes/F01641.md)
- [loadSubBots — start/dados/src/utils/subBotManager.js:50](../funcoes/F01627.md)
- [initializeSubBot — start/dados/src/utils/subBotManager.js:166](../funcoes/F01632.md)
- [createSubBotConfig — start/dados/src/utils/subBotManager.js:110](../funcoes/F01630.md)
- [useCustomMultiFileAuthState — start/dados/src/utils/subBotManager.js:146](../funcoes/F01631.md)
- [saveSubBots — start/dados/src/utils/subBotManager.js:67](../funcoes/F01628.md)
- [getLidFromJidCached — start/dados/src/utils/helpers.js:71](../funcoes/F01373.md)
- [removeSubBot — start/dados/src/utils/subBotManager.js:492](../funcoes/F01635.md)
- [createSubBotDirectories — start/dados/src/utils/subBotManager.js:81](../funcoes/F01629.md)
- [isValidJid — start/dados/src/utils/helpers.js:448](../funcoes/F01401.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0220 — !cmdlimitar

---
**Comando(s):** `!cmdlimitar` / `!cmdlimit` / `!limitarcmd`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:17571 — `reply`:

````javascript
reply('❌ Erro interno!')
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdLimitAdd — [start/dados/src/funcs/utils/cmdlimit.js:9](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/cmdlimit.js:9>)

Envio em start/dados/src/funcs/utils/cmdlimit.js:10 — `reply`:

````javascript
reply("🚫 Apenas o Dono e Subdonos podem limitar comandos!")
````

Envio em start/dados/src/funcs/utils/cmdlimit.js:14 — `reply`:

````javascript
reply(`❌ Formato inválido!\n\nUse: ${prefix}cmdlimitar <comando> <usos> <tempo>\n\nExemplo: ${prefix}cmdlimitar sticker 3 1h\n\n📝 Formatos de tempo aceitos:\n• 30s (30 segundos)\n• 10m (10 minutos)\n• 1h (1 hora)\n• 2d (2 dias)`)
````

Envio em start/dados/src/funcs/utils/cmdlimit.js:22 — `reply`:

````javascript
reply(result.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 12:
````javascript
args = q.split(' ')
````

Linha 17:
````javascript
commandName = args[0]
````

Linha 18:
````javascript
maxUses = parseInt(args[1])
````

Linha 19:
````javascript
timeFrame = args[2]
````

Linha 21:
````javascript
result = addCommandLimit(commandName, maxUses, timeFrame)
````


### Retorno de cmdLimitAdd — [start/dados/src/funcs/utils/cmdlimit.js:9](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/cmdlimit.js:9>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdLimitAdd:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:17563](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17563>) até linha 17573.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'cmdlimitar':
      case 'cmdlimit':
      case 'limitarcmd':
        try {
          const { cmdLimitAdd } = await import('./funcs/utils/cmdlimit.js');
          await cmdLimitAdd(nazu, from, q, reply, prefix, isOwnerOrSub);
        } catch (error) {
          console.error('Error in cmdlimitar:', error);
          await reply('❌ Erro interno!');
        }
        break;
````

### Funções vinculadas

- [cmdLimitAdd — start/dados/src/funcs/utils/cmdlimit.js:9](../funcoes/F00852.md)
- [addCommandLimit — start/dados/src/utils/database.js:2856](../funcoes/F01343.md)
- [loadCommandLimits — start/dados/src/utils/database.js:2830](../funcoes/F01341.md)
- [saveCommandLimits — start/dados/src/utils/database.js:2845](../funcoes/F01342.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0221 — !cmddeslimitar

---
**Comando(s):** `!cmddeslimitar` / `!cmdremovelimit` / `!rmcmdlimit`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:17583 — `reply`:

````javascript
reply('❌ Erro interno!')
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdLimitRemove — [start/dados/src/funcs/utils/cmdlimit.js:25](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/cmdlimit.js:25>)

Envio em start/dados/src/funcs/utils/cmdlimit.js:26 — `reply`:

````javascript
reply("🚫 Apenas o Dono e Subdonos podem remover limites de comandos!")
````

Envio em start/dados/src/funcs/utils/cmdlimit.js:29 — `reply`:

````javascript
reply(`❌ Especifique o comando!\n\nUse: ${prefix}cmddeslimitar <comando>\n\nExemplo: ${prefix}cmddeslimitar sticker`)
````

Envio em start/dados/src/funcs/utils/cmdlimit.js:33 — `reply`:

````javascript
reply(result.message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 32:
````javascript
result = removeCommandLimit(q.trim())
````


### Retorno de cmdLimitRemove — [start/dados/src/funcs/utils/cmdlimit.js:25](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/cmdlimit.js:25>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdLimitRemove:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:17575](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17575>) até linha 17585.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'cmddeslimitar':
      case 'cmdremovelimit':
      case 'rmcmdlimit':
        try {
          const { cmdLimitRemove } = await import('./funcs/utils/cmdlimit.js');
          await cmdLimitRemove(nazu, from, q, reply, prefix, isOwnerOrSub);
        } catch (error) {
          console.error('Error in cmddeslimitar:', error);
          await reply('❌ Erro interno!');
        }
        break;
````

### Funções vinculadas

- [cmdLimitRemove — start/dados/src/funcs/utils/cmdlimit.js:25](../funcoes/F00853.md)
- [removeCommandLimit — start/dados/src/utils/database.js:2927](../funcoes/F01344.md)
- [loadCommandLimits — start/dados/src/utils/database.js:2830](../funcoes/F01341.md)
- [saveCommandLimits — start/dados/src/utils/database.js:2845](../funcoes/F01342.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0222 — !cmdlimites

---
**Comando(s):** `!cmdlimites` / `!cmdlimits` / `!listcmdlimites`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:17595 — `reply`:

````javascript
reply('❌ Erro interno!')
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### cmdLimitList — [start/dados/src/funcs/utils/cmdlimit.js:36](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/cmdlimit.js:36>)

Envio em start/dados/src/funcs/utils/cmdlimit.js:37 — `reply`:

````javascript
reply("🚫 Apenas o Dono e Subdonos podem ver os limites!")
````

Envio em start/dados/src/funcs/utils/cmdlimit.js:43 — `reply`:

````javascript
reply("📝 Nenhum comando com limite configurado!")
````

Envio em start/dados/src/funcs/utils/cmdlimit.js:63 — `reply`:

````javascript
reply(message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 39:
````javascript
limits = getCommandLimits()
````

Linha 46:
````javascript
message = "🚫 *COMANDOS LIMITADOS*\n\n"
````

Linha 49:
````javascript
limit = limits[cmdName]
````

Linha 51:
````javascript
message += `• *${prefix}${cmdName}*\n`
````

Linha 52:
````javascript
message += `  📊 Máx por usuário: ${limit.maxUses}\n`
````

Linha 53:
````javascript
message += `  ⏰ Período: ${limit.timeFrame}\n`
````

Linha 54:
````javascript
message += `  🎯 Sistema: Por usuário\n`
````

Linha 55:
````javascript
message += `  📅 Criado: ${new Date(limit.createdAt).toLocaleDateString('pt-BR')}\n\n`
````

Linha 58:
````javascript
message += "ℹ️ *Como funciona:*\n"
````

Linha 59:
````javascript
message += "• Cada usuário tem seu próprio limite\n"
````

Linha 60:
````javascript
message += "• Quando atinge o limite, deve aguardar o período\n"
````

Linha 61:
````javascript
message += "• O tempo reset é individual por usuário"
````


### Retorno de cmdLimitList — [start/dados/src/funcs/utils/cmdlimit.js:36](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/funcs/utils/cmdlimit.js:36>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função cmdLimitList:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:17587](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17587>) até linha 17597.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'cmdlimites':
      case 'cmdlimits':
      case 'listcmdlimites':
        try {
          const { cmdLimitList } = await import('./funcs/utils/cmdlimit.js');
          await cmdLimitList(nazu, from, q, reply, prefix, isOwnerOrSub);
        } catch (error) {
          console.error('Error in cmdlimites:', error);
          await reply('❌ Erro interno!');
        }
        break;
````

### Funções vinculadas

- [cmdLimitList — start/dados/src/funcs/utils/cmdlimit.js:36](../funcoes/F00854.md)
- [getCommandLimits — start/dados/src/utils/database.js:2969](../funcoes/F01345.md)
- [loadCommandLimits — start/dados/src/utils/database.js:2830](../funcoes/F01341.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`console.error`


# C0223 — !viewmsg

---
**Comando(s):** `!viewmsg`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:17601 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:17602 — `reply`:

````javascript
reply(`Use: ${prefix}viewmsg [on/off]`)
````

Envio em index.js:17611 — `reply`:

````javascript
reply('✅ Visualização de mensagens ativada!')
````

Envio em index.js:17615 — `reply`:

````javascript
reply('✅ Visualização de mensagens desativada!')
````

Envio em index.js:17617 — `reply`:

````javascript
reply('🤔 Use "on" para ativar ou "off" para desativar.')
````

Envio em index.js:17621 — `reply`:

````javascript
reply('😥 Ocorreu um erro ao alterar a visualização de mensagens.')
````



### Retorno de loadJsonFile — [start/dados/src/utils/helpers.js:521](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:521>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 532:
````javascript
return defaultValue;
````

Linha 541:
````javascript
return data;
````

Linha 544:
````javascript
return defaultValue;
````

Montagem dos retornos:

Linha 534:
````javascript
data = JSON.parse(fs.readFileSync(path, 'utf-8'))
````

### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17601: se (!isOwner)
17602: se (!q)
17608: se (q.toLowerCase() === 'on')
17612: se (q.toLowerCase() === 'off')
````
Barreiras locais de papel/contexto:

index.js:17601
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:17599](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17599>) até linha 17623.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'viewmsg':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          if (!q) return reply(`Use: ${prefix}viewmsg [on/off]`);
          const botStateFile = DATABASE_DIR + '/botState.json';
          let botState = loadJsonFile(botStateFile, {
            status: 'on',
            viewMessages: true
          });
          if (q.toLowerCase() === 'on') {
            botState.viewMessages = true;
            writeJsonFile(botStateFile, botState);
            await reply('✅ Visualização de mensagens ativada!');
          } else if (q.toLowerCase() === 'off') {
            botState.viewMessages = false;
            writeJsonFile(botStateFile, botState);
            await reply('✅ Visualização de mensagens desativada!');
          } else {
            return reply('🤔 Use "on" para ativar ou "off" para desativar.');
          }
        } catch (e) {
          console.error('Erro no comando viewmsg:', e);
          await reply('😥 Ocorreu um erro ao alterar a visualização de mensagens.');
        }
        break;
````

### Funções vinculadas

- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.toLowerCase`, `console.error`


# C0224 — !modoaluguel

---
**Comando(s):** `!modoaluguel`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:17625 — `reply`:

````javascript
reply("🚫 Apenas o Dono principal pode gerenciar o modo de aluguel!")
````

Envio em index.js:17630 — `reply`:

````javascript
reply("✅ Modo de aluguel global ATIVADO! O bot agora só responderá em grupos com aluguel ativo.")
````

Envio em index.js:17632 — `reply`:

````javascript
reply("❌ Erro ao ativar o modo de aluguel global.")
````

Envio em index.js:17636 — `reply`:

````javascript
reply("✅ Modo de aluguel global DESATIVADO! O bot responderá em todos os grupos permitidos.")
````

Envio em index.js:17638 — `reply`:

````javascript
reply("❌ Erro ao desativar o modo de aluguel global.")
````

Envio em index.js:17642 — `reply`:

````javascript
reply(`🤔 Uso: ${prefix}modoaluguel on|off\nStatus atual: ${currentStatus}`)
````

Envio em index.js:17646 — `reply`:

````javascript
reply("❌ Ocorreu um erro inesperado.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17641:
````javascript
currentStatus = isRentalModeActive() ? 'ATIVADO' : 'DESATIVADO'
````



### Retorno de setRentalMode — [start/dados/src/utils/database.js:1072](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1072>)

### Retorno de isRentalModeActive — [start/dados/src/utils/database.js:1067](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1067>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17625: se (!isOwner || isOwner && isSubOwner)
17628: se (action === 'on' || action === 'ativar')
17629: se (setRentalMode(true))
17634: se (action === 'off' || action === 'desativar')
17635: se (setRentalMode(false))
````
Barreiras locais de papel/contexto:

index.js:17625
````javascript
if (!isOwner || isOwner && isSubOwner) return reply("🚫 Apenas o Dono principal pode gerenciar o modo de aluguel!");
````

**Local:** [index.js:17624](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17624>) até linha 17648.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'modoaluguel':
        if (!isOwner || isOwner && isSubOwner) return reply("🚫 Apenas o Dono principal pode gerenciar o modo de aluguel!");
        try {
          const action = q.toLowerCase().trim();
          if (action === 'on' || action === 'ativar') {
            if (setRentalMode(true)) {
              await reply("✅ Modo de aluguel global ATIVADO! O bot agora só responderá em grupos com aluguel ativo.");
            } else {
              await reply("❌ Erro ao ativar o modo de aluguel global.");
            }
          } else if (action === 'off' || action === 'desativar') {
            if (setRentalMode(false)) {
              await reply("✅ Modo de aluguel global DESATIVADO! O bot responderá em todos os grupos permitidos.");
            } else {
              await reply("❌ Erro ao desativar o modo de aluguel global.");
            }
          } else {
            const currentStatus = isRentalModeActive() ? 'ATIVADO' : 'DESATIVADO';
            await reply(`🤔 Uso: ${prefix}modoaluguel on|off\nStatus atual: ${currentStatus}`);
          }
        } catch (e) {
          console.error("Erro no comando modoaluguel:", e);
          await reply("❌ Ocorreu um erro inesperado.");
        }
        break;
````

### Funções vinculadas

- [setRentalMode — start/dados/src/utils/database.js:1072](../funcoes/F01257.md)
- [isRentalModeActive — start/dados/src/utils/database.js:1067](../funcoes/F01256.md)
- [loadRentalData — start/dados/src/utils/database.js:1049](../funcoes/F01254.md)
- [saveRentalData — start/dados/src/utils/database.js:1056](../funcoes/F01255.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.toLowerCase().trim`, `q.toLowerCase`, `console.error`


# C0225 — !atualizar

---
**Comando(s):** `!atualizar` / `!update` / `!atualizarbot`

**Permissão:** Condicional — Jogador / Admin do grupo / Somente dono.

Há barreiras condicionais. As condições literais abaixo, incluindo subações, são a autoridade; não são equivalentes a uma única permissão.

**Resposta:**

Envio em index.js:17653 — `reply`:

````javascript
reply("🚫 Apenas o Dono principal pode atualizar o bot!")
````

Envio em index.js:17660 — `reply`:

````javascript
reply("❌ Script de atualização não encontrado!\n\n📂 Caminho esperado: dados/src/.scripts/update.js")
````

Envio em index.js:17697 — `reply`:

````javascript
reply(avisoMsg)
````

Envio em index.js:17701 — `reply`:

````javascript
reply("🚀 *INICIANDO ATUALIZAÇÃO...*\n\n⏸️ Pausando processamento de mensagens...")
````

Envio em index.js:17707 — `reply`:

````javascript
reply("✅ Processamento pausado com sucesso!\n\n🔄 Iniciando script de atualização...")
````

Envio em index.js:17744 — `reply`:

````javascript
reply(message)
````

Envio em index.js:17785 — `reply`:

````javascript
reply(`✅ *ATUALIZAÇÃO CONCLUÍDA COM SUCESSO!*

🎉 O bot foi atualizado para a versão mais recente!

🔄 Reiniciando automaticamente em 3 segundos...`)
````

Envio em index.js:17793 — `reply`:

````javascript
reply('🔄 Reiniciando agora...')
````

Envio em index.js:17802 — `reply`:

````javascript
reply(`❌ *ERRO NA ATUALIZAÇÃO!*

⚠️ O processo de atualização falhou com código: ${code}

🔧 *O que fazer:*
┃
┃ 1️⃣ Verifique sua conexão com a internet
┃ 2️⃣ Certifique-se de ter Git instalado
┃ 3️⃣ Tente novamente em alguns minutos
┃ 4️⃣ Se persistir, atualize manualmente:
┃    cd dados/src/.scripts
┃    node update.js
┃
┗━━━━━━━━━━━━━━━━━━━━━

📂 Backup foi preservado para segurança.`)
````

Envio em index.js:17830 — `reply`:

````javascript
reply("⏱️ Timeout na atualização (15min).\n\n❌ Processo cancelado por segurança.\n\n🔄 Retomando processamento de mensagens...")
````

Envio em index.js:17840 — `reply`:

````javascript
reply(`❌ Erro ao executar atualização: ${e.message}\n\n🔄 Retomando processamento de mensagens...`)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17665:
````javascript
avisoMsg = `⚠️ *ATENÇÃO - ATUALIZAÇÃO DO BOT* ⚠️

┏━━━━━━━━━━━━━━━━━━━━━
┃ 📢 *AVISOS IMPORTANTES:*
┣━━━━━━━━━━━━━━━━━━━━━
┃
┃ ⚠️ Edições manuais no código 
┃    serão *PERDIDAS*
┃
┃ ✅ Banco de dados será 
┃    *PRESERVADO*
┃
┃ ✅ Configurações (config.json)
┃    serão *MANTIDAS*
┃
┃ ✅ Mídias serão *PRESERVADAS*
┃
┃ 🔒 Backup automático será criado
┃
┃ ⏸️ Processamento de mensagens
┃    será *PAUSADO* durante update
┃
┣━━━━━━━━━━━━━━━━━━━━━
┃ 💡 *RECOMENDAÇÃO:*
┃ Faça um backup manual antes!
┣━━━━━━━━━━━━━━━━━━━━━
┃
┃ 📝 Para confirmar, use:
┃ ${prefix}atualizar sim
┃
┗━━━━━━━━━━━━━━━━━━━━━`
````

Linha 17719:
````javascript
messageQueue = []
````

Linha 17742:
````javascript
message = messageQueue.shift()
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### processMessageQueue — [index.js:17737](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17737>)

Envio em index.js:17744 — `reply`:

````javascript
reply(message)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17742:
````javascript
message = messageQueue.shift()
````


### Retorno de processMessageQueue — [index.js:17737](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17737>)

### Retorno de queueUpdate — [index.js:17754](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17754>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função processMessageQueue:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17653: se (!isOwner || isSubOwner)
17659: se (!fs.existsSync(updateScriptPath))
17664: se (!q || q.toLowerCase() !== 'sim')
17705: se (messageQueueModule.messageQueue && typeof messageQueueModule.messageQueue.pause === 'function')
17738: se (isProcessingQueue || messageQueue.length === 0)
17755: se (!messagesSent.has(trigger))
17770: se (output.includes(trigger))
17784: se (code === 0)
17820: se (messageQueueModule.messageQueue && typeof messageQueueModule.messageQueue.resume === 'function')
17828: se (!updateProcess.killed)
17832: se (messageQueueModule.messageQueue && typeof messageQueueModule.messageQueue.resume === 'function')
17845: se (messageQueueModule.messageQueue && typeof messageQueueModule.messageQueue.resume === 'function')
````
Valores/expressões de tempo, custo e recompensa:

````javascript
17745: setTimeout — intervalo: 1500
17792: setTimeout — intervalo: 3000
17796: setTimeout — intervalo: 1000
17827: setTimeout — intervalo: 15 * 60 * 1000
````
Barreiras locais de papel/contexto:

index.js:17653
````javascript
if (!isOwner || isSubOwner) return reply("🚫 Apenas o Dono principal pode atualizar o bot!");
````

**Local:** [index.js:17650](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17650>) até linha 17852.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'atualizar':
      case 'update':
      case 'atualizarbot':
        if (!isOwner || isSubOwner) return reply("🚫 Apenas o Dono principal pode atualizar o bot!");
        
        try {
          const updateScriptPath = pathz.join(__dirname, '.scripts', 'update.js');
          
          // Verifica se o script de atualização existe
          if (!fs.existsSync(updateScriptPath)) {
            return reply("❌ Script de atualização não encontrado!\n\n📂 Caminho esperado: dados/src/.scripts/update.js");
          }

          // Se não passou o parâmetro "sim", mostra o aviso
          if (!q || q.toLowerCase() !== 'sim') {
            const avisoMsg = `⚠️ *ATENÇÃO - ATUALIZAÇÃO DO BOT* ⚠️

┏━━━━━━━━━━━━━━━━━━━━━
┃ 📢 *AVISOS IMPORTANTES:*
┣━━━━━━━━━━━━━━━━━━━━━
┃
┃ ⚠️ Edições manuais no código 
┃    serão *PERDIDAS*
┃
┃ ✅ Banco de dados será 
┃    *PRESERVADO*
┃
┃ ✅ Configurações (config.json)
┃    serão *MANTIDAS*
┃
┃ ✅ Mídias serão *PRESERVADAS*
┃
┃ 🔒 Backup automático será criado
┃
┃ ⏸️ Processamento de mensagens
┃    será *PAUSADO* durante update
┃
┣━━━━━━━━━━━━━━━━━━━━━
┃ 💡 *RECOMENDAÇÃO:*
┃ Faça um backup manual antes!
┣━━━━━━━━━━━━━━━━━━━━━
┃
┃ 📝 Para confirmar, use:
┃ ${prefix}atualizar sim
┃
┗━━━━━━━━━━━━━━━━━━━━━`;
            
            return reply(avisoMsg);
          }

          // Confirmação recebida, iniciar atualização
          await reply("🚀 *INICIANDO ATUALIZAÇÃO...*\n\n⏸️ Pausando processamento de mensagens...");

          // Pausa o processamento de mensagens
          const messageQueueModule = await import('./connect.js');
          if (messageQueueModule.messageQueue && typeof messageQueueModule.messageQueue.pause === 'function') {
            messageQueueModule.messageQueue.pause();
            await reply("✅ Processamento pausado com sucesso!\n\n🔄 Iniciando script de atualização...");
          }

          // Cria o processo de atualização
          const updateProcess = spawn('node', [updateScriptPath], {
            cwd: pathz.join(__dirname, '..', '..'),
            stdio: ['ignore', 'pipe', 'pipe'],
            detached: false
          });

          let outputBuffer = '';
          const messagesSent = new Set(); // Rastreia mensagens já enviadas para evitar duplicatas
          const messageQueue = []; // Fila de mensagens pendentes
          let isProcessingQueue = false;

          // Mapeamento de triggers para mensagens
          const updateMessages = {
            'Verificando requisitos': '🔍 Verificando requisitos do sistema...',
            'Criando backup': '📁 Criando backup dos arquivos importantes...',
            'Backup salvo': '✅ Backup criado com sucesso!',
            'Baixando a versão': '📥 Baixando atualização do GitHub...',
            'Download concluído': '✅ Download concluído!\n\n🧹 Limpando arquivos antigos...',
            'Limpeza concluída': '✅ Limpeza concluída!\n\n🚀 Aplicando atualização...',
            'Atualização aplicada': '✅ Atualização aplicada!\n\n📂 Restaurando dados preservados...',
            'Backup restaurado': '✅ Dados restaurados!\n\n📦 Instalando dependências...',
            'Instalando dependências': '📦 Instalando/verificando dependências...\n⏳ Isso pode levar alguns minutos...',
            'Dependências instaladas': '✅ Dependências instaladas com sucesso!'
          };

          // Processa a fila de mensagens sequencialmente
          const processMessageQueue = async () => {
            if (isProcessingQueue || messageQueue.length === 0) return;
            
            isProcessingQueue = true;
            while (messageQueue.length > 0) {
              const message = messageQueue.shift();
              try {
                await reply(message);
                await new Promise(resolve => setTimeout(resolve, 1500)); // Delay entre mensagens
              } catch (e) {
                console.error('Erro ao enviar update:', e);
              }
            }
            isProcessingQueue = false;
          };

          // Adiciona mensagem à fila se não foi enviada ainda
          const queueUpdate = (trigger, message) => {
            if (!messagesSent.has(trigger)) {
              messagesSent.add(trigger);
              messageQueue.push(message);
              processMessageQueue();
            }
          };

          // Captura stdout
          updateProcess.stdout.on('data', async (data) => {
            const output = data.toString();
            console.log('UPDATE:', output);
            outputBuffer += output;

            // Verifica cada trigger e enfileira a mensagem correspondente
            for (const [trigger, message] of Object.entries(updateMessages)) {
              if (output.includes(trigger)) {
                queueUpdate(trigger, message);
              }
            }
          });

          // Captura stderr
          updateProcess.stderr.on('data', (data) => {
            const error = data.toString();
            console.error('UPDATE ERROR:', error);
          });

          // Quando o processo terminar
          updateProcess.on('close', async (code) => {
            if (code === 0) {
              await reply(`✅ *ATUALIZAÇÃO CONCLUÍDA COM SUCESSO!*

🎉 O bot foi atualizado para a versão mais recente!

🔄 Reiniciando automaticamente em 3 segundos...`);

              // Aguarda 3 segundos antes de reiniciar
              setTimeout(async () => {
                await reply('🔄 Reiniciando agora...');
                
                // Aguarda mais 1 segundo para garantir que a mensagem foi enviada
                setTimeout(() => {
                  console.log('[UPDATE] Reiniciando após atualização...');
                  process.exit(0); // Exit code 0 indica sucesso, o gerenciador de processos deve reiniciar
                }, 1000);
              }, 3000);
            } else {
              await reply(`❌ *ERRO NA ATUALIZAÇÃO!*

⚠️ O processo de atualização falhou com código: ${code}

🔧 *O que fazer:*
┃
┃ 1️⃣ Verifique sua conexão com a internet
┃ 2️⃣ Certifique-se de ter Git instalado
┃ 3️⃣ Tente novamente em alguns minutos
┃ 4️⃣ Se persistir, atualize manualmente:
┃    cd dados/src/.scripts
┃    node update.js
┃
┗━━━━━━━━━━━━━━━━━━━━━

📂 Backup foi preservado para segurança.`);

              // Retoma o processamento de mensagens
              if (messageQueueModule.messageQueue && typeof messageQueueModule.messageQueue.resume === 'function') {
                messageQueueModule.messageQueue.resume();
              }
            }
          });

          // Timeout de segurança (15 minutos)
          setTimeout(async () => {
            if (!updateProcess.killed) {
              updateProcess.kill();
              await reply("⏱️ Timeout na atualização (15min).\n\n❌ Processo cancelado por segurança.\n\n🔄 Retomando processamento de mensagens...");
              
              if (messageQueueModule.messageQueue && typeof messageQueueModule.messageQueue.resume === 'function') {
                messageQueueModule.messageQueue.resume();
              }
            }
          }, 15 * 60 * 1000); // 15 minutos

        } catch (e) {
          console.error("Erro no comando atualizar:", e);
          await reply(`❌ Erro ao executar atualização: ${e.message}\n\n🔄 Retomando processamento de mensagens...`);
          
          // Garante retomar o processamento em caso de erro
          try {
            const messageQueueModule = await import('./connect.js');
            if (messageQueueModule.messageQueue && typeof messageQueueModule.messageQueue.resume === 'function') {
              messageQueueModule.messageQueue.resume();
            }
          } catch (resumeError) {
            console.error('Erro ao retomar processamento:', resumeError);
          }
        }
        break;
````

### Funções vinculadas

- [processMessageQueue — index.js:17737](../funcoes/F00111.md)
- [queueUpdate — index.js:17754](../funcoes/F00112.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`pathz.join`, `fs.existsSync`, `q.toLowerCase`, `messageQueueModule.messageQueue.pause`, `spawn`, `messageQueue.shift`, `setTimeout`, `console.error`, `messagesSent.has`, `messagesSent.add`, `messageQueue.push`, `updateProcess.stdout.on`, `data.toString`, `console.log`, `Object.entries`, `output.includes`, `updateProcess.stderr.on`, `updateProcess.on`, `process.exit`, `messageQueueModule.messageQueue.resume`, `updateProcess.kill`


# C0226 — !reiniciar

---
**Comando(s):** `!reiniciar` / `!restart` / `!reboot`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode reiniciar o bot!");
````


**Resposta:**

Envio em index.js:17857 — `reply`:

````javascript
reply("🚫 Apenas o Dono principal pode reiniciar o bot!")
````

Envio em index.js:17859 — `reply`:

````javascript
reply(`🔄 *REINICIANDO O BOT...*

⏸️ Pausando processamento de mensagens...
🔄 O bot voltará online em alguns segundos!`)
````

Envio em index.js:17877 — `reply`:

````javascript
reply(`❌ Erro ao tentar reiniciar: ${e.message}`)
````



**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17857: se (!isOwner)
17866: se (messageQueueModule.messageQueue && typeof messageQueueModule.messageQueue.pause === 'function')
````
Valores/expressões de tempo, custo e recompensa:

````javascript
17871: setTimeout — intervalo: 2000
````
Barreiras locais de papel/contexto:

index.js:17857
````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode reiniciar o bot!");
````

**Local:** [index.js:17854](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17854>) até linha 17879.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'reiniciar':
      case 'restart':
      case 'reboot':
        if (!isOwner) return reply("🚫 Apenas o Dono principal pode reiniciar o bot!");
        
        reply(`🔄 *REINICIANDO O BOT...*

⏸️ Pausando processamento de mensagens...
🔄 O bot voltará online em alguns segundos!`).then(() => {
          // Pausa o processamento de mensagens
          return import('./connect.js');
        }).then((messageQueueModule) => {
          if (messageQueueModule.messageQueue && typeof messageQueueModule.messageQueue.pause === 'function') {
            messageQueueModule.messageQueue.pause();
          }

          // Aguarda 2 segundos para garantir que a mensagem foi enviada
          setTimeout(() => {
            console.log('[RESTART] Reiniciando bot via comando...');
            process.exit(0); // Exit code 0 indica reinício intencional
          }, 2000);
        }).catch((e) => {
          console.error("Erro no comando reiniciar:", e);
          reply(`❌ Erro ao tentar reiniciar: ${e.message}`);
        });
        break;
````

### Funções vinculadas

Nenhuma função local resolvida pelo analisador.

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`reply(`🔄 *REINICIANDO O BOT...*

⏸️ Pausando processamento de mensagens...
🔄 O bot voltará online em alguns segundos!`).then(() => {
          // Pausa o processamento de mensagens
          return import('./connect.js');
        }).then((messageQueueModule) => {
          if (messageQueueModule.messageQueue && typeof messageQueueModule.messageQueue.pause === 'function') {
            messageQueueModule.messageQueue.pause();
          }

          // Aguarda 2 segundos para garantir que a mensagem foi enviada
          setTimeout(() => {
            console.log('[RESTART] Reiniciando bot via comando...');
            process.exit(0); // Exit code 0 indica reinício intencional
          }, 2000);
        }).catch`, `reply(`🔄 *REINICIANDO O BOT...*

⏸️ Pausando processamento de mensagens...
🔄 O bot voltará online em alguns segundos!`).then(() => {
          // Pausa o processamento de mensagens
          return import('./connect.js');
        }).then`, `reply(`🔄 *REINICIANDO O BOT...*

⏸️ Pausando processamento de mensagens...
🔄 O bot voltará online em alguns segundos!`).then`, `messageQueueModule.messageQueue.pause`, `setTimeout`, `console.log`, `process.exit`, `console.error`


# C0227 — !listaralugueis

---
**Comando(s):** `!listaralugueis` / `!aluguelist` / `!listaluguel` / `!listaaluguel`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:17886 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:17932 — `reply`:

````javascript
reply(message)
````

Envio em index.js:17935 — `reply`:

````javascript
reply("Ocorreu um erro ao listar os aluguéis 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17887:
````javascript
rentalData = loadRentalData()
````

Linha 17888:
````javascript
globalMode = rentalData.globalMode ? '🟢 Ativo' : '🔴 Desativado'
````

Linha 17889:
````javascript
groupRentals = rentalData.groups || {}
````

Linha 17890:
````javascript
groupCount = Object.keys(groupRentals).length
````

Linha 17892:
````javascript
message = `╭───「 *Lista de Aluguéis* 」───╮\n│ 🌍 *Modo Aluguel Global*: ${globalMode}\n│ 📊 *Total de Grupos*: ${groupCount}\n╰────────────────╯\n`
````

Linha 17895:
````javascript
message += '📪 Nenhum grupo com aluguel registrado.'
````

Linha 17898:
````javascript
message += '📋 *Grupos com Aluguel*:\n\n'
````

Linha 17899:
````javascript
index = 1
````

Linha 17901:
````javascript
groupMetadata = await getCachedGroupMetadata(groupId).catch(() => ({
                subject: 'Desconhecido'
              }))
````

Linha 17904:
````javascript
groupName = groupMetadata.subject || 'Sem Nome'
````

Linha 17905:
````javascript
status = 'Expirado'
````

Linha 17908:
````javascript
status = 'Permanente'
````

Linha 17911:
````javascript
status = 'Ativo'
````

Linha 17915:
````javascript
expires = info.expiresAt === 'permanent' ? '∞ Permanente' : info.expiresAt ? new Date(info.expiresAt).toLocaleString('pt-BR', {
                timeZone: 'America/Sao_Paulo'
              }) : 'N/A'
````

Linha 17919:
````javascript
message += `🔹 *${index}. ${groupName}*\n`
````

Linha 17921:
````javascript
message += `  - *Status*: ${status}\n`
````

Linha 17923:
````javascript
message += `  - *Expira em*: ${expires}\n\n`
````

Linha 17929:
````javascript
message += '📪 Nenhum grupo encontrado com esse filtro.'
````



### Retorno de loadRentalData — [start/dados/src/utils/database.js:1049](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1049>)

### Retorno de getCachedGroupMetadata — [index.js:1088](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1088>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1094:
````javascript
return cached;
````

Linha 1099:
````javascript
return freshData;
````

Montagem dos retornos:

Linha 1090:
````javascript
optimizer = await initializePerformanceOptimizer()
````

Linha 1092:
````javascript
cached = await optimizer.modules.cacheManager.getIndexGroupMeta(groupId)
````

Linha 1097:
````javascript
freshData = await nazu.groupMetadata(groupId).catch(() => ({}))
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17886: se (!isOwner)
17893: se (groupCount === 0)
17906: se (info.expiresAt === 'permanent')
17909: se (new Date(info.expiresAt) > new Date())
17914: se (!shouldInclude)
17926: se (index === 1)
````
Barreiras locais de papel/contexto:

index.js:17886
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:17881](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17881>) até linha 17937.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listaralugueis':
      case 'aluguelist':
      case 'listaluguel':
      case 'listaaluguel':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          const rentalData = loadRentalData();
          const globalMode = rentalData.globalMode ? '🟢 Ativo' : '🔴 Desativado';
          const groupRentals = rentalData.groups || {};
          const groupCount = Object.keys(groupRentals).length;
          const filtro = args[0]?.toLowerCase();
          let message = `╭───「 *Lista de Aluguéis* 」───╮\n│ 🌍 *Modo Aluguel Global*: ${globalMode}\n│ 📊 *Total de Grupos*: ${groupCount}\n╰────────────────╯\n`;
          if (groupCount === 0) {
            
            message += '📪 Nenhum grupo com aluguel registrado.';
          } else {
            
            message += '📋 *Grupos com Aluguel*:\n\n';
            let index = 1;
            for (const [groupId, info] of Object.entries(groupRentals)) {
              const groupMetadata = await getCachedGroupMetadata(groupId).catch(() => ({
                subject: 'Desconhecido'
              }));
              const groupName = groupMetadata.subject || 'Sem Nome';
              let status = 'Expirado';
              if (info.expiresAt === 'permanent') {
                
                status = 'Permanente';
              } else if (new Date(info.expiresAt) > new Date()) {
                
                status = 'Ativo';
              }
              const shouldInclude = !filtro || filtro === 'ven' && status === 'Expirado' || filtro === 'atv' && status === 'Ativo' || filtro === 'perm' && status === 'Permanente';
              if (!shouldInclude) continue;
              const expires = info.expiresAt === 'permanent' ? '∞ Permanente' : info.expiresAt ? new Date(info.expiresAt).toLocaleString('pt-BR', {
                timeZone: 'America/Sao_Paulo'
              }) : 'N/A';
              
              message += `🔹 *${index}. ${groupName}*\n`;
              
              message += `  - *Status*: ${status}\n`;
              
              message += `  - *Expira em*: ${expires}\n\n`;
              index++;
            }
            if (index === 1) {
              
              
              message += '📪 Nenhum grupo encontrado com esse filtro.';
            }
          }
          await reply(message);
        } catch (e) {
          console.error('Erro no comando listaluguel:', e);
          await reply("Ocorreu um erro ao listar os aluguéis 💔");
        }
        break;
````

### Funções vinculadas

- [loadRentalData — start/dados/src/utils/database.js:1049](../funcoes/F01254.md)
- [getCachedGroupMetadata — index.js:1088](../funcoes/F00031.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [initializePerformanceOptimizer — index.js:851](../funcoes/F00021.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Object.keys`, `args[0]?.toLowerCase`, `Object.entries`, `getCachedGroupMetadata(groupId).catch`, `new Date(info.expiresAt).toLocaleString`, `console.error`


# C0228 — !leveling

---
**Comando(s):** `!leveling`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando.");
````


**Resposta:**

Envio em index.js:17939 — `reply`:

````javascript
reply("Este comando só funciona em grupos.")
````

Envio em index.js:17940 — `reply`:

````javascript
reply("Apenas administradores podem usar este comando.")
````

Envio em index.js:17947 — `reply`:

````javascript
reply(`🎚️ Sistema de leveling ${groupData.levelingEnabled ? 'ativado' : 'desativado'}!`)
````



### Retorno de writeJsonFile — [index.js:562](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:562>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17939: se (!isGroup)
17940: se (!isGroupAdmin)
17944: se (isGroup)
````
Barreiras locais de papel/contexto:

index.js:17939
````javascript
if (!isGroup) return reply("Este comando só funciona em grupos.");
````

index.js:17940
````javascript
if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando.");
````

**Local:** [index.js:17938](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17938>) até linha 17948.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'leveling':
        if (!isGroup) return reply("Este comando só funciona em grupos.");
        if (!isGroupAdmin) return reply("Apenas administradores podem usar este comando.");
        groupData.levelingEnabled = !groupData.levelingEnabled;
    writeJsonFile(groupFile, groupData);
  // Otimização: Invalida cache quando groupData é salvo
  if (isGroup) {
    optimizer.invalidateGroup(from);
  }
        await reply(`🎚️ Sistema de leveling ${groupData.levelingEnabled ? 'ativado' : 'desativado'}!`);
        break;
````

### Funções vinculadas

- [writeJsonFile — index.js:562](../funcoes/F00011.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`optimizer.invalidateGroup`


# C0229 — !level

---
**Comando(s):** `!level`

**Permissão:** Jogador (sem barreira de papel no bloco).

Classificação do bloco, sujeita aos filtros globais e às funções chamadas. Ver evidências e dependências; não significa acesso irrestrito.

**Resposta:**

Envio em index.js:17984 — `reply`:

````javascript
reply(levelText)
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17950:
````javascript
levelingDataLevel = loadLevelingSafe()
````

Linha 17951:
````javascript
userDataLevel = getLevelingUser(levelingDataLevel, sender)
````

Linha 17952:
````javascript
nextLevelXp = calculateNextLevelXp(userDataLevel.level || 1)
````

Linha 17953:
````javascript
xpToNextLevel = nextLevelXp - (userDataLevel.xp || 0)
````

Linha 17954:
````javascript
percentProgress = Math.floor(((userDataLevel.xp || 0) / nextLevelXp) * 100)
````

Linha 17955:
````javascript
progressBar = '█'.repeat(Math.floor(percentProgress / 10)) + '░'.repeat(10 - Math.floor(percentProgress / 10))
````

Linha 17957:
````javascript
levelText = `╭━━━⊱ 📊 *STATUS DE NÍVEL* ⊱━━━╮\n`
````

Linha 17958:
````javascript
levelText += `│\n`
````

Linha 17959:
````javascript
levelText += `│ 👤 *Jogador:* ${pushname}\n`
````

Linha 17960:
````javascript
levelText += `│\n`
````

Linha 17961:
````javascript
levelText += `├─────────────────────\n`
````

Linha 17962:
````javascript
levelText += `│\n`
````

Linha 17963:
````javascript
levelText += `│ 🏅 *Nível Atual:* ${userDataLevel.level}\n`
````

Linha 17964:
````javascript
levelText += `│ 🎖️ *Patente:* ${userDataLevel.patent}\n`
````

Linha 17965:
````javascript
levelText += `│\n`
````

Linha 17966:
````javascript
levelText += `├─────────────────────\n`
````

Linha 17967:
````javascript
levelText += `│\n`
````

Linha 17968:
````javascript
levelText += `│ ✨ *Experiência:*\n`
````

Linha 17969:
````javascript
levelText += `│ └─ ${userDataLevel.xp} / ${nextLevelXp} XP\n`
````

Linha 17970:
````javascript
levelText += `│\n`
````

Linha 17971:
````javascript
levelText += `│ 📈 *Progresso:*\n`
````

Linha 17972:
````javascript
levelText += `│ └─ [${progressBar}] ${percentProgress}%\n`
````

Linha 17973:
````javascript
levelText += `│\n`
````

Linha 17974:
````javascript
levelText += `│ 🎯 *Falta:* ${xpToNextLevel} XP\n`
````

Linha 17975:
````javascript
levelText += `│\n`
````

Linha 17976:
````javascript
levelText += `├─────────────────────\n`
````

Linha 17977:
````javascript
levelText += `│\n`
````

Linha 17978:
````javascript
levelText += `│ 💬 *Mensagens:* ${userDataLevel.messages || 0}\n`
````

Linha 17979:
````javascript
levelText += `│ ⚡ *Comandos:* ${userDataLevel.commands || 0}\n`
````

Linha 17980:
````javascript
levelText += `│\n`
````

Linha 17981:
````javascript
levelText += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 17982:
````javascript
levelText += `💡 Continue ativo para ganhar XP!`
````



### Retorno de loadLevelingSafe — [start/dados/src/utils/database.js:2165](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2165>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2172:
````javascript
return { ...DEFAULT_LEVELING_STRUCTURE };
````

Linha 2195:
````javascript
return data;
````

Linha 2198:
````javascript
return { ...DEFAULT_LEVELING_STRUCTURE };
````

Montagem dos retornos:

Linha 2167:
````javascript
data = loadJsonFileSafe(LEVELING_FILE, DEFAULT_LEVELING_STRUCTURE, DEFAULT_LEVELING_STRUCTURE)
````

### Retorno de getLevelingUser — [start/dados/src/utils/database.js:2226](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2226>)

### Retorno de calculateNextLevelXp — [start/dados/src/utils/database.js:1377](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1377>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).


**Local:** [index.js:17949](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17949>) até linha 17985.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'level':
        const levelingDataLevel = loadLevelingSafe();
        const userDataLevel = getLevelingUser(levelingDataLevel, sender);
        const nextLevelXp = calculateNextLevelXp(userDataLevel.level || 1);
        const xpToNextLevel = nextLevelXp - (userDataLevel.xp || 0);
        const percentProgress = Math.floor(((userDataLevel.xp || 0) / nextLevelXp) * 100);
        const progressBar = '█'.repeat(Math.floor(percentProgress / 10)) + '░'.repeat(10 - Math.floor(percentProgress / 10));
        
        let levelText = `╭━━━⊱ 📊 *STATUS DE NÍVEL* ⊱━━━╮\n`;
        levelText += `│\n`;
        levelText += `│ 👤 *Jogador:* ${pushname}\n`;
        levelText += `│\n`;
        levelText += `├─────────────────────\n`;
        levelText += `│\n`;
        levelText += `│ 🏅 *Nível Atual:* ${userDataLevel.level}\n`;
        levelText += `│ 🎖️ *Patente:* ${userDataLevel.patent}\n`;
        levelText += `│\n`;
        levelText += `├─────────────────────\n`;
        levelText += `│\n`;
        levelText += `│ ✨ *Experiência:*\n`;
        levelText += `│ └─ ${userDataLevel.xp} / ${nextLevelXp} XP\n`;
        levelText += `│\n`;
        levelText += `│ 📈 *Progresso:*\n`;
        levelText += `│ └─ [${progressBar}] ${percentProgress}%\n`;
        levelText += `│\n`;
        levelText += `│ 🎯 *Falta:* ${xpToNextLevel} XP\n`;
        levelText += `│\n`;
        levelText += `├─────────────────────\n`;
        levelText += `│\n`;
        levelText += `│ 💬 *Mensagens:* ${userDataLevel.messages || 0}\n`;
        levelText += `│ ⚡ *Comandos:* ${userDataLevel.commands || 0}\n`;
        levelText += `│\n`;
        levelText += `╰━━━━━━━━━━━━━━━━━━━━╯\n\n`;
        levelText += `💡 Continue ativo para ganhar XP!`;
        
        await reply(levelText);
        break;
````

### Funções vinculadas

- [loadLevelingSafe — start/dados/src/utils/database.js:2165](../funcoes/F01307.md)
- [getLevelingUser — start/dados/src/utils/database.js:2226](../funcoes/F01309.md)
- [calculateNextLevelXp — start/dados/src/utils/database.js:1377](../funcoes/F01269.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [validateLevelingUser — start/dados/src/utils/helpers.js:869](../funcoes/F01416.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Math.floor`, `'█'.repeat`, `'░'.repeat`


# C0230 — !addxp

---
**Comando(s):** `!addxp`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Apenas o dono pode usar este comando.");
````


**Resposta:**

Envio em index.js:17987 — `reply`:

````javascript
reply("Apenas o dono pode usar este comando.")
````

Envio em index.js:17988 — `reply`:

````javascript
reply("Marque um usuário e especifique a quantidade de XP.")
````

Envio em index.js:17990 — `reply`:

````javascript
reply("Quantidade de XP inválida.")
````

Envio em index.js:17996 — `reply`:

````javascript
reply(`✅ Adicionado ${xpToAdd} XP para @${getUserName(menc_os2)}`, {
          mentions: [menc_os2]
        })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 17989:
````javascript
xpToAdd = parseInt(q)
````


### Envios nas funções alcançadas estaticamente

Os ramos e parâmetros continuam condicionais. Funções compartilhadas podem atender mais de uma subação; não são uma transcrição de uma única execução.

#### checkLevelUp — [start/dados/src/utils/database.js:2253](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2253>)

Envio em start/dados/src/utils/database.js:2285 — `sendMessage`:

````javascript
nazu.sendMessage(from, {
          text: levelUpText,
          mentions: [userId]
        })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 2273:
````javascript
levelUpText = `╭━━━⊱ ⭐ *LEVEL UP!* ⭐ ⊱━━━╮\n`
````

Linha 2274:
````javascript
levelUpText += `│\n`
````

Linha 2275:
````javascript
levelUpText += `│ 👤 @${getUserName(userId)}\n`
````

Linha 2276:
````javascript
levelUpText += `│\n`
````

Linha 2277:
````javascript
levelUpText += `│ 📊 *Nível Atual:* ${userData.level}\n`
````

Linha 2278:
````javascript
levelUpText += `│ ✨ *XP:* ${userData.xp}/${calculateNextLevelXp(userData.level)}\n`
````

Linha 2279:
````javascript
levelUpText += `│ 🎖️ *Patente:* ${userData.patent}\n`
````

Linha 2280:
````javascript
levelUpText += `│\n`
````

Linha 2281:
````javascript
levelUpText += `╰━━━━━━━━━━━━━━━━━━━━━━╯\n`
````

Linha 2282:
````javascript
levelUpText += `\n🎊 *Parabéns pelo progresso!* 🎊`
````


### Retorno de loadLevelingSafe — [start/dados/src/utils/database.js:2165](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2165>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2172:
````javascript
return { ...DEFAULT_LEVELING_STRUCTURE };
````

Linha 2195:
````javascript
return data;
````

Linha 2198:
````javascript
return { ...DEFAULT_LEVELING_STRUCTURE };
````

Montagem dos retornos:

Linha 2167:
````javascript
data = loadJsonFileSafe(LEVELING_FILE, DEFAULT_LEVELING_STRUCTURE, DEFAULT_LEVELING_STRUCTURE)
````

### Retorno de getLevelingUser — [start/dados/src/utils/database.js:2226](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2226>)

### Retorno de checkLevelUp — [start/dados/src/utils/database.js:2253](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2253>)

### Retorno de saveLevelingSafe — [start/dados/src/utils/database.js:2205](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2205>)

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

Função checkLevelUp:

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
17987: se (!isOwner)
17988: se (!menc_os2 || !q)
17990: se (isNaN(xpToAdd))
````
Barreiras locais de papel/contexto:

index.js:17987
````javascript
if (!isOwner) return reply("Apenas o dono pode usar este comando.");
````

**Local:** [index.js:17986](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:17986>) até linha 17999.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addxp':
        if (!isOwner) return reply("Apenas o dono pode usar este comando.");
        if (!menc_os2 || !q) return reply("Marque um usuário e especifique a quantidade de XP.");
        const xpToAdd = parseInt(q);
        if (isNaN(xpToAdd)) return reply("Quantidade de XP inválida.");
        const levelingDataAdd = loadLevelingSafe();
        const userDataAdd = getLevelingUser(levelingDataAdd, menc_os2);
        userDataAdd.xp = (userDataAdd.xp || 0) + xpToAdd;
        checkLevelUp(menc_os2, userDataAdd, levelingDataAdd, nazu, from);
        saveLevelingSafe(levelingDataAdd);
        await reply(`✅ Adicionado ${xpToAdd} XP para @${getUserName(menc_os2)}`, {
          mentions: [menc_os2]
        });
        break;
````

### Funções vinculadas

- [loadLevelingSafe — start/dados/src/utils/database.js:2165](../funcoes/F01307.md)
- [getLevelingUser — start/dados/src/utils/database.js:2226](../funcoes/F01309.md)
- [checkLevelUp — start/dados/src/utils/database.js:2253](../funcoes/F01310.md)
- [saveLevelingSafe — start/dados/src/utils/database.js:2205](../funcoes/F01308.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [validateLevelingUser — start/dados/src/utils/helpers.js:869](../funcoes/F01416.md)
- [calculateNextLevelXp — start/dados/src/utils/database.js:1377](../funcoes/F01269.md)
- [getPatent — start/dados/src/utils/database.js:1381](../funcoes/F01270.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parseInt`, `isNaN`


# C0231 — !delxp

---
**Comando(s):** `!delxp`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Apenas o dono pode usar este comando.");
````


**Resposta:**

Envio em index.js:18001 — `reply`:

````javascript
reply("Apenas o dono pode usar este comando.")
````

Envio em index.js:18002 — `reply`:

````javascript
reply("Marque um usuário e especifique a quantidade de XP.")
````

Envio em index.js:18004 — `reply`:

````javascript
reply("Quantidade de XP inválida.")
````

Envio em index.js:18010 — `reply`:

````javascript
reply(`✅ Removido ${xpToRemove} XP de @${getUserName(menc_os2)}`, {
          mentions: [menc_os2]
        })
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18003:
````javascript
xpToRemove = parseInt(q)
````



### Retorno de loadLevelingSafe — [start/dados/src/utils/database.js:2165](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2165>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2172:
````javascript
return { ...DEFAULT_LEVELING_STRUCTURE };
````

Linha 2195:
````javascript
return data;
````

Linha 2198:
````javascript
return { ...DEFAULT_LEVELING_STRUCTURE };
````

Montagem dos retornos:

Linha 2167:
````javascript
data = loadJsonFileSafe(LEVELING_FILE, DEFAULT_LEVELING_STRUCTURE, DEFAULT_LEVELING_STRUCTURE)
````

### Retorno de getLevelingUser — [start/dados/src/utils/database.js:2226](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2226>)

### Retorno de checkLevelDown — [start/dados/src/utils/database.js:2296](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2296>)

### Retorno de saveLevelingSafe — [start/dados/src/utils/database.js:2205](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2205>)

### Retorno de getUserName — [start/dados/src/utils/helpers.js:451](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:451>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 452:
````javascript
return 'unknown';
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18001: se (!isOwner)
18002: se (!menc_os2 || !q)
18004: se (isNaN(xpToRemove))
````
Barreiras locais de papel/contexto:

index.js:18001
````javascript
if (!isOwner) return reply("Apenas o dono pode usar este comando.");
````

**Local:** [index.js:18000](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18000>) até linha 18013.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'delxp':
        if (!isOwner) return reply("Apenas o dono pode usar este comando.");
        if (!menc_os2 || !q) return reply("Marque um usuário e especifique a quantidade de XP.");
        const xpToRemove = parseInt(q);
        if (isNaN(xpToRemove)) return reply("Quantidade de XP inválida.");
        const levelingDataDel = loadLevelingSafe();
        const userDataDel = getLevelingUser(levelingDataDel, menc_os2);
        userDataDel.xp = Math.max(0, (userDataDel.xp || 0) - xpToRemove);
        checkLevelDown(menc_os2, userDataDel, levelingDataDel);
        saveLevelingSafe(levelingDataDel);
        await reply(`✅ Removido ${xpToRemove} XP de @${getUserName(menc_os2)}`, {
          mentions: [menc_os2]
        });
        break;
````

### Funções vinculadas

- [loadLevelingSafe — start/dados/src/utils/database.js:2165](../funcoes/F01307.md)
- [getLevelingUser — start/dados/src/utils/database.js:2226](../funcoes/F01309.md)
- [checkLevelDown — start/dados/src/utils/database.js:2296](../funcoes/F01311.md)
- [saveLevelingSafe — start/dados/src/utils/database.js:2205](../funcoes/F01308.md)
- [getUserName — start/dados/src/utils/helpers.js:451](../funcoes/F01402.md)
- [loadJsonFileSafe — start/dados/src/utils/helpers.js:716](../funcoes/F01414.md)
- [validateLevelingUser — start/dados/src/utils/helpers.js:869](../funcoes/F01416.md)
- [calculateNextLevelXp — start/dados/src/utils/database.js:1377](../funcoes/F01269.md)
- [getPatent — start/dados/src/utils/database.js:1381](../funcoes/F01270.md)
- [saveJsonFileSafe — start/dados/src/utils/helpers.js:796](../funcoes/F01415.md)
- [ensureJsonFileExists — start/dados/src/utils/helpers.js:503](../funcoes/F01407.md)
- [sanitizeJsonString — start/dados/src/utils/helpers.js:645](../funcoes/F01412.md)
- [recoverFromBackup — start/dados/src/utils/helpers.js:613](../funcoes/F01411.md)
- [validateAndRepairData — start/dados/src/utils/helpers.js:666](../funcoes/F01413.md)
- [createBackup — start/dados/src/utils/helpers.js:576](../funcoes/F01410.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`parseInt`, `isNaN`, `Math.max`


# C0232 — !dayfree

---
**Comando(s):** `!dayfree`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply('❌ Este comando é exclusivo para o dono ou subdonos.');
````


**Resposta:**

Envio em index.js:18017 — `reply`:

````javascript
reply('❌ Este comando é exclusivo para o dono ou subdonos.')
````

Envio em index.js:18018 — `reply`:

````javascript
reply(`Uso: ${prefix}${command} <dias> [motivo opcional]\nEx: ${prefix}adddiasaluguel 7 Manutenção compensatória`)
````

Envio em index.js:18021 — `reply`:

````javascript
reply('O primeiro argumento deve ser um número positivo de dias.')
````

Envio em index.js:18025 — `reply`:

````javascript
reply('Não há grupos com aluguel configurado.')
````

Envio em index.js:18037 — `sendMessage`:

````javascript
nazu.sendMessage(groupId, {
                  text: msg
                })
````

Envio em index.js:18050 — `reply`:

````javascript
reply(summary)
````

Envio em index.js:18053 — `reply`:

````javascript
reply('Ocorreu um erro ao estender aluguel em todos os grupos.')
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18019:
````javascript
parts = q.split(' ')
````

Linha 18020:
````javascript
extraDays = parseInt(parts[0])
````

Linha 18022:
````javascript
motivo = parts.slice(1).join(' ') || 'Não especificado'
````

Linha 18023:
````javascript
rentalData = loadRentalData()
````

Linha 18026:
````javascript
successCount = 0
````

Linha 18027:
````javascript
failCount = 0
````

Linha 18028:
````javascript
summary = `📊 Resumo da extensão de aluguel:\n\n`
````

Linha 18030:
````javascript
extendResult = extendGroupRental(groupId, extraDays)
````

Linha 18033:
````javascript
summary += `✅ ${groupId}: ${extendResult.message}\n`
````

Linha 18035:
````javascript
groupMeta = await getCachedGroupMetadata(groupId)
````

Linha 18036:
````javascript
msg = `🎉 Atenção, ${groupMeta.subject}! Adicionados ${extraDays} dias extras de aluguel.\nNova expiração: ${new Date(rentalData.groups[groupId].expiresAt).toLocaleDateString('pt-BR')}.\nMotivo: ${motivo}`
````

Linha 18042:
````javascript
summary += `   ⚠️ Falha ao avisar no grupo.\n`
````

Linha 18046:
````javascript
summary += `❌ ${groupId}: ${extendResult.message}\n`
````

Linha 18049:
````javascript
summary += `\nTotal: ${successCount} sucessos | ${failCount} falhas`
````



### Retorno de loadRentalData — [start/dados/src/utils/database.js:1049](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1049>)

### Retorno de extendGroupRental — [start/dados/src/utils/database.js:1296](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1296>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1298:
````javascript
return {
      success: false,
      message: 'ID de grupo inválido.'
    };
````

Linha 1304:
````javascript
return {
      success: false,
      message: 'Número de dias extras inválido. Deve ser um número positivo.'
    };
````

Linha 1312:
````javascript
return {
      success: false,
      message: 'Este grupo não possui aluguel configurado.'
    };
````

Linha 1319:
````javascript
return {
      success: false,
      message: 'Aluguel já é permanente, não é possível estender.'
    };
````

Linha 1336:
````javascript
return {
      success: true,
      message: `Aluguel estendido por ${extraDays} dias. Nova expiração: ${new Date(newExpiresAt).toLocaleDateString('pt-BR')}.`
    };
````

Linha 1341:
````javascript
return {
      success: false,
      message: 'Erro ao salvar as informações de aluguel estendido.'
    };
````

Montagem dos retornos:

Linha 1309:
````javascript
rentalData = loadRentalData()
````

Linha 1310:
````javascript
groupInfo = rentalData.groups[groupId]
````

Linha 1317:
````javascript
newExpiresAt = null
````

Linha 1324:
````javascript
currentExpires = new Date(groupInfo.expiresAt)
````

Linha 1327:
````javascript
newExpiration = new Date()
````

Linha 1329:
````javascript
newExpiresAt = newExpiration.toISOString()
````

Linha 1332:
````javascript
newExpiresAt = currentExpires.toISOString()
````

### Retorno de getCachedGroupMetadata — [index.js:1088](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1088>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1094:
````javascript
return cached;
````

Linha 1099:
````javascript
return freshData;
````

Montagem dos retornos:

Linha 1090:
````javascript
optimizer = await initializePerformanceOptimizer()
````

Linha 1092:
````javascript
cached = await optimizer.modules.cacheManager.getIndexGroupMeta(groupId)
````

Linha 1097:
````javascript
freshData = await nazu.groupMetadata(groupId).catch(() => ({}))
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18017: se (!isOwner)
18018: se (!q)
18021: se (isNaN(extraDays) || extraDays <= 0)
18025: se (groupIds.length === 0)
18031: se (extendResult.success)
````
Barreiras locais de papel/contexto:

index.js:18017
````javascript
if (!isOwner) return reply('❌ Este comando é exclusivo para o dono ou subdonos.');
````

**Local:** [index.js:18015](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18015>) até linha 18055.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'dayfree':
        try {
          if (!isOwner) return reply('❌ Este comando é exclusivo para o dono ou subdonos.');
          if (!q) return reply(`Uso: ${prefix}${command} <dias> [motivo opcional]\nEx: ${prefix}adddiasaluguel 7 Manutenção compensatória`);
          const parts = q.split(' ');
          const extraDays = parseInt(parts[0]);
          if (isNaN(extraDays) || extraDays <= 0) return reply('O primeiro argumento deve ser um número positivo de dias.');
          const motivo = parts.slice(1).join(' ') || 'Não especificado';
          const rentalData = loadRentalData();
          const groupIds = Object.keys(rentalData.groups);
          if (groupIds.length === 0) return reply('Não há grupos com aluguel configurado.');
          let successCount = 0;
          let failCount = 0;
          let summary = `📊 Resumo da extensão de aluguel:\n\n`;
          for (const groupId of groupIds) {
            const extendResult = extendGroupRental(groupId, extraDays);
            if (extendResult.success) {
              successCount++;
              summary += `✅ ${groupId}: ${extendResult.message}\n`;
              try {
                const groupMeta = await getCachedGroupMetadata(groupId);
                const msg = `🎉 Atenção, ${groupMeta.subject}! Adicionados ${extraDays} dias extras de aluguel.\nNova expiração: ${new Date(rentalData.groups[groupId].expiresAt).toLocaleDateString('pt-BR')}.\nMotivo: ${motivo}`;
                await nazu.sendMessage(groupId, {
                  text: msg
                });
              } catch (e) {
                console.error(`Erro ao enviar mensagem para ${groupId}:`, e);
                summary += `   ⚠️ Falha ao avisar no grupo.\n`;
              }
            } else {
              failCount++;
              summary += `❌ ${groupId}: ${extendResult.message}\n`;
            }
          }
          summary += `\nTotal: ${successCount} sucessos | ${failCount} falhas`;
          await reply(summary);
        } catch (e) {
          console.error('Erro no comando adddiasaluguel:', e);
          await reply('Ocorreu um erro ao estender aluguel em todos os grupos.');
        }
        break;
````

### Funções vinculadas

- [loadRentalData — start/dados/src/utils/database.js:1049](../funcoes/F01254.md)
- [extendGroupRental — start/dados/src/utils/database.js:1296](../funcoes/F01265.md)
- [getCachedGroupMetadata — index.js:1088](../funcoes/F00031.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [isGroupId — start/dados/src/utils/helpers.js:445](../funcoes/F01398.md)
- [saveRentalData — start/dados/src/utils/database.js:1056](../funcoes/F01255.md)
- [initializePerformanceOptimizer — index.js:851](../funcoes/F00021.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.split`, `parseInt`, `isNaN`, `parts.slice(1).join`, `parts.slice`, `Object.keys`, `new Date(rentalData.groups[groupId].expiresAt).toLocaleDateString`, `console.error`


# C0233 — !addaluguel

---
**Comando(s):** `!addaluguel`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode adicionar aluguel!");
````


**Resposta:**

Envio em index.js:18057 — `reply`:

````javascript
reply("🚫 Apenas o Dono principal pode adicionar aluguel!")
````

Envio em index.js:18058 — `reply`:

````javascript
reply("Este comando só pode ser usado em grupos.")
````

Envio em index.js:18068 — `reply`:

````javascript
reply(`🤔 Duração inválida. Use um número de dias (ex: 30) ou a palavra "permanente".\nExemplo: ${prefix}addaluguel 30`)
````

Envio em index.js:18071 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:18074 — `reply`:

````javascript
reply("❌ Ocorreu um erro inesperado ao adicionar o aluguel.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18060:
````javascript
parts = q.toLowerCase().trim().split(' ')
````

Linha 18061:
````javascript
durationArg = parts[0]
````

Linha 18062:
````javascript
durationDays = null
````

Linha 18064:
````javascript
durationDays = 'permanent'
````

Linha 18066:
````javascript
durationDays = parseInt(durationArg)
````

Linha 18070:
````javascript
result = setGroupRental(from, durationDays)
````



### Retorno de setGroupRental — [start/dados/src/utils/database.js:1118](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1118>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1120:
````javascript
return {
      success: false,
      message: '🤔 ID de grupo inválido! Verifique se o ID está correto (geralmente termina com @g.us).'
    };
````

Linha 1137:
````javascript
return {
      success: false,
      message: '🤔 Duração inválida! Use um número de dias (ex: 30) ou a palavra "permanente".'
    };
````

Linha 1146:
````javascript
return {
      success: true,
      message: message
    };
````

Linha 1151:
````javascript
return {
      success: false,
      message: '😥 Oops! Tive um problema ao salvar as informações de aluguel deste grupo.'
    };
````

Montagem dos retornos:

Linha 1127:
````javascript
message = ''
````

Linha 1130:
````javascript
message = `✅ Aluguel permanente ativado!`
````

Linha 1132:
````javascript
expirationDate = new Date()
````

Linha 1135:
````javascript
message = `✅ Aluguel ativado por ${durationDays} dias! Expira em: ${expirationDate.toLocaleDateString('pt-BR')}.`
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18057: se (!isOwner)
18058: se (!isGroup)
18063: se (durationArg === 'permanente')
18065: se (!isNaN(parseInt(durationArg)) && parseInt(durationArg) > 0)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
18061: durationArg = parts[0]
18062: durationDays = null
````
Barreiras locais de papel/contexto:

index.js:18057
````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode adicionar aluguel!");
````

index.js:18058
````javascript
if (!isGroup) return reply("Este comando só pode ser usado em grupos.");
````

**Local:** [index.js:18056](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18056>) até linha 18076.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addaluguel':
        if (!isOwner) return reply("🚫 Apenas o Dono principal pode adicionar aluguel!");
        if (!isGroup) return reply("Este comando só pode ser usado em grupos.");
        try {
          const parts = q.toLowerCase().trim().split(' ');
          const durationArg = parts[0];
          let durationDays = null;
          if (durationArg === 'permanente') {
            durationDays = 'permanent';
          } else if (!isNaN(parseInt(durationArg)) && parseInt(durationArg) > 0) {
            durationDays = parseInt(durationArg);
          } else {
            return reply(`🤔 Duração inválida. Use um número de dias (ex: 30) ou a palavra "permanente".\nExemplo: ${prefix}addaluguel 30`);
          }
          const result = setGroupRental(from, durationDays);
          await reply(result.message);
        } catch (e) {
          console.error("Erro no comando addaluguel:", e);
          await reply("❌ Ocorreu um erro inesperado ao adicionar o aluguel.");
        }
        break;
````

### Funções vinculadas

- [setGroupRental — start/dados/src/utils/database.js:1118](../funcoes/F01259.md)
- [isGroupId — start/dados/src/utils/helpers.js:445](../funcoes/F01398.md)
- [loadRentalData — start/dados/src/utils/database.js:1049](../funcoes/F01254.md)
- [saveRentalData — start/dados/src/utils/database.js:1056](../funcoes/F01255.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.toLowerCase().trim().split`, `q.toLowerCase().trim`, `q.toLowerCase`, `isNaN`, `parseInt`, `console.error`


# C0234 — !listaraluguel

---
**Comando(s):** `!listaraluguel` / `!veralugueis` / `!listrentals`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode ver a lista de aluguéis!");
````


**Resposta:**

Envio em index.js:18081 — `reply`:

````javascript
reply("🚫 Apenas o Dono principal pode ver a lista de aluguéis!")
````

Envio em index.js:18087 — `reply`:

````javascript
reply("📭 Nenhum grupo com aluguel ativo no momento.")
````

Envio em index.js:18165 — `reply`:

````javascript
reply(message)
````

Envio em index.js:18168 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao listar os aluguéis.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18083:
````javascript
rentalData = loadRentalData()
````

Linha 18084:
````javascript
groupIds = Object.keys(rentalData.groups || {})
````

Linha 18090:
````javascript
message = `╭━━━⊱ 📋 *LISTA DE ALUGUÉIS* ⊱━━━╮\n`
````

Linha 18091:
````javascript
message += `│\n`
````

Linha 18092:
````javascript
message += `│ 📊 Total de grupos: ${groupIds.length}\n`
````

Linha 18093:
````javascript
message += `│\n`
````

Linha 18094:
````javascript
message += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 18096:
````javascript
now = Date.now()
````

Linha 18097:
````javascript
activeCount = 0
````

Linha 18098:
````javascript
expiredCount = 0
````

Linha 18099:
````javascript
permanentCount = 0
````

Linha 18102:
````javascript
rental = rentalData.groups[groupId]
````

Linha 18105:
````javascript
groupMeta = await getCachedGroupMetadata(groupId)
````

Linha 18106:
````javascript
groupName = groupMeta?.subject || groupId
````

Linha 18114:
````javascript
statusIcon = '✅'
````

Linha 18115:
````javascript
statusText = 'Ativo'
````

Linha 18118:
````javascript
statusIcon = '♾️'
````

Linha 18119:
````javascript
statusText = 'PERMANENTE'
````

Linha 18121:
````javascript
statusIcon = '❌'
````

Linha 18122:
````javascript
statusText = 'EXPIRADO'
````

Linha 18125:
````javascript
message += `${statusIcon} *${groupName}*\n`
````

Linha 18126:
````javascript
message += `┌─────────────────\n`
````

Linha 18127:
````javascript
message += `│ 📱 ID: ${groupId}\n`
````

Linha 18128:
````javascript
message += `│ 📅 Status: ${statusText}\n`
````

Linha 18131:
````javascript
daysLeft = Math.ceil((rental.expiresAt - now) / (1000 * 60 * 60 * 24))
````

Linha 18132:
````javascript
expirationDate = new Date(rental.expiresAt).toLocaleDateString('pt-BR')
````

Linha 18133:
````javascript
message += `│ ⏰ Expira em: ${expirationDate}\n`
````

Linha 18134:
````javascript
message += `│ ⏳ Dias restantes: ${daysLeft > 0 ? daysLeft : 0}\n`
````

Linha 18138:
````javascript
addedDate = new Date(rental.addedAt).toLocaleDateString('pt-BR')
````

Linha 18139:
````javascript
message += `│ 📆 Adicionado em: ${addedDate}\n`
````

Linha 18142:
````javascript
message += `└─────────────────\n\n`
````

Linha 18144:
````javascript
message += `⚠️ Grupo não encontrado\n`
````

Linha 18145:
````javascript
message += `┌─────────────────\n`
````

Linha 18146:
````javascript
message += `│ 📱 ID: ${groupId}\n`
````

Linha 18147:
````javascript
message += `│ ❌ Erro ao buscar dados\n`
````

Linha 18148:
````javascript
message += `└─────────────────\n\n`
````

Linha 18152:
````javascript
message += `╭━━━⊱ 📊 *ESTATÍSTICAS* ⊱━━━╮\n`
````

Linha 18153:
````javascript
message += `│\n`
````

Linha 18154:
````javascript
message += `│ ✅ Ativos: ${activeCount}\n`
````

Linha 18155:
````javascript
message += `│ ♾️ Permanentes: ${permanentCount}\n`
````

Linha 18156:
````javascript
message += `│ ❌ Expirados: ${expiredCount}\n`
````

Linha 18157:
````javascript
message += `│ 📦 Total: ${groupIds.length}\n`
````

Linha 18158:
````javascript
message += `│\n`
````

Linha 18159:
````javascript
message += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 18160:
````javascript
message += `💡 *Comandos disponíveis:*\n`
````

Linha 18161:
````javascript
message += `• ${prefix}removeraluguel <id>\n`
````

Linha 18162:
````javascript
message += `• ${prefix}estenderaluguel <id> <dias>\n`
````

Linha 18163:
````javascript
message += `• ${prefix}infoaluguel <id>`
````



### Retorno de loadRentalData — [start/dados/src/utils/database.js:1049](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1049>)

### Retorno de getCachedGroupMetadata — [index.js:1088](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1088>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1094:
````javascript
return cached;
````

Linha 1099:
````javascript
return freshData;
````

Montagem dos retornos:

Linha 1090:
````javascript
optimizer = await initializePerformanceOptimizer()
````

Linha 1092:
````javascript
cached = await optimizer.modules.cacheManager.getIndexGroupMeta(groupId)
````

Linha 1097:
````javascript
freshData = await nazu.groupMetadata(groupId).catch(() => ({}))
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18081: se (!isOwner)
18086: se (groupIds.length === 0)
18110: se (isPermanent)
18111: se (isExpired)
18117: se (isPermanent)
18120: se (isExpired)
18130: se (!isPermanent)
18137: se (rental.addedAt)
````
Barreiras locais de papel/contexto:

index.js:18081
````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode ver a lista de aluguéis!");
````

**Local:** [index.js:18078](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18078>) até linha 18170.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listaraluguel':
      case 'veralugueis':
      case 'listrentals':
        if (!isOwner) return reply("🚫 Apenas o Dono principal pode ver a lista de aluguéis!");
        try {
          const rentalData = loadRentalData();
          const groupIds = Object.keys(rentalData.groups || {});
          
          if (groupIds.length === 0) {
            return reply("📭 Nenhum grupo com aluguel ativo no momento.");
          }
          
          let message = `╭━━━⊱ 📋 *LISTA DE ALUGUÉIS* ⊱━━━╮\n`;
          message += `│\n`;
          message += `│ 📊 Total de grupos: ${groupIds.length}\n`;
          message += `│\n`;
          message += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          
          const now = Date.now();
          let activeCount = 0;
          let expiredCount = 0;
          let permanentCount = 0;
          
          for (const groupId of groupIds) {
            const rental = rentalData.groups[groupId];
            
            try {
              const groupMeta = await getCachedGroupMetadata(groupId);
              const groupName = groupMeta?.subject || groupId;
              const isPermanent = rental.duration === 'permanent';
              const isExpired = !isPermanent && rental.expiresAt < now;
              
              if (isPermanent) permanentCount++;
              else if (isExpired) expiredCount++;
              else activeCount++;
              
              let statusIcon = '✅';
              let statusText = 'Ativo';
              
              if (isPermanent) {
                statusIcon = '♾️';
                statusText = 'PERMANENTE';
              } else if (isExpired) {
                statusIcon = '❌';
                statusText = 'EXPIRADO';
              }
              
              message += `${statusIcon} *${groupName}*\n`;
              message += `┌─────────────────\n`;
              message += `│ 📱 ID: ${groupId}\n`;
              message += `│ 📅 Status: ${statusText}\n`;
              
              if (!isPermanent) {
                const daysLeft = Math.ceil((rental.expiresAt - now) / (1000 * 60 * 60 * 24));
                const expirationDate = new Date(rental.expiresAt).toLocaleDateString('pt-BR');
                message += `│ ⏰ Expira em: ${expirationDate}\n`;
                message += `│ ⏳ Dias restantes: ${daysLeft > 0 ? daysLeft : 0}\n`;
              }
              
              if (rental.addedAt) {
                const addedDate = new Date(rental.addedAt).toLocaleDateString('pt-BR');
                message += `│ 📆 Adicionado em: ${addedDate}\n`;
              }
              
              message += `└─────────────────\n\n`;
            } catch (e) {
              message += `⚠️ Grupo não encontrado\n`;
              message += `┌─────────────────\n`;
              message += `│ 📱 ID: ${groupId}\n`;
              message += `│ ❌ Erro ao buscar dados\n`;
              message += `└─────────────────\n\n`;
            }
          }
          
          message += `╭━━━⊱ 📊 *ESTATÍSTICAS* ⊱━━━╮\n`;
          message += `│\n`;
          message += `│ ✅ Ativos: ${activeCount}\n`;
          message += `│ ♾️ Permanentes: ${permanentCount}\n`;
          message += `│ ❌ Expirados: ${expiredCount}\n`;
          message += `│ 📦 Total: ${groupIds.length}\n`;
          message += `│\n`;
          message += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          message += `💡 *Comandos disponíveis:*\n`;
          message += `• ${prefix}removeraluguel <id>\n`;
          message += `• ${prefix}estenderaluguel <id> <dias>\n`;
          message += `• ${prefix}infoaluguel <id>`;
          
          await reply(message);
        } catch (e) {
          console.error("Erro no comando listaraluguel:", e);
          await reply("❌ Ocorreu um erro ao listar os aluguéis.");
        }
        break;
````

### Funções vinculadas

- [loadRentalData — start/dados/src/utils/database.js:1049](../funcoes/F01254.md)
- [getCachedGroupMetadata — index.js:1088](../funcoes/F00031.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [initializePerformanceOptimizer — index.js:851](../funcoes/F00021.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`Object.keys`, `Date.now`, `Math.ceil`, `new Date(rental.expiresAt).toLocaleDateString`, `new Date(rental.addedAt).toLocaleDateString`, `console.error`


# C0235 — !removeraluguel

---
**Comando(s):** `!removeraluguel` / `!deletaraluguel` / `!cancelaraluguel`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode remover aluguéis!");
````


**Resposta:**

Envio em index.js:18175 — `reply`:

````javascript
reply("🚫 Apenas o Dono principal pode remover aluguéis!")
````

Envio em index.js:18183 — `reply`:

````javascript
reply(`💡 *Uso:* ${prefix}removeraluguel [id_do_grupo]\n\n📝 Use dentro de um grupo ou informe o ID.\n💡 Use ${prefix}listaraluguel para ver os IDs.`)
````

Envio em index.js:18187 — `reply`:

````javascript
reply(`💡 *Uso:* ${prefix}removeraluguel [id_do_grupo]\n\n📝 Use dentro de um grupo ou informe o ID.`)
````

Envio em index.js:18198 — `reply`:

````javascript
reply(`❌ Este grupo não possui aluguel ativo.\n\n💡 Use ${prefix}listaraluguel para ver os grupos com aluguel.`)
````

Envio em index.js:18225 — `reply`:

````javascript
reply(message)
````

Envio em index.js:18229 — `sendMessage`:

````javascript
nazu.sendMessage(targetGroupId, {
              text: `⚠️ *AVISO IMPORTANTE*\n\nO aluguel deste grupo foi removido pelo proprietário do bot.\n\n❌ O bot não funcionará mais neste grupo.\n\nPara mais informações, entre em contato com o dono.`
            })
````

Envio em index.js:18237 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao remover o aluguel.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18177:
````javascript
targetGroupId = q?.trim() || ''
````

Linha 18181:
````javascript
targetGroupId = from
````

Linha 18192:
````javascript
targetGroupId += '@g.us'
````

Linha 18202:
````javascript
groupName = targetGroupId
````

Linha 18204:
````javascript
groupMeta = await getCachedGroupMetadata(targetGroupId)
````

Linha 18205:
````javascript
groupName = groupMeta?.subject || targetGroupId
````

Linha 18214:
````javascript
message = `╭━━━⊱ ✅ *ALUGUEL REMOVIDO* ⊱━━━╮\n`
````

Linha 18215:
````javascript
message += `│\n`
````

Linha 18216:
````javascript
message += `│ 🗑️ O aluguel do grupo foi\n`
````

Linha 18217:
````javascript
message += `│    removido com sucesso!\n`
````

Linha 18218:
````javascript
message += `│\n`
````

Linha 18219:
````javascript
message += `│ 📱 Grupo: ${groupName}\n`
````

Linha 18220:
````javascript
message += `│ 🆔 ID: ${targetGroupId}\n`
````

Linha 18221:
````javascript
message += `│\n`
````

Linha 18222:
````javascript
message += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 18223:
````javascript
message += `⚠️ O bot não funcionará mais neste grupo até que um novo aluguel seja adicionado.`
````



### Retorno de loadRentalData — [start/dados/src/utils/database.js:1049](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1049>)

### Retorno de getCachedGroupMetadata — [index.js:1088](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1088>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1094:
````javascript
return cached;
````

Linha 1099:
````javascript
return freshData;
````

Montagem dos retornos:

Linha 1090:
````javascript
optimizer = await initializePerformanceOptimizer()
````

Linha 1092:
````javascript
cached = await optimizer.modules.cacheManager.getIndexGroupMeta(groupId)
````

Linha 1097:
````javascript
freshData = await nazu.groupMetadata(groupId).catch(() => ({}))
````

### Retorno de saveRentalData — [start/dados/src/utils/database.js:1056](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1056>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18175: se (!isOwner)
18180: se (!targetGroupId && isGroup)
18182: se (!targetGroupId)
18186: se (!targetGroupId.trim())
18191: se (!targetGroupId.includes('@g.us'))
18197: se (!rentalData.groups || !rentalData.groups[targetGroupId])
````
Barreiras locais de papel/contexto:

index.js:18175
````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode remover aluguéis!");
````

**Local:** [index.js:18172](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18172>) até linha 18239.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'removeraluguel':
      case 'deletaraluguel':
      case 'cancelaraluguel':
        if (!isOwner) return reply("🚫 Apenas o Dono principal pode remover aluguéis!");
        try {
          let targetGroupId = q?.trim() || '';
          
          // Se não passou ID e está no grupo, usa o grupo atual
          if (!targetGroupId && isGroup) {
            targetGroupId = from;
          } else if (!targetGroupId) {
            return reply(`💡 *Uso:* ${prefix}removeraluguel [id_do_grupo]\n\n📝 Use dentro de um grupo ou informe o ID.\n💡 Use ${prefix}listaraluguel para ver os IDs.`);
          }
          
          if (!targetGroupId.trim()) {
            return reply(`💡 *Uso:* ${prefix}removeraluguel [id_do_grupo]\n\n📝 Use dentro de um grupo ou informe o ID.`);
          }
          
          // Normaliza o ID do grupo
          if (!targetGroupId.includes('@g.us')) {
            targetGroupId += '@g.us';
          }
          
          const rentalData = loadRentalData();
          
          if (!rentalData.groups || !rentalData.groups[targetGroupId]) {
            return reply(`❌ Este grupo não possui aluguel ativo.\n\n💡 Use ${prefix}listaraluguel para ver os grupos com aluguel.`);
          }
          
          // Busca informações do grupo antes de remover
          let groupName = targetGroupId;
          try {
            const groupMeta = await getCachedGroupMetadata(targetGroupId);
            groupName = groupMeta?.subject || targetGroupId;
          } catch (e) {
            console.log("Erro ao buscar metadata do grupo:", e.message);
          }
          
          // Remove o aluguel
          delete rentalData.groups[targetGroupId];
          saveRentalData(rentalData);
          
          let message = `╭━━━⊱ ✅ *ALUGUEL REMOVIDO* ⊱━━━╮\n`;
          message += `│\n`;
          message += `│ 🗑️ O aluguel do grupo foi\n`;
          message += `│    removido com sucesso!\n`;
          message += `│\n`;
          message += `│ 📱 Grupo: ${groupName}\n`;
          message += `│ 🆔 ID: ${targetGroupId}\n`;
          message += `│\n`;
          message += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          message += `⚠️ O bot não funcionará mais neste grupo até que um novo aluguel seja adicionado.`;
          
          await reply(message);
          
          // Tenta notificar o grupo
          try {
            await nazu.sendMessage(targetGroupId, {
              text: `⚠️ *AVISO IMPORTANTE*\n\nO aluguel deste grupo foi removido pelo proprietário do bot.\n\n❌ O bot não funcionará mais neste grupo.\n\nPara mais informações, entre em contato com o dono.`
            });
          } catch (e) {
            console.log("Não foi possível notificar o grupo:", e.message);
          }
        } catch (e) {
          console.error("Erro no comando removeraluguel:", e);
          await reply("❌ Ocorreu um erro ao remover o aluguel.");
        }
        break;
````

### Funções vinculadas

- [loadRentalData — start/dados/src/utils/database.js:1049](../funcoes/F01254.md)
- [getCachedGroupMetadata — index.js:1088](../funcoes/F00031.md)
- [saveRentalData — start/dados/src/utils/database.js:1056](../funcoes/F01255.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [initializePerformanceOptimizer — index.js:851](../funcoes/F00021.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q?.trim`, `targetGroupId.trim`, `targetGroupId.includes`, `console.log`, `console.error`


# C0236 — !estenderaluguel

---
**Comando(s):** `!estenderaluguel` / `!adddiasaluguel` / `!extenderrental`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode estender aluguéis!");
````


**Resposta:**

Envio em index.js:18244 — `reply`:

````javascript
reply("🚫 Apenas o Dono principal pode estender aluguéis!")
````

Envio em index.js:18262 — `reply`:

````javascript
reply(`💡 *Uso:* ${prefix}estenderaluguel <dias> (no grupo)\nou\n${prefix}estenderaluguel <id_do_grupo> <dias>\n\n📝 *Exemplo:*\n${prefix}estenderaluguel 7 (no grupo)\n${prefix}estenderaluguel 5511999999999 7\n\n💡 Use ${prefix}listaraluguel para ver os IDs.`)
````

Envio em index.js:18266 — `reply`:

````javascript
reply("❌ O número de dias deve ser um valor positivo!")
````

Envio em index.js:18277 — `reply`:

````javascript
reply(`❌ ${result.message}`)
````

Envio em index.js:18303 — `reply`:

````javascript
reply(message)
````

Envio em index.js:18307 — `sendMessage`:

````javascript
nazu.sendMessage(targetGroupId, {
              text: `🎉 *BOA NOTÍCIA!*\n\nSeu aluguel foi estendido!\n\n➕ Dias adicionados: *${daysToAdd}*\n📅 Nova data de expiração: *${newExpirationDate}*\n⏳ Dias restantes: *${daysLeft}*\n\n✨ Continue aproveitando o bot!`
            })
````

Envio em index.js:18315 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao estender o aluguel.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18246:
````javascript
parts = q?.trim().split(' ') || []
````

Linha 18252:
````javascript
targetGroupId = from
````

Linha 18253:
````javascript
daysToAdd = parseInt(parts[0])
````

Linha 18257:
````javascript
targetGroupId = parts[0]
````

Linha 18258:
````javascript
daysToAdd = parseInt(parts[1])
````

Linha 18271:
````javascript
targetGroupId += '@g.us'
````

Linha 18274:
````javascript
result = extendGroupRental(targetGroupId, daysToAdd)
````

Linha 18281:
````javascript
groupName = targetGroupId
````

Linha 18283:
````javascript
groupMeta = await getCachedGroupMetadata(targetGroupId)
````

Linha 18284:
````javascript
groupName = groupMeta?.subject || targetGroupId
````

Linha 18289:
````javascript
rentalData = loadRentalData()
````

Linha 18290:
````javascript
rental = rentalData.groups[targetGroupId]
````

Linha 18291:
````javascript
newExpirationDate = new Date(rental.expiresAt).toLocaleDateString('pt-BR')
````

Linha 18292:
````javascript
daysLeft = Math.ceil((rental.expiresAt - Date.now()) / (1000 * 60 * 60 * 24))
````

Linha 18294:
````javascript
message = `╭━━━⊱ ✅ *ALUGUEL ESTENDIDO* ⊱━━━╮\n`
````

Linha 18295:
````javascript
message += `│\n`
````

Linha 18296:
````javascript
message += `│ 📱 Grupo: ${groupName}\n`
````

Linha 18297:
````javascript
message += `│ ➕ Dias adicionados: ${daysToAdd}\n`
````

Linha 18298:
````javascript
message += `│ 📅 Nova expiração: ${newExpirationDate}\n`
````

Linha 18299:
````javascript
message += `│ ⏳ Dias restantes: ${daysLeft}\n`
````

Linha 18300:
````javascript
message += `│\n`
````

Linha 18301:
````javascript
message += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯`
````



### Retorno de extendGroupRental — [start/dados/src/utils/database.js:1296](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1296>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1298:
````javascript
return {
      success: false,
      message: 'ID de grupo inválido.'
    };
````

Linha 1304:
````javascript
return {
      success: false,
      message: 'Número de dias extras inválido. Deve ser um número positivo.'
    };
````

Linha 1312:
````javascript
return {
      success: false,
      message: 'Este grupo não possui aluguel configurado.'
    };
````

Linha 1319:
````javascript
return {
      success: false,
      message: 'Aluguel já é permanente, não é possível estender.'
    };
````

Linha 1336:
````javascript
return {
      success: true,
      message: `Aluguel estendido por ${extraDays} dias. Nova expiração: ${new Date(newExpiresAt).toLocaleDateString('pt-BR')}.`
    };
````

Linha 1341:
````javascript
return {
      success: false,
      message: 'Erro ao salvar as informações de aluguel estendido.'
    };
````

Montagem dos retornos:

Linha 1309:
````javascript
rentalData = loadRentalData()
````

Linha 1310:
````javascript
groupInfo = rentalData.groups[groupId]
````

Linha 1317:
````javascript
newExpiresAt = null
````

Linha 1324:
````javascript
currentExpires = new Date(groupInfo.expiresAt)
````

Linha 1327:
````javascript
newExpiration = new Date()
````

Linha 1329:
````javascript
newExpiresAt = newExpiration.toISOString()
````

Linha 1332:
````javascript
newExpiresAt = currentExpires.toISOString()
````

### Retorno de getCachedGroupMetadata — [index.js:1088](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1088>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1094:
````javascript
return cached;
````

Linha 1099:
````javascript
return freshData;
````

Montagem dos retornos:

Linha 1090:
````javascript
optimizer = await initializePerformanceOptimizer()
````

Linha 1092:
````javascript
cached = await optimizer.modules.cacheManager.getIndexGroupMeta(groupId)
````

Linha 1097:
````javascript
freshData = await nazu.groupMetadata(groupId).catch(() => ({}))
````

### Retorno de loadRentalData — [start/dados/src/utils/database.js:1049](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1049>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18244: se (!isOwner)
18251: se (isGroup && parts.length === 1)
18256: se (parts.length >= 2)
18265: se (isNaN(daysToAdd) || daysToAdd <= 0)
18270: se (!targetGroupId.includes('@g.us'))
18276: se (!result.success)
````
Barreiras locais de papel/contexto:

index.js:18244
````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode estender aluguéis!");
````

**Local:** [index.js:18241](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18241>) até linha 18317.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'estenderaluguel':
      case 'adddiasaluguel':
      case 'extenderrental':
        if (!isOwner) return reply("🚫 Apenas o Dono principal pode estender aluguéis!");
        try {
          const parts = q?.trim().split(' ') || [];
          let targetGroupId;
          let daysToAdd;
          
          // Se está no grupo e passou apenas 1 argumento (dias)
          if (isGroup && parts.length === 1) {
            targetGroupId = from;
            daysToAdd = parseInt(parts[0]);
          }
          // Se passou 2 argumentos (id e dias)
          else if (parts.length >= 2) {
            targetGroupId = parts[0];
            daysToAdd = parseInt(parts[1]);
          }
          // Nenhum argumento válido
          else {
            return reply(`💡 *Uso:* ${prefix}estenderaluguel <dias> (no grupo)\nou\n${prefix}estenderaluguel <id_do_grupo> <dias>\n\n📝 *Exemplo:*\n${prefix}estenderaluguel 7 (no grupo)\n${prefix}estenderaluguel 5511999999999 7\n\n💡 Use ${prefix}listaraluguel para ver os IDs.`);
          }
          
          if (isNaN(daysToAdd) || daysToAdd <= 0) {
            return reply("❌ O número de dias deve ser um valor positivo!");
          }
          
          // Normaliza o ID do grupo
          if (!targetGroupId.includes('@g.us')) {
            targetGroupId += '@g.us';
          }
          
          const result = extendGroupRental(targetGroupId, daysToAdd);
          
          if (!result.success) {
            return reply(`❌ ${result.message}`);
          }
          
          // Busca informações do grupo
          let groupName = targetGroupId;
          try {
            const groupMeta = await getCachedGroupMetadata(targetGroupId);
            groupName = groupMeta?.subject || targetGroupId;
          } catch (e) {
            console.log("Erro ao buscar metadata:", e.message);
          }
          
          const rentalData = loadRentalData();
          const rental = rentalData.groups[targetGroupId];
          const newExpirationDate = new Date(rental.expiresAt).toLocaleDateString('pt-BR');
          const daysLeft = Math.ceil((rental.expiresAt - Date.now()) / (1000 * 60 * 60 * 24));
          
          let message = `╭━━━⊱ ✅ *ALUGUEL ESTENDIDO* ⊱━━━╮\n`;
          message += `│\n`;
          message += `│ 📱 Grupo: ${groupName}\n`;
          message += `│ ➕ Dias adicionados: ${daysToAdd}\n`;
          message += `│ 📅 Nova expiração: ${newExpirationDate}\n`;
          message += `│ ⏳ Dias restantes: ${daysLeft}\n`;
          message += `│\n`;
          message += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯`;
          
          await reply(message);
          
          // Notifica o grupo
          try {
            await nazu.sendMessage(targetGroupId, {
              text: `🎉 *BOA NOTÍCIA!*\n\nSeu aluguel foi estendido!\n\n➕ Dias adicionados: *${daysToAdd}*\n📅 Nova data de expiração: *${newExpirationDate}*\n⏳ Dias restantes: *${daysLeft}*\n\n✨ Continue aproveitando o bot!`
            });
          } catch (e) {
            console.log("Não foi possível notificar o grupo:", e.message);
          }
        } catch (e) {
          console.error("Erro no comando estenderaluguel:", e);
          await reply("❌ Ocorreu um erro ao estender o aluguel.");
        }
        break;
````

### Funções vinculadas

- [extendGroupRental — start/dados/src/utils/database.js:1296](../funcoes/F01265.md)
- [getCachedGroupMetadata — index.js:1088](../funcoes/F00031.md)
- [loadRentalData — start/dados/src/utils/database.js:1049](../funcoes/F01254.md)
- [isGroupId — start/dados/src/utils/helpers.js:445](../funcoes/F01398.md)
- [saveRentalData — start/dados/src/utils/database.js:1056](../funcoes/F01255.md)
- [initializePerformanceOptimizer — index.js:851](../funcoes/F00021.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q?.trim().split`, `q?.trim`, `parseInt`, `isNaN`, `targetGroupId.includes`, `console.log`, `new Date(rental.expiresAt).toLocaleDateString`, `Math.ceil`, `Date.now`, `console.error`


# C0237 — !infoaluguel

---
**Comando(s):** `!infoaluguel` / `!statusaluguel` / `!detalhesaluguel`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode ver informações de aluguel!");
````


**Resposta:**

Envio em index.js:18322 — `reply`:

````javascript
reply("🚫 Apenas o Dono principal pode ver informações de aluguel!")
````

Envio em index.js:18329 — `reply`:

````javascript
reply(`💡 *Uso:* ${prefix}infoaluguel <id_do_grupo>\n\n📝 Ou use este comando dentro do grupo para ver o status dele.`)
````

Envio em index.js:18343 — `reply`:

````javascript
reply(`❌ Este grupo não possui aluguel ativo.\n\n💡 Use ${prefix}addaluguel para adicionar.`)
````

Envio em index.js:18404 — `reply`:

````javascript
reply(message)
````

Envio em index.js:18407 — `reply`:

````javascript
reply("❌ Ocorreu um erro ao buscar informações do aluguel.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18324:
````javascript
targetGroupId = q.trim()
````

Linha 18331:
````javascript
targetGroupId = from
````

Linha 18335:
````javascript
targetGroupId += '@g.us'
````

Linha 18339:
````javascript
rentalData = loadRentalData()
````

Linha 18340:
````javascript
rental = rentalData.groups?.[targetGroupId]
````

Linha 18347:
````javascript
groupName = targetGroupId
````

Linha 18348:
````javascript
memberCount = 0
````

Linha 18350:
````javascript
groupMeta = await getCachedGroupMetadata(targetGroupId)
````

Linha 18351:
````javascript
groupName = groupMeta?.subject || targetGroupId
````

Linha 18352:
````javascript
memberCount = groupMeta?.participants?.length || 0
````

Linha 18358:
````javascript
now = Date.now()
````

Linha 18360:
````javascript
message = `╭━━━⊱ 📋 *DETALHES DO ALUGUEL* ⊱━━━╮\n`
````

Linha 18361:
````javascript
message += `│\n`
````

Linha 18362:
````javascript
message += `│ 📱 *GRUPO:* ${groupName}\n`
````

Linha 18363:
````javascript
message += `│ 🆔 *ID:* ${targetGroupId}\n`
````

Linha 18364:
````javascript
message += `│ 👥 *Membros:* ${memberCount}\n`
````

Linha 18365:
````javascript
message += `│\n`
````

Linha 18366:
````javascript
message += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`
````

Linha 18369:
````javascript
message += `♾️ *STATUS:* PERMANENTE\n\n`
````

Linha 18370:
````javascript
message += `✨ Este grupo tem aluguel permanente!\n`
````

Linha 18371:
````javascript
message += `⏰ Não há data de expiração.`
````

Linha 18373:
````javascript
isExpired = rental.expiresAt < now
````

Linha 18374:
````javascript
daysLeft = Math.ceil((rental.expiresAt - now) / (1000 * 60 * 60 * 24))
````

Linha 18375:
````javascript
expirationDate = new Date(rental.expiresAt).toLocaleDateString('pt-BR')
````

Linha 18376:
````javascript
expirationTime = new Date(rental.expiresAt).toLocaleTimeString('pt-BR')
````

Linha 18378:
````javascript
message += `📅 *STATUS:* ${isExpired ? '❌ EXPIRADO' : '✅ ATIVO'}\n\n`
````

Linha 18379:
````javascript
message += `⏰ *Data de expiração:*\n`
````

Linha 18380:
````javascript
message += `   ${expirationDate} às ${expirationTime}\n\n`
````

Linha 18383:
````javascript
message += `⏳ *Tempo restante:* ${daysLeft} dia${daysLeft !== 1 ? 's' : ''}\n\n`
````

Linha 18387:
````javascript
message += `⚠️ *ATENÇÃO:* O aluguel está próximo de expirar!\n\n`
````

Linha 18390:
````javascript
daysExpired = Math.abs(daysLeft)
````

Linha 18391:
````javascript
message += `⏳ *Expirado há:* ${daysExpired} dia${daysExpired !== 1 ? 's' : ''}\n\n`
````

Linha 18396:
````javascript
addedDate = new Date(rental.addedAt).toLocaleDateString('pt-BR')
````

Linha 18397:
````javascript
message += `\n📆 *Aluguel adicionado em:* ${addedDate}`
````

Linha 18400:
````javascript
message += `\n\n💡 *Comandos disponíveis:*\n`
````

Linha 18401:
````javascript
message += `• ${prefix}estenderaluguel ${targetGroupId} <dias>\n`
````

Linha 18402:
````javascript
message += `• ${prefix}removeraluguel ${targetGroupId}`
````



### Retorno de loadRentalData — [start/dados/src/utils/database.js:1049](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1049>)

### Retorno de getCachedGroupMetadata — [index.js:1088](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1088>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1094:
````javascript
return cached;
````

Linha 1099:
````javascript
return freshData;
````

Montagem dos retornos:

Linha 1090:
````javascript
optimizer = await initializePerformanceOptimizer()
````

Linha 1092:
````javascript
cached = await optimizer.modules.cacheManager.getIndexGroupMeta(groupId)
````

Linha 1097:
````javascript
freshData = await nazu.groupMetadata(groupId).catch(() => ({}))
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18322: se (!isOwner)
18327: se (!targetGroupId || targetGroupId === '')
18328: se (!isGroup)
18334: se (!targetGroupId.includes('@g.us'))
18342: se (!rental)
18368: se (isPermanent)
18382: se (!isExpired)
18386: se (daysLeft <= 3)
18395: se (rental.addedAt)
````
Barreiras locais de papel/contexto:

index.js:18322
````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode ver informações de aluguel!");
````

index.js:18328
````javascript
if (!isGroup) {
              return reply(`💡 *Uso:* ${prefix}infoaluguel <id_do_grupo>\n\n📝 Ou use este comando dentro do grupo para ver o status dele.`);
            }
````

**Local:** [index.js:18319](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18319>) até linha 18409.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'infoaluguel':
      case 'statusaluguel':
      case 'detalhesaluguel':
        if (!isOwner) return reply("🚫 Apenas o Dono principal pode ver informações de aluguel!");
        try {
          let targetGroupId = q.trim();
          
          // Se não passou ID, usa o grupo atual
          if (!targetGroupId || targetGroupId === '') {
            if (!isGroup) {
              return reply(`💡 *Uso:* ${prefix}infoaluguel <id_do_grupo>\n\n📝 Ou use este comando dentro do grupo para ver o status dele.`);
            }
            targetGroupId = from;
          } else {
            // Normaliza o ID
            if (!targetGroupId.includes('@g.us')) {
              targetGroupId += '@g.us';
            }
          }
          
          const rentalData = loadRentalData();
          const rental = rentalData.groups?.[targetGroupId];
          
          if (!rental) {
            return reply(`❌ Este grupo não possui aluguel ativo.\n\n💡 Use ${prefix}addaluguel para adicionar.`);
          }
          
          // Busca informações do grupo
          let groupName = targetGroupId;
          let memberCount = 0;
          try {
            const groupMeta = await getCachedGroupMetadata(targetGroupId);
            groupName = groupMeta?.subject || targetGroupId;
            memberCount = groupMeta?.participants?.length || 0;
          } catch (e) {
            console.log("Erro ao buscar metadata:", e.message);
          }
          
          const isPermanent = rental.duration === 'permanent';
          const now = Date.now();
          
          let message = `╭━━━⊱ 📋 *DETALHES DO ALUGUEL* ⊱━━━╮\n`;
          message += `│\n`;
          message += `│ 📱 *GRUPO:* ${groupName}\n`;
          message += `│ 🆔 *ID:* ${targetGroupId}\n`;
          message += `│ 👥 *Membros:* ${memberCount}\n`;
          message += `│\n`;
          message += `╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n`;
          
          if (isPermanent) {
            message += `♾️ *STATUS:* PERMANENTE\n\n`;
            message += `✨ Este grupo tem aluguel permanente!\n`;
            message += `⏰ Não há data de expiração.`;
          } else {
            const isExpired = rental.expiresAt < now;
            const daysLeft = Math.ceil((rental.expiresAt - now) / (1000 * 60 * 60 * 24));
            const expirationDate = new Date(rental.expiresAt).toLocaleDateString('pt-BR');
            const expirationTime = new Date(rental.expiresAt).toLocaleTimeString('pt-BR');
            
            message += `📅 *STATUS:* ${isExpired ? '❌ EXPIRADO' : '✅ ATIVO'}\n\n`;
            message += `⏰ *Data de expiração:*\n`;
            message += `   ${expirationDate} às ${expirationTime}\n\n`;
            
            if (!isExpired) {
              message += `⏳ *Tempo restante:* ${daysLeft} dia${daysLeft !== 1 ? 's' : ''}\n\n`;
              
              // Alerta se está perto de expirar
              if (daysLeft <= 3) {
                message += `⚠️ *ATENÇÃO:* O aluguel está próximo de expirar!\n\n`;
              }
            } else {
              const daysExpired = Math.abs(daysLeft);
              message += `⏳ *Expirado há:* ${daysExpired} dia${daysExpired !== 1 ? 's' : ''}\n\n`;
            }
          }
          
          if (rental.addedAt) {
            const addedDate = new Date(rental.addedAt).toLocaleDateString('pt-BR');
            message += `\n📆 *Aluguel adicionado em:* ${addedDate}`;
          }
          
          message += `\n\n💡 *Comandos disponíveis:*\n`;
          message += `• ${prefix}estenderaluguel ${targetGroupId} <dias>\n`;
          message += `• ${prefix}removeraluguel ${targetGroupId}`;
          
          await reply(message);
        } catch (e) {
          console.error("Erro no comando infoaluguel:", e);
          await reply("❌ Ocorreu um erro ao buscar informações do aluguel.");
        }
        break;
````

### Funções vinculadas

- [loadRentalData — start/dados/src/utils/database.js:1049](../funcoes/F01254.md)
- [getCachedGroupMetadata — index.js:1088](../funcoes/F00031.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [initializePerformanceOptimizer — index.js:851](../funcoes/F00021.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `targetGroupId.includes`, `console.log`, `Date.now`, `Math.ceil`, `new Date(rental.expiresAt).toLocaleDateString`, `new Date(rental.expiresAt).toLocaleTimeString`, `Math.abs`, `new Date(rental.addedAt).toLocaleDateString`, `console.error`


# C0238 — !gerarcodigobr

---
**Comando(s):** `!gerarcodigobr` / `!gerarcod`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode gerar códigos!");
````


**Resposta:**

Envio em index.js:18413 — `reply`:

````javascript
reply("🚫 Apenas o Dono principal pode gerar códigos!")
````

Envio em index.js:18421 — `reply`:

````javascript
reply(`🤔 Uso: ${prefix}gerarcodigobr <dias|permanente> [id_do_grupo_opcional]`)
````

Envio em index.js:18428 — `reply`:

````javascript
reply('🤔 Duração inválida. Use um número de dias (ex: 7) ou a palavra "permanente".')
````

Envio em index.js:18440 — `reply`:

````javascript
reply('🤔 ID do grupo alvo inválido. Forneça o ID completo (numero@g.us) ou deixe em branco para um código genérico.')
````

Envio em index.js:18445 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:18448 — `reply`:

````javascript
reply("❌ Ocorreu um erro inesperado ao gerar o código.")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18415:
````javascript
parts = q.trim().split(' ')
````

Linha 18416:
````javascript
durationArg = parts[0]?.toLowerCase()
````

Linha 18417:
````javascript
targetGroupArg = parts[1]
````

Linha 18418:
````javascript
durationDays = null
````

Linha 18419:
````javascript
targetGroupId = null
````

Linha 18424:
````javascript
durationDays = 'permanent'
````

Linha 18426:
````javascript
durationDays = parseInt(durationArg)
````

Linha 18432:
````javascript
targetGroupId = targetGroupArg
````

Linha 18434:
````javascript
targetGroupId = targetGroupArg + '@g.us'
````

Linha 18436:
````javascript
mentionedJid = info.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]
````

Linha 18438:
````javascript
targetGroupId = mentionedJid
````

Linha 18444:
````javascript
result = generateActivationCode(durationDays, targetGroupId)
````



### Retorno de generateActivationCode — [start/dados/src/utils/database.js:1175](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1175>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1188:
````javascript
return {
      success: false,
      message: '🤔 Duração inválida para o código! Use um número de dias (ex: 7) ou "permanente".'
    };
````

Linha 1219:
````javascript
return {
      success: true,
      message: message,
      code: code
    };
````

Linha 1225:
````javascript
return {
      success: false,
      message: '😥 Oops! Não consegui salvar o novo código de ativação. Tente gerar novamente!'
    };
````

Montagem dos retornos:

Linha 1176:
````javascript
code = ''
````

Linha 1181:
````javascript
code = crypto.randomBytes(4).toString('hex').toUpperCase()
````

Linha 1184:
````javascript
code = Math.random().toString(16).substring(2, 10).toUpperCase()
````

Linha 1195:
````javascript
targetGroupId = null
````

Linha 1206:
````javascript
message = `🔑 Código de ativação gerado:\n\n*${code}*\n\n`
````

Linha 1208:
````javascript
message += `Duração: Permanente ✨\n`
````

Linha 1211:
````javascript
message += `Duração: ${durationDays} dias ⏳\n`
````

Linha 1215:
````javascript
message += `Grupo Alvo: ${targetGroupId} 🎯\n`
````

Linha 1218:
````javascript
message += `\nEnvie este código no grupo para ativar o aluguel.`
````

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18413: se (!isOwner)
18420: se (!durationArg)
18423: se (durationArg === 'permanente')
18425: se (!isNaN(parseInt(durationArg)) && parseInt(durationArg) > 0)
18430: se (targetGroupArg)
18431: se (targetGroupArg.includes('@g.us'))
18433: se (/^\d+$/.test(targetGroupArg))
18437: se (mentionedJid && mentionedJid.endsWith('@g.us'))
````
Valores/expressões de tempo, custo e recompensa:

````javascript
18416: durationArg = parts[0]?.toLowerCase()
18418: durationDays = null
````
Barreiras locais de papel/contexto:

index.js:18413
````javascript
if (!isOwner) return reply("🚫 Apenas o Dono principal pode gerar códigos!");
````

**Local:** [index.js:18411](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18411>) até linha 18450.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'gerarcodigobr':
      case 'gerarcod':
        if (!isOwner) return reply("🚫 Apenas o Dono principal pode gerar códigos!");
        try {
          const parts = q.trim().split(' ');
          const durationArg = parts[0]?.toLowerCase();
          const targetGroupArg = parts[1];
          let durationDays = null;
          let targetGroupId = null;
          if (!durationArg) {
            return reply(`🤔 Uso: ${prefix}gerarcodigobr <dias|permanente> [id_do_grupo_opcional]`);
          }
          if (durationArg === 'permanente') {
            durationDays = 'permanent';
          } else if (!isNaN(parseInt(durationArg)) && parseInt(durationArg) > 0) {
            durationDays = parseInt(durationArg);
          } else {
            return reply('🤔 Duração inválida. Use um número de dias (ex: 7) ou a palavra "permanente".');
          }
          if (targetGroupArg) {
            if (targetGroupArg.includes('@g.us')) {
              targetGroupId = targetGroupArg;
            } else if (/^\d+$/.test(targetGroupArg)) {
              targetGroupId = targetGroupArg + '@g.us';
            } else {
              const mentionedJid = info.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0];
              if (mentionedJid && mentionedJid.endsWith('@g.us')) {
                targetGroupId = mentionedJid;
              } else {
                return reply('🤔 ID do grupo alvo inválido. Forneça o ID completo (numero@g.us) ou deixe em branco para um código genérico.');
              }
            }
          }
          const result = generateActivationCode(durationDays, targetGroupId);
          await reply(result.message);
        } catch (e) {
          console.error("Erro no comando gerarcodigo:", e);
          await reply("❌ Ocorreu um erro inesperado ao gerar o código.");
        }
        break;
````

### Funções vinculadas

- [generateActivationCode — start/dados/src/utils/database.js:1175](../funcoes/F01262.md)
- [loadActivationCodes — start/dados/src/utils/database.js:1158](../funcoes/F01260.md)
- [isGroupId — start/dados/src/utils/helpers.js:445](../funcoes/F01398.md)
- [saveActivationCodes — start/dados/src/utils/database.js:1164](../funcoes/F01261.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().split`, `q.trim`, `parts[0]?.toLowerCase`, `isNaN`, `parseInt`, `targetGroupArg.includes`, `/^\d+$/.test`, `mentionedJid.endsWith`, `console.error`


# C0239 — !limparaluguel

---
**Comando(s):** `!limparaluguel`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply("Apenas o dono pode usar este comando. 🚫");
````


**Resposta:**

Envio em index.js:18453 — `reply`:

````javascript
reply("Apenas o dono pode usar este comando. 🚫")
````

Envio em index.js:18455 — `reply`:

````javascript
reply("🔄 Iniciando limpeza completa de aluguéis...")
````

Envio em index.js:18495 — `sendMessage`:

````javascript
nazu.sendMessage(groupId, {
                text: `⏰ O aluguel deste grupo (${groupMetadata.subject}) expirou. Estou saindo, mas vocês podem renovar o aluguel entrando em contato com o dono! Até mais! 😊${symbols[Math.floor(Math.random() * symbols.length)]}`
              })
````

Envio em index.js:18504 — `sendMessage`:

````javascript
nazu.sendMessage(admin, {
                    text: `⚠️ Olá, admin do grupo *${groupMetadata.subject}*! O aluguel do grupo expirou, e por isso saí. Para renovar, entre em contato com o dono. Obrigado! ${symbols[Math.floor(Math.random() * symbols.length)]}`
                  })
````

Envio em index.js:18552 — `sendMessage`:

````javascript
nazu.sendMessage(groupId, {
                  text: `👋 Este grupo não possui aluguel registrado. Estou saindo. Até mais! ${symbols[Math.floor(Math.random() * symbols.length)]}`
                })
````

Envio em index.js:18624 — `reply`:

````javascript
reply(summary)
````

Envio em index.js:18627 — `reply`:

````javascript
reply("Ocorreu um erro ao limpar alugueis 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18458:
````javascript
groupsCleaned = 0
````

Linha 18459:
````javascript
groupsExpired = 0
````

Linha 18460:
````javascript
groupsWithoutRental = 0
````

Linha 18461:
````javascript
groupsLeft = []
````

Linha 18462:
````javascript
chatsDeleted = 0
````

Linha 18463:
````javascript
groupConversationsCleared = 0
````

Linha 18464:
````javascript
adminsNotified = 0
````

Linha 18465:
````javascript
symbols = ['✨', '🌟', '⚡', '🔥', '🌈', '🍀', '💫', '🎉']
````

Linha 18484:
````javascript
groupMetadata = await getCachedGroupMetadata(groupId).catch(() => null)
````

Linha 18549:
````javascript
groupMetadata = await getCachedGroupMetadata(groupId).catch(() => null)
````

Linha 18607:
````javascript
summary = `🧹 *Resumo da Limpeza Completa de Aluguéis* 🧹\n\n`
````

Linha 18608:
````javascript
summary += `✅ Grupos removidos dos registros: *${groupsCleaned}*\n`
````

Linha 18609:
````javascript
summary += `⏰ Grupos vencidos processados: *${groupsExpired}*\n`
````

Linha 18610:
````javascript
summary += `🚫 Grupos sem aluguel processados: *${groupsWithoutRental}*\n`
````

Linha 18611:
````javascript
summary += `📩 Administradores notificados: *${adminsNotified}*\n`
````

Linha 18612:
````javascript
summary += `🗑️ Chats excluídos: *${chatsDeleted}*\n`
````

Linha 18613:
````javascript
summary += `🧽 Conversas de grupos limpas: *${groupConversationsCleared}*\n`
````

Linha 18614:
````javascript
summary += `📋 Total de grupos dos quais saí: *${groupsLeft.length}*\n`
````

Linha 18617:
````javascript
summary += `\n📋 *Grupos processados:*\n${groupsLeft.slice(0, 10).map(id => `- ${id.split('@')[0]}`).join('\n')}`
````

Linha 18619:
````javascript
summary += `\n... e mais ${groupsLeft.length - 10} grupos`
````

Linha 18623:
````javascript
summary += `\n\n✨ Limpeza concluída com sucesso!`
````



### Retorno de loadRentalData — [start/dados/src/utils/database.js:1049](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1049>)

### Retorno de getGroupRentalStatus — [start/dados/src/utils/database.js:1078](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1078>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1082:
````javascript
return {
      active: false,
      expiresAt: null,
      permanent: false
    };
````

Linha 1089:
````javascript
return {
      active: true,
      expiresAt: 'permanent',
      permanent: true
    };
````

Linha 1098:
````javascript
return {
        active: true,
        expiresAt: groupInfo.expiresAt,
        permanent: false
      };
````

Linha 1104:
````javascript
return {
        active: false,
        expiresAt: groupInfo.expiresAt,
        permanent: false
      };
````

Linha 1111:
````javascript
return {
    active: false,
    expiresAt: null,
    permanent: false
  };
````

Montagem dos retornos:

Linha 1079:
````javascript
rentalData = loadRentalData()
````

Linha 1080:
````javascript
groupInfo = rentalData.groups[groupId]
````

### Retorno de getCachedGroupMetadata — [index.js:1088](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1088>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 1094:
````javascript
return cached;
````

Linha 1099:
````javascript
return freshData;
````

Montagem dos retornos:

Linha 1090:
````javascript
optimizer = await initializePerformanceOptimizer()
````

Linha 1092:
````javascript
cached = await optimizer.modules.cacheManager.getIndexGroupMeta(groupId)
````

Linha 1097:
````javascript
freshData = await nazu.groupMetadata(groupId).catch(() => ({}))
````

### Retorno de deleteChatByLastMessage — [index.js:1053](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1053>)

### Retorno de clearChatHistorySafe — [index.js:1074](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:1074>)

### Retorno de saveRentalData — [start/dados/src/utils/database.js:1056](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:1056>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18453: se (!isOwner)
18473: se (!currentGroupIds.includes(groupId))
18482: se (rentalStatus.active || rentalStatus.permanent)
18485: se (!groupMetadata)
18517: se (nazu.chatModify)
18527: se (nazu.chatModify)
18544: se (!rentalGroupIds.includes(groupId))
18560: se (nazu.chatModify)
18570: se (nazu.chatModify)
18588: se (nazu.chatModify)
18616: se (groupsLeft.length > 0)
18618: se (groupsLeft.length > 10)
````
Valores/expressões de tempo, custo e recompensa:

````javascript
18501: delay = Math.floor(Math.random() * (500 - 100 + 1)) + 100
18502: setTimeout — intervalo: delay
18536: setTimeout — intervalo: 1000
18579: setTimeout — intervalo: 1000
18595: setTimeout — intervalo: 500
````
Barreiras locais de papel/contexto:

index.js:18453
````javascript
if (!isOwner) return reply("Apenas o dono pode usar este comando. 🚫");
````

**Local:** [index.js:18451](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18451>) até linha 18629.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'limparaluguel':
        try {
          if (!isOwner) return reply("Apenas o dono pode usar este comando. 🚫");
          
          await reply("🔄 Iniciando limpeza completa de aluguéis...");
          
          let rentalData = loadRentalData();
          let groupsCleaned = 0;
          let groupsExpired = 0;
          let groupsWithoutRental = 0;
          let groupsLeft = [];
          let chatsDeleted = 0;
          let groupConversationsCleared = 0;
          let adminsNotified = 0;
          const symbols = ['✨', '🌟', '⚡', '🔥', '🌈', '🍀', '💫', '🎉'];
          
          const currentGroups = await nazu.groupFetchAllParticipating();
          const currentGroupIds = Object.keys(currentGroups);
          const rentalGroupIds = Object.keys(rentalData.groups || {});
          
          // Limpa grupos que não existem mais dos registros
          for (const groupId in rentalData.groups) {
            if (!currentGroupIds.includes(groupId)) {
              delete rentalData.groups[groupId];
              groupsCleaned++;
            }
          }
          
          // Processa grupos com aluguel vencido
          for (const groupId in rentalData.groups) {
            const rentalStatus = getGroupRentalStatus(groupId);
            if (rentalStatus.active || rentalStatus.permanent) continue;
            
            const groupMetadata = await getCachedGroupMetadata(groupId).catch(() => null);
            if (!groupMetadata) {
              delete rentalData.groups[groupId];
              groupsCleaned++;
              continue;
            }
            
            groupsExpired++;
            groupsLeft.push(groupId);
            
            try {
              await nazu.sendMessage(groupId, {
                text: `⏰ O aluguel deste grupo (${groupMetadata.subject}) expirou. Estou saindo, mas vocês podem renovar o aluguel entrando em contato com o dono! Até mais! 😊${symbols[Math.floor(Math.random() * symbols.length)]}`
              });
              
              const admins = groupMetadata.participants.filter(p => p.admin).map(p => p.id);
              for (const admin of admins) {
                const delay = Math.floor(Math.random() * (500 - 100 + 1)) + 100;
                await new Promise(resolve => setTimeout(resolve, delay));
                try {
                  await nazu.sendMessage(admin, {
                    text: `⚠️ Olá, admin do grupo *${groupMetadata.subject}*! O aluguel do grupo expirou, e por isso saí. Para renovar, entre em contato com o dono. Obrigado! ${symbols[Math.floor(Math.random() * symbols.length)]}`
                  });
                  adminsNotified++;
                } catch (e) {
                  console.error(`Erro ao notificar admin ${admin}:`, e.message);
                }
              }
              
              await nazu.groupLeave(groupId);
              
              // Deleta o chat do grupo
              try {
                if (nazu.chatModify) {
                  await deleteChatByLastMessage(groupId);
                  chatsDeleted++;
                }
              } catch (e) {
                console.error(`Erro ao deletar chat ${groupId}:`, e.message);
              }
              
              // Limpa conversa do grupo
              try {
                if (nazu.chatModify) {
                  await clearChatHistorySafe(groupId);
                  groupConversationsCleared++;
                }
              } catch (e) {
                console.error(`Erro ao limpar conversa ${groupId}:`, e.message);
              }
              
              // Delay entre grupos
              await new Promise(resolve => setTimeout(resolve, 1000));
            } catch (e) {
              console.error(`Erro ao processar grupo ${groupId}:`, e.message);
            }
          }
          
          // Processa grupos sem aluguel registrado
          for (const groupId of currentGroupIds) {
            if (!rentalGroupIds.includes(groupId)) {
              groupsWithoutRental++;
              groupsLeft.push(groupId);
              
              try {
                const groupMetadata = await getCachedGroupMetadata(groupId).catch(() => null);
                const groupName = groupMetadata?.subject || 'Grupo desconhecido';
                
                await nazu.sendMessage(groupId, {
                  text: `👋 Este grupo não possui aluguel registrado. Estou saindo. Até mais! ${symbols[Math.floor(Math.random() * symbols.length)]}`
                });
                
                await nazu.groupLeave(groupId);
                
                // Deleta o chat do grupo
                try {
                  if (nazu.chatModify) {
                    await deleteChatByLastMessage(groupId);
                    chatsDeleted++;
                  }
                } catch (e) {
                  console.error(`Erro ao deletar chat ${groupId}:`, e.message);
                }
                
                // Limpa conversa do grupo
                try {
                  if (nazu.chatModify) {
                    await clearChatHistorySafe(groupId);
                    groupConversationsCleared++;
                  }
                } catch (e) {
                  console.error(`Erro ao limpar conversa ${groupId}:`, e.message);
                }
                
                // Delay entre grupos
                await new Promise(resolve => setTimeout(resolve, 1000));
              } catch (e) {
                console.error(`Erro ao processar grupo sem aluguel ${groupId}:`, e.message);
              }
            }
          }
          
          // Limpa todas as conversas de grupo restantes (mantém apenas privadas)
          try {
            if (nazu.chatModify) {
              // Busca todos os grupos restantes e limpa conversas
              const remainingGroups = await nazu.groupFetchAllParticipating();
              for (const groupId of Object.keys(remainingGroups)) {
                try {
                  await clearChatHistorySafe(groupId);
                  groupConversationsCleared++;
                  await new Promise(resolve => setTimeout(resolve, 500));
                } catch (e) {
                  console.error(`Erro ao limpar conversa do grupo ${groupId}:`, e.message);
                }
              }
            }
          } catch (e) {
            console.error('Erro ao limpar conversas de grupos:', e.message);
          }
          
          saveRentalData(rentalData);
          
          let summary = `🧹 *Resumo da Limpeza Completa de Aluguéis* 🧹\n\n`;
          summary += `✅ Grupos removidos dos registros: *${groupsCleaned}*\n`;
          summary += `⏰ Grupos vencidos processados: *${groupsExpired}*\n`;
          summary += `🚫 Grupos sem aluguel processados: *${groupsWithoutRental}*\n`;
          summary += `📩 Administradores notificados: *${adminsNotified}*\n`;
          summary += `🗑️ Chats excluídos: *${chatsDeleted}*\n`;
          summary += `🧽 Conversas de grupos limpas: *${groupConversationsCleared}*\n`;
          summary += `📋 Total de grupos dos quais saí: *${groupsLeft.length}*\n`;
          
          if (groupsLeft.length > 0) {
            summary += `\n📋 *Grupos processados:*\n${groupsLeft.slice(0, 10).map(id => `- ${id.split('@')[0]}`).join('\n')}`;
            if (groupsLeft.length > 10) {
              summary += `\n... e mais ${groupsLeft.length - 10} grupos`;
            }
          }
          
          summary += `\n\n✨ Limpeza concluída com sucesso!`;
          await reply(summary);
        } catch (e) {
          console.error('Erro no comando limparaluguel:', e);
          await reply("Ocorreu um erro ao limpar alugueis 💔");
        }
        break;
````

### Funções vinculadas

- [loadRentalData — start/dados/src/utils/database.js:1049](../funcoes/F01254.md)
- [getGroupRentalStatus — start/dados/src/utils/database.js:1078](../funcoes/F01258.md)
- [getCachedGroupMetadata — index.js:1088](../funcoes/F00031.md)
- [deleteChatByLastMessage — index.js:1053](../funcoes/F00029.md)
- [clearChatHistorySafe — index.js:1074](../funcoes/F00030.md)
- [saveRentalData — start/dados/src/utils/database.js:1056](../funcoes/F01255.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [initializePerformanceOptimizer — index.js:851](../funcoes/F00021.md)
- [getLastMessageInChat — index.js:1029](../funcoes/F00028.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)
- [normalizeMessageTimestamp — index.js:1015](../funcoes/F00027.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`nazu.groupFetchAllParticipating`, `Object.keys`, `currentGroupIds.includes`, `getCachedGroupMetadata(groupId).catch`, `groupsLeft.push`, `Math.floor`, `Math.random`, `groupMetadata.participants.filter(p => p.admin).map`, `groupMetadata.participants.filter`, `setTimeout`, `console.error`, `nazu.groupLeave`, `rentalGroupIds.includes`, `groupsLeft.slice(0, 10).map(id => `- ${id.split('@')[0]}`).join`, `groupsLeft.slice(0, 10).map`, `groupsLeft.slice`, `id.split`


# C0240 — !addautoresponse

---
**Comando(s):** `!addautoresponse` / `!addauto`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:18633 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:18634 — `reply`:

````javascript
reply(`Por favor, forneça a mensagem recebida e a resposta separadas por /. Ex: ${groupPrefix}addauto bom dia/Olá, bom dia!`)
````

Envio em index.js:18636 — `reply`:

````javascript
reply("Formato inválido. Use: mensagem recebida/mensagem do bot")
````

Envio em index.js:18644 — `reply`:

````javascript
reply(`✅ Auto-resposta global adicionada!\nTrigger: ${received}\nResposta: ${response}`)
````

Envio em index.js:18646 — `reply`:

````javascript
reply("😥 Erro ao salvar a auto-resposta. Tente novamente!")
````

Envio em index.js:18650 — `reply`:

````javascript
reply("Ocorreu um erro ao adicionar auto-resposta 💔")
````



### Retorno de addAutoResponse — [start/dados/src/utils/database.js:2409](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2409>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18633: se (!isOwner)
18634: se (!q || !q.includes('/'))
18636: se (!received || !response)
18643: se (await addAutoResponse(from, received, responseData, true))
````
Barreiras locais de papel/contexto:

index.js:18633
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:18630](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18630>) até linha 18652.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addautoresponse':
      case 'addauto':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          if (!q || !q.includes('/')) return reply(`Por favor, forneça a mensagem recebida e a resposta separadas por /. Ex: ${groupPrefix}addauto bom dia/Olá, bom dia!`);
          const [received, response] = q.split('/').map(s => s.trim());
          if (!received || !response) return reply("Formato inválido. Use: mensagem recebida/mensagem do bot");
          
          const responseData = {
            type: 'text',
            content: response
          };
          
          if (await addAutoResponse(from, received, responseData, true)) {
            await reply(`✅ Auto-resposta global adicionada!\nTrigger: ${received}\nResposta: ${response}`);
          } else {
            await reply("😥 Erro ao salvar a auto-resposta. Tente novamente!");
          }
        } catch (e) {
          console.error('Erro no comando addauto:', e);
          await reply("Ocorreu um erro ao adicionar auto-resposta 💔");
        }
        break;
````

### Funções vinculadas

- [addAutoResponse — start/dados/src/utils/database.js:2409](../funcoes/F01320.md)
- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [loadCustomAutoResponses — start/dados/src/utils/database.js:2322](../funcoes/F01312.md)
- [saveCustomAutoResponses — start/dados/src/utils/database.js:2328](../funcoes/F01313.md)
- [loadGroupAutoResponses — start/dados/src/utils/database.js:2390](../funcoes/F01318.md)
- [saveGroupAutoResponses — start/dados/src/utils/database.js:2396](../funcoes/F01319.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.includes`, `q.split('/').map`, `q.split`, `s.trim`, `console.error`


# C0241 — !addautomedia

---
**Comando(s):** `!addautomedia` / `!addautomidia`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:18657 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:18658 — `reply`:

````javascript
reply(`📝 Como usar:\n\n1️⃣ ${groupPrefix}addautomidia [trigger]\n2️⃣ Responda uma mídia (imagem, vídeo, áudio ou sticker)\n3️⃣ Opcionalmente adicione uma legenda\n\nExemplo: ${groupPrefix}addautomidia oi (respondendo uma imagem)`)
````

Envio em index.js:18693 — `reply`:

````javascript
reply('❌ Por favor, responda a uma mídia válida (imagem, vídeo, áudio ou sticker)!')
````

Envio em index.js:18696 — `reply`:

````javascript
reply('❌ Por favor, responda a uma mídia para adicionar como auto-resposta!')
````

Envio em index.js:18700 — `reply`:

````javascript
reply(`✅ Auto-resposta global com mídia adicionada!\nTrigger: ${trigger}\nTipo: ${responseData.type}`)
````

Envio em index.js:18702 — `reply`:

````javascript
reply("😥 Erro ao salvar a auto-resposta. Tente novamente!")
````

Envio em index.js:18706 — `reply`:

````javascript
reply("Ocorreu um erro ao adicionar auto-resposta com mídia 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18660:
````javascript
trigger = q.trim()
````

Linha 18661:
````javascript
responseData = null
````

Linha 18666:
````javascript
imageBuffer = await getFileBuffer(quotedMessageContent.imageMessage, 'image')
````

Linha 18667:
````javascript
responseData = {
                type: 'image',
                buffer: imageBuffer.toString('base64'),
                caption: quotedMessageContent.imageMessage.caption || ''
              }
````

Linha 18673:
````javascript
videoBuffer = await getFileBuffer(quotedMessageContent.videoMessage, 'video')
````

Linha 18674:
````javascript
responseData = {
                type: 'video',
                buffer: videoBuffer.toString('base64'),
                caption: quotedMessageContent.videoMessage.caption || ''
              }
````

Linha 18680:
````javascript
audioBuffer = await getFileBuffer(quotedMessageContent.audioMessage, 'audio')
````

Linha 18681:
````javascript
responseData = {
                type: 'audio',
                buffer: audioBuffer.toString('base64'),
                ptt: quotedMessageContent.audioMessage.ptt || false
              }
````

Linha 18687:
````javascript
stickerBuffer = await getFileBuffer(quotedMessageContent.stickerMessage, 'sticker')
````

Linha 18688:
````javascript
responseData = {
                type: 'sticker',
                buffer: stickerBuffer.toString('base64')
              }
````



### Retorno de getFileBuffer — [index.js:3921](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3921>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3951:
````javascript
return filePath;
````

Linha 3956:
````javascript
return buffer;
````

Montagem dos retornos:

Linha 3927:
````javascript
buffer = Buffer.from([])
````

Linha 3931:
````javascript
buffer = Buffer.concat([buffer, chunk])
````

Linha 3939:
````javascript
tempDir = pathz.join(__dirname, '..', 'database', 'tmp')
````

Linha 3941:
````javascript
fileName = options.fileName || `${Date.now()}_${Math.floor(Math.random() * 10000)}`
````

Linha 3942:
````javascript
extensionMap = {
              image: '.jpg',
              video: '.mp4',
              audio: '.mp3',
              document: '.bin'
            }
````

Linha 3948:
````javascript
extension = extensionMap[mediaType] || '.dat'
````

Linha 3949:
````javascript
filePath = pathz.join(tempDir, fileName + extension)
````

### Retorno de addAutoResponse — [start/dados/src/utils/database.js:2409](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2409>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
ptt: quotedMessageContent.audioMessage.ptt || false (linha 18684)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18657: se (!isOwner)
18658: se (!q)
18664: se (quotedMessageContent)
18665: se (isQuotedImage)
18672: se (isQuotedVideo)
18679: se (isQuotedAudio)
18686: se (isQuotedSticker)
18699: se (await addAutoResponse(from, trigger, responseData, true))
````
Barreiras locais de papel/contexto:

index.js:18657
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:18654](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18654>) até linha 18708.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addautomedia':
      case 'addautomidia':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          if (!q) return reply(`📝 Como usar:\n\n1️⃣ ${groupPrefix}addautomidia [trigger]\n2️⃣ Responda uma mídia (imagem, vídeo, áudio ou sticker)\n3️⃣ Opcionalmente adicione uma legenda\n\nExemplo: ${groupPrefix}addautomidia oi (respondendo uma imagem)`);
          
          const trigger = q.trim();
          let responseData = null;
          
          // Verificar se é resposta a uma mídia
          if (quotedMessageContent) {
            if (isQuotedImage) {
              const imageBuffer = await getFileBuffer(quotedMessageContent.imageMessage, 'image');
              responseData = {
                type: 'image',
                buffer: imageBuffer.toString('base64'),
                caption: quotedMessageContent.imageMessage.caption || ''
              };
            } else if (isQuotedVideo) {
              const videoBuffer = await getFileBuffer(quotedMessageContent.videoMessage, 'video');
              responseData = {
                type: 'video',
                buffer: videoBuffer.toString('base64'),
                caption: quotedMessageContent.videoMessage.caption || ''
              };
            } else if (isQuotedAudio) {
              const audioBuffer = await getFileBuffer(quotedMessageContent.audioMessage, 'audio');
              responseData = {
                type: 'audio',
                buffer: audioBuffer.toString('base64'),
                ptt: quotedMessageContent.audioMessage.ptt || false
              };
            } else if (isQuotedSticker) {
              const stickerBuffer = await getFileBuffer(quotedMessageContent.stickerMessage, 'sticker');
              responseData = {
                type: 'sticker',
                buffer: stickerBuffer.toString('base64')
              };
            } else {
              return reply('❌ Por favor, responda a uma mídia válida (imagem, vídeo, áudio ou sticker)!');
            }
          } else {
            return reply('❌ Por favor, responda a uma mídia para adicionar como auto-resposta!');
          }
          
          if (await addAutoResponse(from, trigger, responseData, true)) {
            await reply(`✅ Auto-resposta global com mídia adicionada!\nTrigger: ${trigger}\nTipo: ${responseData.type}`);
          } else {
            await reply("😥 Erro ao salvar a auto-resposta. Tente novamente!");
          }
        } catch (e) {
          console.error('Erro no comando addautomidia:', e);
          await reply("Ocorreu um erro ao adicionar auto-resposta com mídia 💔");
        }
        break;
````

### Funções vinculadas

- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [addAutoResponse — start/dados/src/utils/database.js:2409](../funcoes/F01320.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)
- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [loadCustomAutoResponses — start/dados/src/utils/database.js:2322](../funcoes/F01312.md)
- [saveCustomAutoResponses — start/dados/src/utils/database.js:2328](../funcoes/F01313.md)
- [loadGroupAutoResponses — start/dados/src/utils/database.js:2390](../funcoes/F01318.md)
- [saveGroupAutoResponses — start/dados/src/utils/database.js:2396](../funcoes/F01319.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `imageBuffer.toString`, `videoBuffer.toString`, `audioBuffer.toString`, `stickerBuffer.toString`, `console.error`


# C0242 — !addautoadm

---
**Comando(s):** `!addautoadm` / `!addautoadmin` / `!autorespostagp`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
````


**Resposta:**

Envio em index.js:18714 — `reply`:

````javascript
reply('🚫 Este comando só funciona em grupos!')
````

Envio em index.js:18715 — `reply`:

````javascript
reply('🚫 Este comando é apenas para administradores do grupo!')
````

Envio em index.js:18722 — `reply`:

````javascript
reply(`Por favor, forneça a mensagem recebida e a resposta separadas por /. Ex: ${groupPrefix}autorespostagp add oi/Olá!`)
````

Envio em index.js:18724 — `reply`:

````javascript
reply("Formato inválido. Use: gatilho/resposta")
````

Envio em index.js:18728 — `reply`:

````javascript
reply(`✅ Auto-resposta do grupo adicionada!\nGatilho: ${received}`)
````

Envio em index.js:18730 — `reply`:

````javascript
reply("😥 Erro ao salvar.")
````

Envio em index.js:18733 — `reply`:

````javascript
reply(`Identifique a resposta para remover. Use ${groupPrefix}autorespostagp list para ver os IDs.`)
````

Envio em index.js:18738 — `reply`:

````javascript
reply('❌ Resposta não encontrada.')
````

Envio em index.js:18741 — `reply`:

````javascript
reply(`✅ Auto-resposta "${found.trigger}" removida!`)
````

Envio em index.js:18743 — `reply`:

````javascript
reply("😥 Erro ao remover.")
````

Envio em index.js:18747 — `reply`:

````javascript
reply('📭 Nenhuma auto-resposta personalizada neste grupo.')
````

Envio em index.js:18752 — `reply`:

````javascript
reply(msg)
````

Envio em index.js:18754 — `reply`:

````javascript
reply(`📝 *Como usar:*\n\n✅ ${groupPrefix}autorespostagp add gatilho/resposta\n❌ ${groupPrefix}autorespostagp remover [gatilho ou ID]\n📋 ${groupPrefix}autorespostagp list`)
````

Envio em index.js:18758 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18717:
````javascript
args = q.trim().split(' ')
````

Linha 18719:
````javascript
subQ = args.slice(1).join(' ')
````

Linha 18735:
````javascript
groupResponses = await loadGroupAutoResponses(from)
````

Linha 18737:
````javascript
found = groupResponses.find(r => r.trigger === normalizar(subQ) || r.id === subQ)
````

Linha 18746:
````javascript
groupResponses = await loadGroupAutoResponses(from)
````

Linha 18748:
````javascript
msg = `📋 *AUTO-RESPOSTAS DO GRUPO*\n\n`
````

Linha 18750:
````javascript
msg += `${i + 1}. *Gatilho:* ${r.trigger}\n   *ID:* ${r.id}\n\n`
````



### Retorno de addAutoResponse — [start/dados/src/utils/database.js:2409](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2409>)

### Retorno de loadGroupAutoResponses — [start/dados/src/utils/database.js:2390](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2390>)

### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

### Retorno de deleteAutoResponse — [start/dados/src/utils/database.js:2434](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2434>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18714: se (!isGroup)
18715: se (!isGroupAdmin)
18721: se (subCommand === 'add')
18722: se (!subQ || !subQ.includes('/'))
18724: se (!received || !response)
18727: se (await addAutoResponse(from, received, responseData, false))
18732: se (subCommand === 'remover' || subCommand === 'remove' || subCommand === 'del')
18733: se (!subQ)
18738: se (!found)
18740: se (await deleteAutoResponse(from, found.id, false))
18745: se (subCommand === 'list' || subCommand === 'lista')
18747: se (groupResponses.length === 0)
````
Barreiras locais de papel/contexto:

index.js:18714
````javascript
if (!isGroup) return reply('🚫 Este comando só funciona em grupos!');
````

index.js:18715
````javascript
if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
````

**Local:** [index.js:18710](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18710>) até linha 18760.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addautoadm':
      case 'addautoadmin':
      case 'autorespostagp':
        try {
          if (!isGroup) return reply('🚫 Este comando só funciona em grupos!');
          if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
          
          const args = q.trim().split(' ');
          const subCommand = args[0].toLowerCase();
          const subQ = args.slice(1).join(' ');

          if (subCommand === 'add') {
            if (!subQ || !subQ.includes('/')) return reply(`Por favor, forneça a mensagem recebida e a resposta separadas por /. Ex: ${groupPrefix}autorespostagp add oi/Olá!`);
            const [received, response] = subQ.split('/').map(s => s.trim());
            if (!received || !response) return reply("Formato inválido. Use: gatilho/resposta");
            
            const responseData = { type: 'text', content: response };
            if (await addAutoResponse(from, received, responseData, false)) {
              await reply(`✅ Auto-resposta do grupo adicionada!\nGatilho: ${received}`);
            } else {
              await reply("😥 Erro ao salvar.");
            }
          } else if (subCommand === 'remover' || subCommand === 'remove' || subCommand === 'del') {
            if (!subQ) return reply(`Identifique a resposta para remover. Use ${groupPrefix}autorespostagp list para ver os IDs.`);
            // No sistema atual, addAutoResponse gera um ID (Date.now())
            const groupResponses = await loadGroupAutoResponses(from);
            // Tenta remover por Gatilho ou por ID
            const found = groupResponses.find(r => r.trigger === normalizar(subQ) || r.id === subQ);
            if (!found) return reply('❌ Resposta não encontrada.');
            
            if (await deleteAutoResponse(from, found.id, false)) {
              await reply(`✅ Auto-resposta "${found.trigger}" removida!`);
            } else {
              await reply("😥 Erro ao remover.");
            }
          } else if (subCommand === 'list' || subCommand === 'lista') {
            const groupResponses = await loadGroupAutoResponses(from);
            if (groupResponses.length === 0) return reply('📭 Nenhuma auto-resposta personalizada neste grupo.');
            let msg = `📋 *AUTO-RESPOSTAS DO GRUPO*\n\n`;
            groupResponses.forEach((r, i) => {
              msg += `${i + 1}. *Gatilho:* ${r.trigger}\n   *ID:* ${r.id}\n\n`;
            });
            await reply(msg);
          } else {
            await reply(`📝 *Como usar:*\n\n✅ ${groupPrefix}autorespostagp add gatilho/resposta\n❌ ${groupPrefix}autorespostagp remover [gatilho ou ID]\n📋 ${groupPrefix}autorespostagp list`);
          }
        } catch (e) {
          console.error('Erro no comando autorespostagp:', e);
          await reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [addAutoResponse — start/dados/src/utils/database.js:2409](../funcoes/F01320.md)
- [loadGroupAutoResponses — start/dados/src/utils/database.js:2390](../funcoes/F01318.md)
- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [deleteAutoResponse — start/dados/src/utils/database.js:2434](../funcoes/F01321.md)
- [loadCustomAutoResponses — start/dados/src/utils/database.js:2322](../funcoes/F01312.md)
- [saveCustomAutoResponses — start/dados/src/utils/database.js:2328](../funcoes/F01313.md)
- [saveGroupAutoResponses — start/dados/src/utils/database.js:2396](../funcoes/F01319.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().split`, `q.trim`, `args[0].toLowerCase`, `args.slice(1).join`, `args.slice`, `subQ.includes`, `subQ.split('/').map`, `subQ.split`, `s.trim`, `groupResponses.find`, `groupResponses.forEach`, `console.error`


# C0243 — !autototag

---
**Comando(s):** `!autototag` / `!autotag`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
````


**Resposta:**

Envio em index.js:18765 — `reply`:

````javascript
reply('🚫 Este comando só funciona em grupos!')
````

Envio em index.js:18766 — `reply`:

````javascript
reply('🚫 Este comando é apenas para administradores do grupo!')
````

Envio em index.js:18773 — `reply`:

````javascript
reply(`Diga a palavra. Ex: ${groupPrefix}autototag add scrimm`)
````

Envio em index.js:18775 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:18777 — `reply`:

````javascript
reply(`Diga a palavra para remover.`)
````

Envio em index.js:18779 — `reply`:

````javascript
reply(result.message)
````

Envio em index.js:18782 — `reply`:

````javascript
reply('📭 Nenhuma palavra configurada para auto-totag.')
````

Envio em index.js:18783 — `reply`:

````javascript
reply(`📋 *GATILHOS DE AUTO-TOTAG:*\n\n• ${keywords.join('\n• ')}`)
````

Envio em index.js:18785 — `reply`:

````javascript
reply(`📝 *Como usar:*\n\n✅ ${groupPrefix}autototag add [palavra]\n❌ ${groupPrefix}autototag remover [palavra]\n📋 ${groupPrefix}autototag list`)
````

Envio em index.js:18789 — `reply`:

````javascript
reply("Ocorreu um erro 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18768:
````javascript
args = q.trim().split(' ')
````

Linha 18770:
````javascript
subQ = args.slice(1).join(' ')
````

Linha 18774:
````javascript
result = addAutoTotag(from, subQ.trim().toLowerCase())
````

Linha 18778:
````javascript
result = deleteAutoTotag(from, subQ.trim().toLowerCase())
````

Linha 18781:
````javascript
keywords = loadGroupAutoTotag(from)
````



### Retorno de addAutoTotag — [start/dados/src/utils/database.js:2504](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2504>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2507:
````javascript
return { success: false, message: 'Esta palavra já está registrada para auto-totag.' };
````

Linha 2510:
````javascript
return { success, message: success ? 'Palavra adicionada com sucesso!' : 'Erro ao salvar.' };
````

Montagem dos retornos:

Linha 2505:
````javascript
totags = loadGroupAutoTotag(groupId)
````

Linha 2509:
````javascript
success = saveGroupAutoTotag(groupId, totags)
````

### Retorno de deleteAutoTotag — [start/dados/src/utils/database.js:2513](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2513>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 2517:
````javascript
return { success: false, message: 'Palavra não encontrada.' };
````

Linha 2519:
````javascript
return { success, message: success ? 'Palavra removida com sucesso!' : 'Erro ao salvar.' };
````

Montagem dos retornos:

Linha 2514:
````javascript
totags = loadGroupAutoTotag(groupId)
````

Linha 2515:
````javascript
normalized = normalizar(keyword)
````

Linha 2516:
````javascript
filtered = totags.filter(t => t !== normalized)
````

Linha 2518:
````javascript
success = saveGroupAutoTotag(groupId, filtered)
````

### Retorno de loadGroupAutoTotag — [start/dados/src/utils/database.js:2485](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2485>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18765: se (!isGroup)
18766: se (!isGroupAdmin)
18772: se (subCommand === 'add')
18773: se (!subQ)
18776: se (subCommand === 'remover' || subCommand === 'remove' || subCommand === 'del')
18777: se (!subQ)
18780: se (subCommand === 'list' || subCommand === 'lista')
18782: se (keywords.length === 0)
````
Barreiras locais de papel/contexto:

index.js:18765
````javascript
if (!isGroup) return reply('🚫 Este comando só funciona em grupos!');
````

index.js:18766
````javascript
if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
````

**Local:** [index.js:18762](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18762>) até linha 18791.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'autototag':
      case 'autotag':
        try {
          if (!isGroup) return reply('🚫 Este comando só funciona em grupos!');
          if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
          
          const args = q.trim().split(' ');
          const subCommand = args[0].toLowerCase();
          const subQ = args.slice(1).join(' ');

          if (subCommand === 'add') {
            if (!subQ) return reply(`Diga a palavra. Ex: ${groupPrefix}autototag add scrimm`);
            const result = addAutoTotag(from, subQ.trim().toLowerCase());
            await reply(result.message);
          } else if (subCommand === 'remover' || subCommand === 'remove' || subCommand === 'del') {
            if (!subQ) return reply(`Diga a palavra para remover.`);
            const result = deleteAutoTotag(from, subQ.trim().toLowerCase());
            await reply(result.message);
          } else if (subCommand === 'list' || subCommand === 'lista') {
            const keywords = loadGroupAutoTotag(from);
            if (keywords.length === 0) return reply('📭 Nenhuma palavra configurada para auto-totag.');
            await reply(`📋 *GATILHOS DE AUTO-TOTAG:*\n\n• ${keywords.join('\n• ')}`);
          } else {
            await reply(`📝 *Como usar:*\n\n✅ ${groupPrefix}autototag add [palavra]\n❌ ${groupPrefix}autototag remover [palavra]\n📋 ${groupPrefix}autototag list`);
          }
        } catch (e) {
          console.error('Erro no comando autototag:', e);
          await reply("Ocorreu um erro 💔");
        }
        break;
````

### Funções vinculadas

- [addAutoTotag — start/dados/src/utils/database.js:2504](../funcoes/F01325.md)
- [deleteAutoTotag — start/dados/src/utils/database.js:2513](../funcoes/F01326.md)
- [loadGroupAutoTotag — start/dados/src/utils/database.js:2485](../funcoes/F01323.md)
- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [saveGroupAutoTotag — start/dados/src/utils/database.js:2491](../funcoes/F01324.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim().split`, `q.trim`, `args[0].toLowerCase`, `args.slice(1).join`, `args.slice`, `subQ.trim().toLowerCase`, `subQ.trim`, `keywords.join`, `console.error`


# C0244 — !addautoadmidia

---
**Comando(s):** `!addautoadmidia` / `!addautoadmmidia`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
````


**Resposta:**

Envio em index.js:18796 — `reply`:

````javascript
reply('🚫 Este comando só funciona em grupos!')
````

Envio em index.js:18797 — `reply`:

````javascript
reply('🚫 Este comando é apenas para administradores do grupo!')
````

Envio em index.js:18798 — `reply`:

````javascript
reply(`📝 Como usar:\n\n1️⃣ ${groupPrefix}addautoadmidia [trigger]\n2️⃣ Responda uma mídia (imagem, vídeo, áudio ou sticker)\n3️⃣ Opcionalmente adicione uma legenda\n\nExemplo: ${groupPrefix}addautoadmidia bemvindo (respondendo uma imagem)`)
````

Envio em index.js:18833 — `reply`:

````javascript
reply('❌ Por favor, responda a uma mídia válida (imagem, vídeo, áudio ou sticker)!')
````

Envio em index.js:18836 — `reply`:

````javascript
reply('❌ Por favor, responda a uma mídia para adicionar como auto-resposta!')
````

Envio em index.js:18840 — `reply`:

````javascript
reply(`✅ Auto-resposta do grupo com mídia adicionada!\nTrigger: ${trigger}\nTipo: ${responseData.type}`)
````

Envio em index.js:18842 — `reply`:

````javascript
reply("😥 Erro ao salvar a auto-resposta. Tente novamente!")
````

Envio em index.js:18846 — `reply`:

````javascript
reply("Ocorreu um erro ao adicionar auto-resposta do grupo com mídia 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18800:
````javascript
trigger = q.trim()
````

Linha 18801:
````javascript
responseData = null
````

Linha 18806:
````javascript
imageBuffer = await getFileBuffer(quotedMessageContent.imageMessage, 'image')
````

Linha 18807:
````javascript
responseData = {
                type: 'image',
                buffer: imageBuffer.toString('base64'),
                caption: quotedMessageContent.imageMessage.caption || ''
              }
````

Linha 18813:
````javascript
videoBuffer = await getFileBuffer(quotedMessageContent.videoMessage, 'video')
````

Linha 18814:
````javascript
responseData = {
                type: 'video',
                buffer: videoBuffer.toString('base64'),
                caption: quotedMessageContent.videoMessage.caption || ''
              }
````

Linha 18820:
````javascript
audioBuffer = await getFileBuffer(quotedMessageContent.audioMessage, 'audio')
````

Linha 18821:
````javascript
responseData = {
                type: 'audio',
                buffer: audioBuffer.toString('base64'),
                ptt: quotedMessageContent.audioMessage.ptt || false
              }
````

Linha 18827:
````javascript
stickerBuffer = await getFileBuffer(quotedMessageContent.stickerMessage, 'sticker')
````

Linha 18828:
````javascript
responseData = {
                type: 'sticker',
                buffer: stickerBuffer.toString('base64')
              }
````



### Retorno de getFileBuffer — [index.js:3921](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:3921>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 3951:
````javascript
return filePath;
````

Linha 3956:
````javascript
return buffer;
````

Montagem dos retornos:

Linha 3927:
````javascript
buffer = Buffer.from([])
````

Linha 3931:
````javascript
buffer = Buffer.concat([buffer, chunk])
````

Linha 3939:
````javascript
tempDir = pathz.join(__dirname, '..', 'database', 'tmp')
````

Linha 3941:
````javascript
fileName = options.fileName || `${Date.now()}_${Math.floor(Math.random() * 10000)}`
````

Linha 3942:
````javascript
extensionMap = {
              image: '.jpg',
              video: '.mp4',
              audio: '.mp3',
              document: '.bin'
            }
````

Linha 3948:
````javascript
extension = extensionMap[mediaType] || '.dat'
````

Linha 3949:
````javascript
filePath = pathz.join(tempDir, fileName + extension)
````

### Retorno de addAutoResponse — [start/dados/src/utils/database.js:2409](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2409>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
ptt: quotedMessageContent.audioMessage.ptt || false (linha 18824)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18796: se (!isGroup)
18797: se (!isGroupAdmin)
18798: se (!q)
18804: se (quotedMessageContent)
18805: se (isQuotedImage)
18812: se (isQuotedVideo)
18819: se (isQuotedAudio)
18826: se (isQuotedSticker)
18839: se (await addAutoResponse(from, trigger, responseData, false))
````
Barreiras locais de papel/contexto:

index.js:18796
````javascript
if (!isGroup) return reply('🚫 Este comando só funciona em grupos!');
````

index.js:18797
````javascript
if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
````

**Local:** [index.js:18793](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18793>) até linha 18848.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addautoadmidia':
      case 'addautoadmmidia':
        try {
          if (!isGroup) return reply('🚫 Este comando só funciona em grupos!');
          if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
          if (!q) return reply(`📝 Como usar:\n\n1️⃣ ${groupPrefix}addautoadmidia [trigger]\n2️⃣ Responda uma mídia (imagem, vídeo, áudio ou sticker)\n3️⃣ Opcionalmente adicione uma legenda\n\nExemplo: ${groupPrefix}addautoadmidia bemvindo (respondendo uma imagem)`);
          
          const trigger = q.trim();
          let responseData = null;
          
          // Verificar se é resposta a uma mídia
          if (quotedMessageContent) {
            if (isQuotedImage) {
              const imageBuffer = await getFileBuffer(quotedMessageContent.imageMessage, 'image');
              responseData = {
                type: 'image',
                buffer: imageBuffer.toString('base64'),
                caption: quotedMessageContent.imageMessage.caption || ''
              };
            } else if (isQuotedVideo) {
              const videoBuffer = await getFileBuffer(quotedMessageContent.videoMessage, 'video');
              responseData = {
                type: 'video',
                buffer: videoBuffer.toString('base64'),
                caption: quotedMessageContent.videoMessage.caption || ''
              };
            } else if (isQuotedAudio) {
              const audioBuffer = await getFileBuffer(quotedMessageContent.audioMessage, 'audio');
              responseData = {
                type: 'audio',
                buffer: audioBuffer.toString('base64'),
                ptt: quotedMessageContent.audioMessage.ptt || false
              };
            } else if (isQuotedSticker) {
              const stickerBuffer = await getFileBuffer(quotedMessageContent.stickerMessage, 'sticker');
              responseData = {
                type: 'sticker',
                buffer: stickerBuffer.toString('base64')
              };
            } else {
              return reply('❌ Por favor, responda a uma mídia válida (imagem, vídeo, áudio ou sticker)!');
            }
          } else {
            return reply('❌ Por favor, responda a uma mídia para adicionar como auto-resposta!');
          }
          
          if (await addAutoResponse(from, trigger, responseData, false)) {
            await reply(`✅ Auto-resposta do grupo com mídia adicionada!\nTrigger: ${trigger}\nTipo: ${responseData.type}`);
          } else {
            await reply("😥 Erro ao salvar a auto-resposta. Tente novamente!");
          }
        } catch (e) {
          console.error('Erro no comando addautoadmidia:', e);
          await reply("Ocorreu um erro ao adicionar auto-resposta do grupo com mídia 💔");
        }
        break;
````

### Funções vinculadas

- [getFileBuffer — index.js:3921](../funcoes/F00089.md)
- [addAutoResponse — start/dados/src/utils/database.js:2409](../funcoes/F01320.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)
- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [loadCustomAutoResponses — start/dados/src/utils/database.js:2322](../funcoes/F01312.md)
- [saveCustomAutoResponses — start/dados/src/utils/database.js:2328](../funcoes/F01313.md)
- [loadGroupAutoResponses — start/dados/src/utils/database.js:2390](../funcoes/F01318.md)
- [saveGroupAutoResponses — start/dados/src/utils/database.js:2396](../funcoes/F01319.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.trim`, `imageBuffer.toString`, `videoBuffer.toString`, `audioBuffer.toString`, `stickerBuffer.toString`, `console.error`


# C0245 — !listautoresponses

---
**Comando(s):** `!listautoresponses` / `!listauto`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:18852 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:18854 — `reply`:

````javascript
reply("📜 Nenhuma auto-resposta global definida.")
````

Envio em index.js:18881 — `reply`:

````javascript
reply(responseText)
````

Envio em index.js:18884 — `reply`:

````javascript
reply("Ocorreu um erro ao listar auto-respostas 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18853:
````javascript
autoResponses = loadCustomAutoResponses()
````

Linha 18856:
````javascript
responseText = `📜 *Auto-Respostas Globais (${autoResponses.length})*\n\n`
````

Linha 18858:
````javascript
trigger = item.trigger || item.received
````

Linha 18859:
````javascript
responseInfo = item.response
````

Linha 18863:
````javascript
responseText += `${index + 1}. 📝 **${trigger}**\n   ↳ ${responseInfo}\n\n`
````

Linha 18866:
````javascript
typeEmoji = {
                text: '📝',
                image: '🖼️',
                video: '🎥',
                audio: '🎵',
                sticker: '🎭'
              }
````

Linha 18873:
````javascript
responseText += `${index + 1}. ${typeEmoji[responseInfo.type] || '📝'} **${trigger}**\n   ↳ Tipo: ${responseInfo.type}`
````

Linha 18875:
````javascript
responseText += `\n   ↳ Legenda: ${responseInfo.caption}`
````

Linha 18877:
````javascript
responseText += `\n\n`
````

Linha 18880:
````javascript
responseText += `🔧 Use ${groupPrefix}delauto [número] para remover`
````



### Retorno de loadCustomAutoResponses — [start/dados/src/utils/database.js:2322](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2322>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: '🖼️' (linha 18868)

video: '🎥' (linha 18869)

audio: '🎵' (linha 18870)

sticker: '🎭' (linha 18871)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18852: se (!isOwner)
18854: se (autoResponses.length === 0)
18861: se (typeof responseInfo === 'string')
18874: se (responseInfo.caption)
````
Barreiras locais de papel/contexto:

index.js:18852
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:18849](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18849>) até linha 18886.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listautoresponses':
      case 'listauto':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          const autoResponses = loadCustomAutoResponses();
          if (autoResponses.length === 0) return reply("📜 Nenhuma auto-resposta global definida.");
          
          let responseText = `📜 *Auto-Respostas Globais (${autoResponses.length})*\n\n`;
          autoResponses.forEach((item, index) => {
            const trigger = item.trigger || item.received;
            const responseInfo = item.response;
            
            if (typeof responseInfo === 'string') {
              // Compatibilidade com sistema antigo
              responseText += `${index + 1}. 📝 **${trigger}**\n   ↳ ${responseInfo}\n\n`;
            } else {
              // Sistema novo com mídia
              const typeEmoji = {
                text: '📝',
                image: '🖼️',
                video: '🎥',
                audio: '🎵',
                sticker: '🎭'
              };
              responseText += `${index + 1}. ${typeEmoji[responseInfo.type] || '📝'} **${trigger}**\n   ↳ Tipo: ${responseInfo.type}`;
              if (responseInfo.caption) {
                responseText += `\n   ↳ Legenda: ${responseInfo.caption}`;
              }
              responseText += `\n\n`;
            }
          });
          responseText += `🔧 Use ${groupPrefix}delauto [número] para remover`;
          await reply(responseText);
        } catch (e) {
          console.error('Erro no comando listauto:', e);
          await reply("Ocorreu um erro ao listar auto-respostas 💔");
        }
        break;
````

### Funções vinculadas

- [loadCustomAutoResponses — start/dados/src/utils/database.js:2322](../funcoes/F01312.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`autoResponses.forEach`, `console.error`


# C0246 — !listautoadm

---
**Comando(s):** `!listautoadm` / `!listautoadmin`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
````


**Resposta:**

Envio em index.js:18891 — `reply`:

````javascript
reply('🚫 Este comando só funciona em grupos!')
````

Envio em index.js:18892 — `reply`:

````javascript
reply('🚫 Este comando é apenas para administradores do grupo!')
````

Envio em index.js:18895 — `reply`:

````javascript
reply("📜 Nenhuma auto-resposta do grupo definida.")
````

Envio em index.js:18919 — `reply`:

````javascript
reply(responseText)
````

Envio em index.js:18922 — `reply`:

````javascript
reply("Ocorreu um erro ao listar auto-respostas do grupo 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18894:
````javascript
autoResponses = loadGroupAutoResponses(from)
````

Linha 18897:
````javascript
responseText = `📜 *Auto-Respostas do Grupo (${autoResponses.length})*\n\n`
````

Linha 18899:
````javascript
responseInfo = item.response
````

Linha 18902:
````javascript
responseText += `${index + 1}. 📝 **${item.trigger}**\n   ↳ ${responseInfo}\n\n`
````

Linha 18904:
````javascript
typeEmoji = {
                text: '📝',
                image: '🖼️',
                video: '🎥',
                audio: '🎵',
                sticker: '🎭'
              }
````

Linha 18911:
````javascript
responseText += `${index + 1}. ${typeEmoji[responseInfo.type] || '📝'} **${item.trigger}**\n   ↳ Tipo: ${responseInfo.type}`
````

Linha 18913:
````javascript
responseText += `\n   ↳ Legenda: ${responseInfo.caption}`
````

Linha 18915:
````javascript
responseText += `\n\n`
````

Linha 18918:
````javascript
responseText += `🔧 Use ${groupPrefix}delautoadm [número] para remover`
````



### Retorno de loadGroupAutoResponses — [start/dados/src/utils/database.js:2390](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2390>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: '🖼️' (linha 18906)

video: '🎥' (linha 18907)

audio: '🎵' (linha 18908)

sticker: '🎭' (linha 18909)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18891: se (!isGroup)
18892: se (!isGroupAdmin)
18895: se (autoResponses.length === 0)
18901: se (typeof responseInfo === 'string')
18912: se (responseInfo.caption)
````
Barreiras locais de papel/contexto:

index.js:18891
````javascript
if (!isGroup) return reply('🚫 Este comando só funciona em grupos!');
````

index.js:18892
````javascript
if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
````

**Local:** [index.js:18888](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18888>) até linha 18924.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'listautoadm':
      case 'listautoadmin':
        try {
          if (!isGroup) return reply('🚫 Este comando só funciona em grupos!');
          if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
          
          const autoResponses = loadGroupAutoResponses(from);
          if (autoResponses.length === 0) return reply("📜 Nenhuma auto-resposta do grupo definida.");
          
          let responseText = `📜 *Auto-Respostas do Grupo (${autoResponses.length})*\n\n`;
          autoResponses.forEach((item, index) => {
            const responseInfo = item.response;
            
            if (typeof responseInfo === 'string') {
              responseText += `${index + 1}. 📝 **${item.trigger}**\n   ↳ ${responseInfo}\n\n`;
            } else {
              const typeEmoji = {
                text: '📝',
                image: '🖼️',
                video: '🎥',
                audio: '🎵',
                sticker: '🎭'
              };
              responseText += `${index + 1}. ${typeEmoji[responseInfo.type] || '📝'} **${item.trigger}**\n   ↳ Tipo: ${responseInfo.type}`;
              if (responseInfo.caption) {
                responseText += `\n   ↳ Legenda: ${responseInfo.caption}`;
              }
              responseText += `\n\n`;
            }
          });
          responseText += `🔧 Use ${groupPrefix}delautoadm [número] para remover`;
          await reply(responseText);
        } catch (e) {
          console.error('Erro no comando listautoadm:', e);
          await reply("Ocorreu um erro ao listar auto-respostas do grupo 💔");
        }
        break;
````

### Funções vinculadas

- [loadGroupAutoResponses — start/dados/src/utils/database.js:2390](../funcoes/F01318.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`autoResponses.forEach`, `console.error`


# C0247 — !delautoresponse

---
**Comando(s):** `!delautoresponse` / `!delauto`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:18928 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:18929 — `reply`:

````javascript
reply(`Por favor, forneça o número da auto-resposta a ser removida. Ex: ${groupPrefix}delauto 1`)
````

Envio em index.js:18932 — `reply`:

````javascript
reply(`❌ Número inválido. Use ${groupPrefix}listauto para ver a lista.`)
````

Envio em index.js:18936 — `reply`:

````javascript
reply(`🗑️ Auto-resposta global removida:\nTrigger: ${trigger}`)
````

Envio em index.js:18938 — `reply`:

````javascript
reply("😥 Erro ao remover a auto-resposta. Tente novamente!")
````

Envio em index.js:18942 — `reply`:

````javascript
reply("Ocorreu um erro ao remover auto-resposta 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18930:
````javascript
index = parseInt(q) - 1
````

Linha 18931:
````javascript
autoResponses = loadCustomAutoResponses()
````

Linha 18933:
````javascript
removed = autoResponses.splice(index, 1)[0]
````

Linha 18935:
````javascript
trigger = removed.trigger || removed.received
````



### Retorno de loadCustomAutoResponses — [start/dados/src/utils/database.js:2322](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2322>)

### Retorno de saveCustomAutoResponses — [start/dados/src/utils/database.js:2328](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2328>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18928: se (!isOwner)
18929: se (!q || isNaN(parseInt(q)))
18932: se (index < 0 || index >= autoResponses.length)
18934: se (saveCustomAutoResponses(autoResponses))
````
Barreiras locais de papel/contexto:

index.js:18928
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:18925](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18925>) até linha 18944.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'delautoresponse':
      case 'delauto':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          if (!q || isNaN(parseInt(q))) return reply(`Por favor, forneça o número da auto-resposta a ser removida. Ex: ${groupPrefix}delauto 1`);
          const index = parseInt(q) - 1;
          const autoResponses = loadCustomAutoResponses();
          if (index < 0 || index >= autoResponses.length) return reply(`❌ Número inválido. Use ${groupPrefix}listauto para ver a lista.`);
          const removed = autoResponses.splice(index, 1)[0];
          if (saveCustomAutoResponses(autoResponses)) {
            const trigger = removed.trigger || removed.received;
            await reply(`🗑️ Auto-resposta global removida:\nTrigger: ${trigger}`);
          } else {
            await reply("😥 Erro ao remover a auto-resposta. Tente novamente!");
          }
        } catch (e) {
          console.error('Erro no comando delauto:', e);
          await reply("Ocorreu um erro ao remover auto-resposta 💔");
        }
        break;
````

### Funções vinculadas

- [loadCustomAutoResponses — start/dados/src/utils/database.js:2322](../funcoes/F01312.md)
- [saveCustomAutoResponses — start/dados/src/utils/database.js:2328](../funcoes/F01313.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`isNaN`, `parseInt`, `autoResponses.splice`, `console.error`


# C0248 — !delautoadm

---
**Comando(s):** `!delautoadm` / `!delautoadmin`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
````


**Resposta:**

Envio em index.js:18949 — `reply`:

````javascript
reply('🚫 Este comando só funciona em grupos!')
````

Envio em index.js:18950 — `reply`:

````javascript
reply('🚫 Este comando é apenas para administradores do grupo!')
````

Envio em index.js:18951 — `reply`:

````javascript
reply(`Por favor, forneça o número da auto-resposta a ser removida. Ex: ${groupPrefix}delautoadm 1`)
````

Envio em index.js:18954 — `reply`:

````javascript
reply(`❌ Número inválido. Use ${groupPrefix}listautoadm para ver a lista.`)
````

Envio em index.js:18957 — `reply`:

````javascript
reply(`🗑️ Auto-resposta do grupo removida:\nTrigger: ${removed.trigger}`)
````

Envio em index.js:18959 — `reply`:

````javascript
reply("😥 Erro ao remover a auto-resposta. Tente novamente!")
````

Envio em index.js:18963 — `reply`:

````javascript
reply("Ocorreu um erro ao remover auto-resposta do grupo 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18952:
````javascript
index = parseInt(q) - 1
````

Linha 18953:
````javascript
autoResponses = loadGroupAutoResponses(from)
````

Linha 18955:
````javascript
removed = autoResponses.splice(index, 1)[0]
````



### Retorno de loadGroupAutoResponses — [start/dados/src/utils/database.js:2390](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2390>)

### Retorno de saveGroupAutoResponses — [start/dados/src/utils/database.js:2396](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2396>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18949: se (!isGroup)
18950: se (!isGroupAdmin)
18951: se (!q || isNaN(parseInt(q)))
18954: se (index < 0 || index >= autoResponses.length)
18956: se (saveGroupAutoResponses(from, autoResponses))
````
Barreiras locais de papel/contexto:

index.js:18949
````javascript
if (!isGroup) return reply('🚫 Este comando só funciona em grupos!');
````

index.js:18950
````javascript
if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
````

**Local:** [index.js:18946](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18946>) até linha 18965.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'delautoadm':
      case 'delautoadmin':
        try {
          if (!isGroup) return reply('🚫 Este comando só funciona em grupos!');
          if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
          if (!q || isNaN(parseInt(q))) return reply(`Por favor, forneça o número da auto-resposta a ser removida. Ex: ${groupPrefix}delautoadm 1`);
          const index = parseInt(q) - 1;
          const autoResponses = loadGroupAutoResponses(from);
          if (index < 0 || index >= autoResponses.length) return reply(`❌ Número inválido. Use ${groupPrefix}listautoadm para ver a lista.`);
          const removed = autoResponses.splice(index, 1)[0];
          if (saveGroupAutoResponses(from, autoResponses)) {
            await reply(`🗑️ Auto-resposta do grupo removida:\nTrigger: ${removed.trigger}`);
          } else {
            await reply("😥 Erro ao remover a auto-resposta. Tente novamente!");
          }
        } catch (e) {
          console.error('Erro no comando delautoadm:', e);
          await reply("Ocorreu um erro ao remover auto-resposta do grupo 💔");
        }
        break;
````

### Funções vinculadas

- [loadGroupAutoResponses — start/dados/src/utils/database.js:2390](../funcoes/F01318.md)
- [saveGroupAutoResponses — start/dados/src/utils/database.js:2396](../funcoes/F01319.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`isNaN`, `parseInt`, `autoResponses.splice`, `console.error`


# C0249 — !autoresponses

---
**Comando(s):** `!autoresponses` / `!autorespostas`

**Permissão:** Admin do grupo.

````javascript
if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
````


**Resposta:**

Envio em index.js:18970 — `reply`:

````javascript
reply('🚫 Este comando só funciona em grupos!')
````

Envio em index.js:18971 — `reply`:

````javascript
reply('🚫 Este comando é apenas para administradores do grupo!')
````

Envio em index.js:19038 — `reply`:

````javascript
reply(responseText)
````

Envio em index.js:19041 — `reply`:

````javascript
reply("Ocorreu um erro ao listar auto-respostas 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 18973:
````javascript
globalResponses = loadCustomAutoResponses()
````

Linha 18974:
````javascript
groupResponses = loadGroupAutoResponses(from)
````

Linha 18976:
````javascript
responseText = `📋 *Sistema de Auto-Respostas*\n\n`
````

Linha 18979:
````javascript
responseText += `🌍 **Auto-Respostas Globais (${globalResponses.length})**\n`
````

Linha 18981:
````javascript
trigger = item.trigger || item.received
````

Linha 18982:
````javascript
responseInfo = item.response
````

Linha 18985:
````javascript
responseText += `${index + 1}. 📝 ${trigger}\n`
````

Linha 18987:
````javascript
typeEmoji = {
                  text: '📝',
                  image: '🖼️',
                  video: '🎥',
                  audio: '🎵',
                  sticker: '🎭'
                }
````

Linha 18994:
````javascript
responseText += `${index + 1}. ${typeEmoji[responseInfo.type] || '📝'} ${trigger}\n`
````

Linha 18997:
````javascript
responseText += '\n'
````

Linha 19001:
````javascript
responseText += `👥 **Auto-Respostas do Grupo (${groupResponses.length})**\n`
````

Linha 19003:
````javascript
responseInfo = item.response
````

Linha 19006:
````javascript
responseText += `${index + 1}. 📝 ${item.trigger}\n`
````

Linha 19008:
````javascript
typeEmoji = {
                  text: '📝',
                  image: '🖼️',
                  video: '🎥',
                  audio: '🎵',
                  sticker: '🎭'
                }
````

Linha 19015:
````javascript
responseText += `${index + 1}. ${typeEmoji[responseInfo.type] || '📝'} ${item.trigger}\n`
````

Linha 19018:
````javascript
responseText += '\n'
````

Linha 19022:
````javascript
responseText += '📜 Nenhuma auto-resposta configurada.\n\n'
````

Linha 19025:
````javascript
responseText += `📝 **Comandos Disponíveis:**\n`
````

Linha 19026:
````javascript
responseText += `• ${groupPrefix}addautoadm [trigger]/[resposta] - Adicionar texto\n`
````

Linha 19027:
````javascript
responseText += `• ${groupPrefix}addautoadmidia [trigger] - Adicionar mídia\n`
````

Linha 19028:
````javascript
responseText += `• ${groupPrefix}listautoadm - Listar do grupo\n`
````

Linha 19029:
````javascript
responseText += `• ${groupPrefix}delautoadm [número] - Remover do grupo\n\n`
````

Linha 19032:
````javascript
responseText += `🔧 **Comandos do Dono:**\n`
````

Linha 19033:
````javascript
responseText += `• ${groupPrefix}addauto [trigger]/[resposta] - Adicionar global\n`
````

Linha 19034:
````javascript
responseText += `• ${groupPrefix}addautomidia [trigger] - Adicionar mídia global\n`
````

Linha 19035:
````javascript
responseText += `• ${groupPrefix}listauto - Listar globais`
````



### Retorno de loadCustomAutoResponses — [start/dados/src/utils/database.js:2322](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2322>)

### Retorno de loadGroupAutoResponses — [start/dados/src/utils/database.js:2390](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2390>)

**Mídia:**

Expressões de mídia e origem encontradas (não presumir que todos os ramos enviam mídia):

````javascript
image: '🖼️' (linha 18989)

video: '🎥' (linha 18990)

audio: '🎵' (linha 18991)

sticker: '🎭' (linha 18992)

image: '🖼️' (linha 19010)

video: '🎥' (linha 19011)

audio: '🎵' (linha 19012)

sticker: '🎭' (linha 19013)
````


**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
18970: se (!isGroup)
18971: se (!isGroupAdmin)
18978: se (globalResponses.length > 0)
18984: se (typeof responseInfo === 'string')
19000: se (groupResponses.length > 0)
19005: se (typeof responseInfo === 'string')
19021: se (globalResponses.length === 0 && groupResponses.length === 0)
19031: se (isOwner)
````
Barreiras locais de papel/contexto:

index.js:18970
````javascript
if (!isGroup) return reply('🚫 Este comando só funciona em grupos!');
````

index.js:18971
````javascript
if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
````

**Local:** [index.js:18967](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:18967>) até linha 19043.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'autoresponses':
      case 'autorespostas':
        try {
          if (!isGroup) return reply('🚫 Este comando só funciona em grupos!');
          if (!isGroupAdmin) return reply('🚫 Este comando é apenas para administradores do grupo!');
          
          const globalResponses = loadCustomAutoResponses();
          const groupResponses = loadGroupAutoResponses(from);
          
          let responseText = `📋 *Sistema de Auto-Respostas*\n\n`;
          
          if (globalResponses.length > 0) {
            responseText += `🌍 **Auto-Respostas Globais (${globalResponses.length})**\n`;
            globalResponses.forEach((item, index) => {
              const trigger = item.trigger || item.received;
              const responseInfo = item.response;
              
              if (typeof responseInfo === 'string') {
                responseText += `${index + 1}. 📝 ${trigger}\n`;
              } else {
                const typeEmoji = {
                  text: '📝',
                  image: '🖼️',
                  video: '🎥',
                  audio: '🎵',
                  sticker: '🎭'
                };
                responseText += `${index + 1}. ${typeEmoji[responseInfo.type] || '📝'} ${trigger}\n`;
              }
            });
            responseText += '\n';
          }
          
          if (groupResponses.length > 0) {
            responseText += `👥 **Auto-Respostas do Grupo (${groupResponses.length})**\n`;
            groupResponses.forEach((item, index) => {
              const responseInfo = item.response;
              
              if (typeof responseInfo === 'string') {
                responseText += `${index + 1}. 📝 ${item.trigger}\n`;
              } else {
                const typeEmoji = {
                  text: '📝',
                  image: '🖼️',
                  video: '🎥',
                  audio: '🎵',
                  sticker: '🎭'
                };
                responseText += `${index + 1}. ${typeEmoji[responseInfo.type] || '📝'} ${item.trigger}\n`;
              }
            });
            responseText += '\n';
          }
          
          if (globalResponses.length === 0 && groupResponses.length === 0) {
            responseText += '📜 Nenhuma auto-resposta configurada.\n\n';
          }
          
          responseText += `📝 **Comandos Disponíveis:**\n`;
          responseText += `• ${groupPrefix}addautoadm [trigger]/[resposta] - Adicionar texto\n`;
          responseText += `• ${groupPrefix}addautoadmidia [trigger] - Adicionar mídia\n`;
          responseText += `• ${groupPrefix}listautoadm - Listar do grupo\n`;
          responseText += `• ${groupPrefix}delautoadm [número] - Remover do grupo\n\n`;
          
          if (isOwner) {
            responseText += `🔧 **Comandos do Dono:**\n`;
            responseText += `• ${groupPrefix}addauto [trigger]/[resposta] - Adicionar global\n`;
            responseText += `• ${groupPrefix}addautomidia [trigger] - Adicionar mídia global\n`;
            responseText += `• ${groupPrefix}listauto - Listar globais`;
          }
          
          await reply(responseText);
        } catch (e) {
          console.error('Erro no comando autoresponses:', e);
          await reply("Ocorreu um erro ao listar auto-respostas 💔");
        }
        break;
````

### Funções vinculadas

- [loadCustomAutoResponses — start/dados/src/utils/database.js:2322](../funcoes/F01312.md)
- [loadGroupAutoResponses — start/dados/src/utils/database.js:2390](../funcoes/F01318.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`globalResponses.forEach`, `groupResponses.forEach`, `console.error`


# C0250 — !addnoprefix

---
**Comando(s):** `!addnoprefix` / `!addnopref`

**Permissão:** Somente dono.

````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````


**Resposta:**

Envio em index.js:19047 — `reply`:

````javascript
reply(OWNER_ONLY_MESSAGE)
````

Envio em index.js:19048 — `reply`:

````javascript
reply(`Por favor, forneça a mensagem e o comando separados por /. Ex: ${groupPrefix}addnoprefix f/grupo f\nVocê pode incluir parâmetros fixos no comando!`)
````

Envio em index.js:19051 — `reply`:

````javascript
reply("Formato inválido. Use: mensagem/comando [parâmetros]")
````

Envio em index.js:19059 — `reply`:

````javascript
reply(`A mensagem "${trigger.trim()}" já está mapeada para um comando.`)
````

Envio em index.js:19073 — `reply`:

````javascript
reply(`✅ Comando sem prefixo adicionado!\nMensagem: ${trigger.trim()}\nComando: ${targetCommand}`)
````

Envio em index.js:19075 — `reply`:

````javascript
reply("😥 Erro ao salvar o comando sem prefixo. Tente novamente!")
````

Envio em index.js:19079 — `reply`:

````javascript
reply("Ocorreu um erro ao adicionar comando sem prefixo 💔")
````

Montagem das variáveis usadas nos envios (expressões originais; condições e ordem no bloco integral):

Linha 19050:
````javascript
targetCommand = commandParts.join('/').trim()
````



### Retorno de loadNoPrefixCommands — [start/dados/src/utils/database.js:2623](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2623>)

### Retorno de normalizar — [start/dados/src/utils/helpers.js:215](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/helpers.js:215>)

Retornos literais que podem compor a resposta do chamador (também incluem resultados/erros de serviço):

Linha 216:
````javascript
return '';
````

### Retorno de saveNoPrefixCommands — [start/dados/src/utils/database.js:2629](<C:/Users/erikt/Downloads/Gameverse_BOT/start/dados/src/utils/database.js:2629>)

**Mídia:**

Nenhuma mídia explícita no bloco; conferir funções vinculadas quando houver delegação.

**Especial:**

As condições, números, custos e temporizadores estão preservados literalmente no bloco integral abaixo e nas dependências. Os filtros globais são documentados em [REGRAS-GLOBAIS](../REGRAS-GLOBAIS.md).

Condições de execução (todos os if locais, inclusive erros):

````javascript
19047: se (!isOwner)
19048: se (!q || !q.includes('/'))
19051: se (!trigger.trim() || !targetCommand)
19058: se (noPrefixCommands.some(cmd => cmd.trigger === trigger.trim()))
19070: se (saveNoPrefixCommands(noPrefixCommands))
````
Barreiras locais de papel/contexto:

index.js:19047
````javascript
if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
````

**Local:** [index.js:19044](<C:/Users/erikt/Downloads/Gameverse_BOT/index.js:19044>) até linha 19081.

### Bloco integral — inclui mensagens, ramificações e regras

````javascript
case 'addnoprefix':
      case 'addnopref':
        try {
          if (!isOwner) return reply(OWNER_ONLY_MESSAGE);
          if (!q || !q.includes('/')) return reply(`Por favor, forneça a mensagem e o comando separados por /. Ex: ${groupPrefix}addnoprefix f/grupo f\nVocê pode incluir parâmetros fixos no comando!`);
          const [trigger, ...commandParts] = q.split('/');
          const targetCommand = commandParts.join('/').trim();
          if (!trigger.trim() || !targetCommand) return reply("Formato inválido. Use: mensagem/comando [parâmetros]");
          // Otimização: Cache de comandos sem prefixo
          const noPrefixCommands = await optimizer.memoize(
            `noprefix:${from}`,
            () => Promise.resolve(loadNoPrefixCommands()),
            10000 // 10 segundos
          );
          if (noPrefixCommands.some(cmd => cmd.trigger === trigger.trim())) {
            return reply(`A mensagem "${trigger.trim()}" já está mapeada para um comando.`);
          }
          const commandWords = targetCommand.split(' ');
          const baseCommand = normalizar(commandWords[0]);
          const fixedParams = commandWords.slice(1).join(' ');
          
          noPrefixCommands.push({
            trigger: trigger.trim(),
            command: baseCommand,
            fixedParams: fixedParams || ''
          });
          if (saveNoPrefixCommands(noPrefixCommands)) {
            // Invalida cache após salvar
            optimizer.clearStatic(`noprefix:${from}`);
            await reply(`✅ Comando sem prefixo adicionado!\nMensagem: ${trigger.trim()}\nComando: ${targetCommand}`);
          } else {
            await reply("😥 Erro ao salvar o comando sem prefixo. Tente novamente!");
          }
        } catch (e) {
          console.error('Erro no comando addnoprefix:', e);
          await reply("Ocorreu um erro ao adicionar comando sem prefixo 💔");
        }
        break;
````

### Funções vinculadas

- [loadNoPrefixCommands — start/dados/src/utils/database.js:2623](../funcoes/F01329.md)
- [normalizar — start/dados/src/utils/helpers.js:215](../funcoes/F01388.md)
- [saveNoPrefixCommands — start/dados/src/utils/database.js:2629](../funcoes/F01330.md)
- [loadJsonFile — start/dados/src/utils/helpers.js:521](../funcoes/F01408.md)
- [ensureDirectoryExists — start/dados/src/utils/helpers.js:489](../funcoes/F01406.md)

### Chamadas não vinculadas automaticamente

Inclui APIs de bibliotecas, métodos de objetos e ligações dinâmicas. Não foram executadas. Esta lista é uma limitação explícita da resolução semântica, não indica automaticamente arquivo ausente.

`q.includes`, `q.split`, `commandParts.join('/').trim`, `commandParts.join`, `trigger.trim`, `optimizer.memoize`, `Promise.resolve`, `noPrefixCommands.some`, `targetCommand.split`, `commandWords.slice(1).join`, `commandWords.slice`, `noPrefixCommands.push`, `optimizer.clearStatic`, `console.error`
