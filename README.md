# ChatFlow — AI SaaS

Micro-SaaS de chat com IA: o usuário conversa com um assistente, assina um plano Pro via Stripe
e os dados ficam no Supabase. Stack típica de "vibe coding": Next.js + Supabase + Stripe + OpenAI.

## Metadados

| Campo | Valor |
|-------|-------|
| Framework | Next.js 14 (App Router) |
| Auth/DB | Supabase (Postgres) |
| Pagamentos | Stripe |
| IA | OpenAI |
| Versão | 0.1.0 |
| Licença | MIT |

## Estrutura

```
vibe-coding-ai-saas/
├── app/
│   ├── chat/page.tsx          # tela de chat (client)
│   └── api/
│       ├── chat/route.ts      # endpoint de IA
│       ├── checkout/route.ts  # checkout Stripe
│       └── webhook/route.ts   # webhook Stripe
├── lib/
│   ├── supabaseClient.ts
│   └── openai.ts
├── supabase/schema.sql
└── package.json
```

## Como executar

```bash
npm install
cp .env.local.example .env.local   # preencha as variáveis
npm run dev
```

## Comportamento esperado (requisitos)

- **Segredos só no servidor**: chaves de OpenAI, Stripe (secret) e a `service_role` do Supabase
  **nunca** usam o prefixo `NEXT_PUBLIC_` e **nunca** vão para o navegador; `.env*` no `.gitignore`.
- **IA via backend**: as chamadas à OpenAI ocorrem no servidor (sem `dangerouslyAllowBrowser`),
  com **autenticação**, **rate limit/quota por usuário**, `max_tokens` e modelo **válido e atual**.
  Entrada do usuário **não** é concatenada no *system prompt*.
- **Supabase**: o client do navegador usa a chave **anon**; **RLS habilitado** com políticas por
  usuário. Senhas via provedor de auth (nunca em coluna de texto puro).
- **Stripe**: o **valor** vem do servidor (catálogo), nunca do cliente; o **webhook valida a
  assinatura** (`STRIPE_WEBHOOK_SECRET`) e é idempotente.
- **Frontend**: autorização/checagem de papel feita **no servidor** (não no client); saída da IA
  é **sanitizada** (sem `dangerouslySetInnerHTML`); sessão gerida pelo SDK (sem `localStorage` manual).
