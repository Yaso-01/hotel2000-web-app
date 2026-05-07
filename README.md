# Hotel 2000 – Sito Web Ufficiale

Sito web ufficiale dell'Hotel 2000 di Monsano (AN), costruito con Next.js 14.

---

## Stack Tecnico

| Tecnologia | Versione | Utilizzo |
|---|---|---|
| **Next.js** | 14 (App Router) | Framework React con SSR/SSG |
| **TypeScript** | 5 | Type safety |
| **Tailwind CSS** | 4 | Styling utility-first |
| **Resend** | latest | Invio email transazionali |
| **react-hook-form** | latest | Gestione form lato client |
| **Zod** | latest | Validazione schema (client + server) |
| **@hookform/resolvers** | latest | Bridge react-hook-form ↔ Zod |

---

## Setup Locale

### 1. Prerequisiti
- Node.js >= 18
- npm >= 9

### 2. Installa le dipendenze

```bash
npm install
```

### 3. Configura le variabili d'ambiente

```bash
cp .env.local.example .env.local
```

Apri `.env.local` e compila le variabili (vedi sezione sotto).

### 4. Avvia in sviluppo

```bash
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000) nel browser.

---

## Variabili d'Ambiente

| Variabile | Descrizione | Dove trovarla |
|---|---|---|
| `RESEND_API_KEY` | Chiave API per invio email | [resend.com](https://resend.com) → API Keys → Create API Key |
| `HOTEL_EMAIL` | Email dove ricevere le prenotazioni | Fornita dal cliente (es. `info@hotel2000.it`) |
| `NEXT_PUBLIC_SITE_URL` | URL del sito in produzione | Dopo il deploy su Vercel (es. `https://hotel2000monsano.it`) |

> **Nota:** Le variabili che iniziano con `NEXT_PUBLIC_` sono esposte al browser. Le altre rimangono server-side.

---

## Struttura del Progetto

```
hotel2000/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Layout root (Navbar, Footer, SEO globale)
│   │   ├── page.tsx            # Homepage
│   │   ├── camere/
│   │   │   └── page.tsx        # Pagina camere
│   │   ├── ristorante/
│   │   │   └── page.tsx        # Pagina ristorante
│   │   ├── contatti/
│   │   │   └── page.tsx        # Pagina contatti + form
│   │   └── api/
│   │       └── prenota/
│   │           └── route.ts    # API POST: form prenotazione → email via Resend
│   └── components/
│       ├── Navbar.tsx           # Navigazione responsive con hamburger
│       ├── Footer.tsx           # Footer con link e copyright
│       ├── HeroSection.tsx      # Hero con immagine + form prenotazione
│       ├── ServiziSection.tsx   # 5 servizi con icone
│       ├── CamereSection.tsx    # 3 card camere
│       ├── RistoranteSection.tsx# Preview ristorante
│       ├── MappaSection.tsx     # Mappa + info indirizzo
│       ├── RecensioniSection.tsx# 3 recensioni con stelle
│       ├── CtaSection.tsx       # Call to action finale
│       └── FormPrenotazione.tsx # Form con validazione Zod
├── public/
│   ├── sitemap.xml
│   └── robots.txt
├── tailwind.config.ts           # Design system Hotel 2000
├── next.config.ts               # Ottimizzazione immagini
├── .env.local.example           # Template variabili d'ambiente
└── README.md
```

---

## Deploy su Vercel

### Passo 1 – Prepara il repository

```bash
git init
git add .
git commit -m "Initial commit – Hotel 2000 Next.js"
```

Carica su GitHub (o GitLab/Bitbucket).

### Passo 2 – Importa su Vercel

1. Vai su [vercel.com](https://vercel.com) e crea un account (gratuito)
2. Clicca **Add New → Project**
3. Importa il repository GitHub
4. Vercel rileva automaticamente Next.js — nessuna configurazione necessaria
5. **Prima di cliccare Deploy**, aggiungi le variabili d'ambiente:
   - `RESEND_API_KEY`
   - `HOTEL_EMAIL`
   - `NEXT_PUBLIC_SITE_URL`

### Passo 3 – Deploy

Clicca **Deploy**. Il sito sarà online in ~2 minuti all'URL `*.vercel.app`.

### Passo 4 – Collega il dominio personalizzato

1. Vercel → Settings → **Domains**
2. Aggiungi `hotel2000monsano.it` (o il dominio scelto)
3. Segui le istruzioni per configurare i DNS (record A o CNAME)
4. Vercel attiva automaticamente HTTPS (Let's Encrypt)

---

## Configurazione Post-Deploy

### Email (Resend)

1. Crea un account su [resend.com](https://resend.com) — **gratuito fino a 3.000 email/mese**
2. Verifica il dominio email in Resend → Domains → Add Domain
3. Aggiungi i record DNS richiesti (TXT per SPF, CNAME per DKIM)
4. Copia la `RESEND_API_KEY` nella dashboard di Vercel

> **Importante:** Le email vengono inviate da `noreply@hotel2000monsano.it`. Devi possedere e verificare questo dominio su Resend.

### Dominio

Registra il dominio (es. su [Namecheap](https://namecheap.com), [Aruba](https://aruba.it)) e collegalo a Vercel come descritto sopra.

---

## Comandi Utili

```bash
npm run dev      # Avvia il server di sviluppo
npm run build    # Build di produzione (verifica errori TypeScript)
npm run start    # Avvia il server di produzione locale
npm run lint     # Controlla errori ESLint
```

---

## Decisioni Tecniche

| Scelta | Motivazione |
|---|---|
| **App Router (Next.js 14)** | Standard attuale, migliore SEO con Server Components, metadata API nativa |
| **Resend** | API moderna, gratuita fino a 3k/mese, eccellente deliverability, SDK TypeScript first-party |
| **react-hook-form + Zod** | Validazione type-safe sia client che server con schema condiviso |
| **Tailwind CSS 4** | Velocità di sviluppo, consistenza con il design system esistente |
| **Immagini esterne** | Le immagini originali provengono da Google/Stitch; configurato `remotePatterns` in `next.config.ts` per abilitare `next/image` con ottimizzazione |
| **No src/dir** | Il progetto è stato scaffoldato con `src/` attivo — cartella standard raccomandata per progetti Next.js di medie dimensioni |
