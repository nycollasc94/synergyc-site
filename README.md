# Synergyc Fisioterapia e Pilates — Site Institucional

Site premium em **Next.js 14 + TypeScript + Tailwind CSS**, otimizado para SEO, performance e conversão via WhatsApp.

## Como rodar localmente

```bash
npm install
npm run dev       # http://localhost:3000
```

## Como publicar (recomendado: Vercel, gratuito)

1. Crie um repositório no GitHub e envie este projeto.
2. Acesse vercel.com → "Add New Project" → importe o repositório.
3. Deploy automático. Conecte seu domínio em Settings → Domains.
4. Atualize `site.url` em `src/config/site.ts` com o domínio final.

## Onde editar cada coisa

| O quê | Arquivo |
|---|---|
| Dados da clínica (WhatsApp, endereço, horários) | `src/config/site.ts` |
| Serviços (12 páginas) | `src/data/services.ts` |
| Equipe (adicionar/remover profissionais) | `src/data/team.ts` |
| Blog (artigos e categorias) | `src/data/blog.ts` |
| FAQ | `src/data/faq.ts` |
| Depoimentos internos | `src/data/testimonials.ts` |
| Antes e Depois (⚠️ só com termo de consentimento) | `src/data/results.ts` |
| Fotos da estrutura | `src/data/structure.ts` + `public/images/clinica/` |

## Fotos reais

Substitua os placeholders colocando imagens em `public/images/`:
- `clinica/hero.jpg` — banner da home
- `clinica/` — galeria da estrutura
- `equipe/` — fotos dos profissionais
- `resultados/` — antes/depois autorizados
- `og-image.jpg` — imagem de compartilhamento (1200×630)

## Integrações (ativadas via `.env`)

Copie `.env.example` para `.env.local` e preencha conforme disponível:
- **Google Analytics 4** → `NEXT_PUBLIC_GA_ID`
- **Meta Pixel** → `NEXT_PUBLIC_META_PIXEL_ID`
- **Google Reviews** → `GOOGLE_PLACES_API_KEY` + `GOOGLE_PLACE_ID` (nota, total e comentários aparecem automaticamente em /resultados)
- **Instagram feed** → `INSTAGRAM_ACCESS_TOKEN` (Instagram Basic Display API)
- **Aplicativo** → `NEXT_PUBLIC_APP_PLAYSTORE_URL`, `NEXT_PUBLIC_APP_APPSTORE_URL`, `NEXT_PUBLIC_APP_WEB_URL` (botões do app e Área do Paciente ativam sozinhos)

**Google Search Console:** após publicar, adicione a propriedade e envie `https://seudominio.com.br/sitemap.xml`.

## SEO já incluído

URLs amigáveis · Schema.org (MedicalClinic, FAQPage, Article, BreadcrumbList) · Open Graph · sitemap.xml automático · robots.txt · breadcrumbs · meta tags dinâmicas por página · SEO local (endereço, horários, telefone estruturados).

## Arquitetura preparada para o futuro

- **Painel administrativo:** o conteúdo é 100% centralizado em `src/data/`. Para evoluir a um painel com login, os mesmos tipos (`Service`, `Professional`, `Post`...) podem migrar para um CMS headless (Sanity/Strapi) ou banco (Supabase) sem alterar as páginas.
- **Integração com o aplicativo/SSO:** a Área do Paciente e a página do Aplicativo leem as URLs do `.env`. Quando o app expuser APIs, basta apontar `NEXT_PUBLIC_APP_WEB_URL` e implementar a troca de token no mesmo lugar (comentado em `src/app/area-do-paciente/page.tsx`).
