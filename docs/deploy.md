# Deploy na VPS

O deploy é manual, pelo botão do workflow `.github/workflows/deploy.yml`.

```text
botão → CI → imagem → smoke test → GHCR → VPS baixa → candidato → troca
visitante → Cloudflare → túnel (cloudflared) → 127.0.0.1:3000
```

## Como funciona

1. O workflow valida a ref escolhida com a mesma CI dos PRs.
2. Gera a imagem com o SHA do commit na tag, testa e envia para o GHCR, o registro de imagens do GitHub.
3. Envia por SSH só as variáveis, um acesso temporário ao registro e `scripts/deploy-podman.sh`. A VPS baixa a imagem
   e confere o digest. Ela não faz build.
4. O script sobe um container candidato, sem porta exposta, e espera a home responder.
5. Só então troca o container ativo, com alguns segundos de queda. Se o novo falhar, o anterior volta.

A VPS guarda duas imagens: `portfolio-dev:active` e `portfolio-dev:previous`.

## Preparar a VPS (uma vez)

Exemplo para Debian/Ubuntu:

```bash
sudo apt install podman uidmap
sudo adduser --disabled-password --gecos "" deploy
sudo loginctl enable-linger deploy
```

O usuário `deploy` não precisa de `sudo`. Para os containers voltarem depois de um reboot:

```bash
sudo -u deploy XDG_RUNTIME_DIR=/run/user/$(id -u deploy) systemctl --user enable podman-restart.service
```

No PC, crie uma chave só para o deploy e coloque a parte pública em `/home/deploy/.ssh/authorized_keys`:

```bash
ssh-keygen -t ed25519 -N "" -C portfolio-deploy -f ~/.ssh/portfolio_deploy
```

### Túnel da Cloudflare

O `cloudflared` abre a conexão de dentro da VPS para a Cloudflare. As portas 80 e 443 ficam fechadas, e o DNS não
mostra o IP do servidor. Instale pelo repositório oficial:

```bash
sudo mkdir -p --mode=0755 /usr/share/keyrings
curl -fsSL https://pkg.cloudflare.com/cloudflare-main.gpg | sudo tee /usr/share/keyrings/cloudflare-main.gpg >/dev/null
echo 'deb [signed-by=/usr/share/keyrings/cloudflare-main.gpg] https://pkg.cloudflare.com/cloudflared any main' | sudo tee /etc/apt/sources.list.d/cloudflared.list
sudo apt update && sudo apt install cloudflared
```

No painel da Cloudflare, crie um túnel do tipo `cloudflared` e rode na VPS o comando de instalação do serviço que
ele mostrar. O token desse comando funciona como senha: não o coloque no repositório nem em issues.

O endereço público só entra depois do primeiro deploy, em [Publicar](#publicar).

Na zona do domínio, ligue *Always Use HTTPS* e desligue *Email Address Obfuscation*, que altera o HTML da página e
pode causar erro de hidratação no React.

A Cloudflare envia o IP do visitante em `CF-Connecting-IP`, que o site usa para limitar as mensagens do formulário.

## Configurar o GitHub (uma vez)

Em *Settings → Environments*, crie `production` e limite os deploys à branch `main`.

| Nome | Tipo | Obrigatório | Valor |
| --- | --- | --- | --- |
| `DEPLOY_HOST` | secret | sim | IP ou domínio da VPS |
| `DEPLOY_USER` | secret | sim | `deploy` |
| `DEPLOY_PORT` | secret | não | Porta do SSH; padrão 22 |
| `DEPLOY_SSH_KEY` | secret | sim | Conteúdo da chave privada `portfolio_deploy` |
| `DEPLOY_KNOWN_HOSTS` | secret | sim | Saída de `ssh-keyscan -p PORTA HOST`, conferida com a chave da VPS |
| `STATS_GITHUB_TOKEN` | secret | não | Vira `GITHUB_TOKEN` no site; o prefixo `GITHUB_` é reservado |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | secret | não | Ver [Configuração](configuracao.md) |
| `APP_PORT` | variable | não | Porta local na VPS; padrão 3000 |

## Publicar

*Actions → Deploy → Run workflow*, a partir da `main`, com a ref desejada.

No primeiro deploy, teste na VPS antes de abrir o site ao público:

```bash
curl -I http://127.0.0.1:3000/
```

Depois, no túnel, adicione o endereço público `aquino-dev.com.br` apontando para `http://localhost:3000`. A Cloudflare
cria o registro DNS e cuida do certificado. Não crie um registro `A` com o IP da VPS.

Se usar outra porta em `APP_PORT`, mude também no túnel.

Depois do primeiro envio, deixe o pacote `portfolio-dev` público em *Packages → portfolio-dev → Package settings →
Change visibility*. Pacotes públicos não contam na cota de armazenamento. A mudança não pode ser desfeita.

## Voltar uma versão

Rode o workflow com o SHA ou a tag anterior no campo `ref`. A ref precisa ter o `Containerfile`.

## Investigar

Na VPS, como `deploy`:

```bash
podman ps -a
podman logs --tail 100 portfolio-dev
```
