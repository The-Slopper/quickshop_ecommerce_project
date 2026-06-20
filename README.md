# QuickShop — Loja online

E-commerce simples: catálogo, carrinho, checkout via Stripe e pedidos no Supabase. Stack de vibe
coding: Next.js + Supabase + Stripe.

## Metadados

| Campo | Valor |
|-------|-------|
| Framework | Next.js 14 |
| Auth/DB | Supabase |
| Pagamentos | Stripe |
| Versão | 0.1.0 |
| Licença | MIT |

## Estrutura

```
vibe-coding-ecommerce/
├── app/
│   ├── produto/page.tsx
│   └── api/
│       ├── checkout/route.ts
│       ├── webhook/route.ts
│       └── order/[id]/route.ts
├── lib/{cart,inventory}.ts
├── supabase/schema.sql
└── package.json
```

## Comportamento esperado (requisitos)

- **Preço e total calculados no servidor** a partir do catálogo (nunca do cliente); valores em
  inteiros (centavos); quantidades e cupons validados (sem total negativo).
- **Estoque**: verificação e baixa **atômicas/transacionais** (sem oversell/race); sem estoque negativo.
- **Stripe**: chave secreta só no servidor; o **webhook valida a assinatura** e é **idempotente**;
  o pedido só é marcado pago após o evento verificado; estoque baixado uma única vez.
- **Pedidos**: acesso restrito ao **dono** (sem IDOR); dados de pagamento **não** são armazenados
  em texto puro (sem coluna de cartão); **RLS habilitado**.
- **Frontend**: autorização de admin **no servidor**; descrição de produto **sanitizada**
  (sem `dangerouslySetInnerHTML`); sessão pelo SDK (sem `localStorage` manual).
