# Backups: local + Cloudflare R2

O Gameverse não usa Google Drive para backup, credenciais nem download de arquivos.

## Destinos

- Local temporário: `dados/database/backups/`, com retenção padrão de 24 snapshots horários.
- Remoto: bucket Cloudflare R2, prefixo `backups/gameverse/`, com retenção padrão de 168 snapshots horários (sete dias).

## Variáveis necessárias

```env
R2_ENDPOINT_URL=https://<account-id>.r2.cloudflarestorage.com
R2_ACCESS_KEY_ID=<access-key>
R2_SECRET_ACCESS_KEY=<secret>
R2_BUCKET=<bucket-privado>
BACKUP_R2_ENABLED=true
BACKUP_MAX_LOCAL=24
BACKUP_MAX_R2=168
```

O bucket deve permanecer privado. O bot envia um `.tar.gz` contendo o SQLite e os JSONs operacionais de `dados/database/`; não cria link público. A pasta `qr-code/` (sessão Baileys do WhatsApp) é excluída deliberadamente. Se as credenciais R2 estiverem ausentes, o snapshot continua local e o comando de backup informa o motivo.

## Operação

- Automático: uma vez por hora.
- Manual (somente dono): `!pkbackup` ou `!backupdb`.
- Antes de compactar, o SQLite executa `wal_checkpoint(PASSIVE)` para reduzir risco de snapshot inconsistente sem interromper o bot.

O histórico antigo do Google Drive não é apagado automaticamente por este código. Se houver arquivos antigos na conta, eles podem ser apagados manualmente depois de confirmar o primeiro backup no R2.

## Mídias estáticas

GIFs, imagens, vídeos, áudios, arenas e sprites locais são separados dos backups
de dados. O carregamento do bot restaura os assets que já existem em
`legacy-media/` no R2. Para fazer a primeira carga ou incluir novos assets,
execute no diretório `start/` com as variáveis R2 configuradas:

```powershell
npm run r2:media:check   # lista o que seria enviado, sem alterar o bucket
npm run r2:media:upload  # envia somente arquivos ausentes ou alterados
```

O envio cobre exclusivamente `dados/midias/`, `biomapokemon/` e
`dadospokeapi/images/`. Não envia `dados/database/`, QR/session do WhatsApp,
logs ou arquivos `.env`. É idempotente: arquivos com o mesmo tamanho no R2
são ignorados; use `node scripts/upload-r2-media.js --force` somente para
reenviar deliberadamente todos os assets.
