# Arena 01 — App

App oficial da **Arena 01** (futevôlei · vôlei · beach tennis). Vite + React, PWA instalável.

## O que já funciona (v1)

**Login (matrícula + senha)** — senha padrão `arena01` no cadastro; o usuário altera no perfil; o admin reseta quando preciso.

**Aluno (celular):** agendar aulas (com crédito de reposição), reservar quadra avulsa, assinar/renovar plano (Pix/cartão — simulado até o Asaas), comanda do bar (pagar na hora ou lançar no plano), rede social dos membros e replays recebidos com opção de baixar.

**Professor (celular):** lista de chamada dos que confirmaram presença; marca presente/faltou; falta gera crédito de reposição.

**Garçom (celular/tablet):** abre comanda por matrícula ou nome de visitante, lança itens, pedido vai pra fila da cozinha (preparo → pronto → entregue); estoque baixa automático.

**Dono (painel desktop):** dashboards (MRR, lucro do bar, ocupação e horários vagos por quadra×horário), alunos (cadastro/exclusão/reset de senha), mensalidades (+consumo do bar), equipe (libera/bloqueia professores e garçons), quadras, bar completo (produtos com custo/margem, estoque mínimo com alerta, comandas, relatório de lucro) e replay (recebe clipes da central e envia pro aluno pela matrícula, com patrocinadores configuráveis).

> **v1:** dados salvos em localStorage (por dispositivo). Próximas fases: Firebase (dados na nuvem/multi-dispositivo), Asaas (cobrança real Pix/cartão) e API da central de câmeras (clipes reais).

## Rodar localmente
```bash
npm install
npm run dev
```
Logins demo (senha `arena01`): Aluno `0042` · Professor `P001` · Garçom `G001` · Dono `ADM`.

## GitHub + Vercel
```bash
git init && git add . && git commit -m "Arena 01 v1"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/arena01-app.git
git push -u origin main
```
Na Vercel: Add New → Project → importar o repo (preset Vite, build `npm run build`, output `dist`).
