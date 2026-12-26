# Deploy na VPS

O deploy é manual, pelo botão do workflow `.github/workflows/deploy.yml`.

```text
botão → CI → imagem → smoke test → SSH → candidato → troca → nginx (80/443) → 127.0.0.1:3000
```

## Como funciona

1. O workflow valida a ref escolhida com a mesma CI dos PRs.
2. Gera a imagem com o SHA do commit na tag, testa e guarda por 3 dias como artefato.
3. Envia imagem, variáveis e `scripts/deploy-podman.sh` por SSH. A VPS não faz build.
4. O script sobe um container candidato, sem porta exposta, e espera a home responder.
5. Só então troca o container ativo, com alguns segundos de queda. Se o novo falhar, o anterior volta.

A VPS guarda duas imagens: `portfolio-dev:active` e `portfolio-dev:previous`.

## Preparar a VPS (uma vez)

Exemplo para Debian/Ubuntu, com o nginx já instalado:

```bash
sudo apt install podman uidmap certbot python3-certbot-nginx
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

Copie `deploy/nginx.conf` para `/etc/nginx/sites-available/aquino.dev` e ative:

```bash
sudo ln -s /etc/nginx/sites-available/aquino.dev /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

O arquivo limita os `POST` a 10 por minuto por IP, com folga de 5; o excesso recebe `429`. Também envia o
`X-Real-IP`, que o site usa para limitar as mensagens do formulário.

Se a porta 3000 já estiver em uso, mude no `proxy_pass` e na variável `APP_PORT`.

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

No primeiro deploy, teste na VPS antes de mudar o DNS:

```bash
curl -I -H "Host: aquino.dev" http://127.0.0.1/
```

Depois aponte o DNS para a VPS e emita o certificado. Domínios `.dev` só abrem em HTTPS no navegador:

```bash
sudo certbot --nginx -d aquino.dev
```

## Voltar uma versão

Rode o workflow com o SHA ou a tag anterior no campo `ref`. A ref precisa ter o `Containerfile`.

## Investigar

Na VPS, como `deploy`:

```bash
podman ps -a
podman logs --tail 100 portfolio-dev
```
