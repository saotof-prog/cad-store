# CAD — Campus Accoutrement Divers

**E-commerce de luxe** — Costumes, chemises, chaussures et accessoires pour homme.

Next.js 14 · Tailwind CSS · TypeScript · Commandes WhatsApp

> *Luxury in Every Stitch*

---

## ✨ Fonctionnalités

- **Catalogue** — 116 produits répartis en 5 catégories
- **Recherche live** — Filtrage instantané par nom, description ou catégorie
- **Favoris** — Wishlist persistante avec page dédiée
- **Panier latéral** — Slide-over avec récapitulatif + commande WhatsApp
- **Stock & disponibilité** — Badges "Rupture", "Stock limité" sur les cartes et fiches produit
- **Admin panel** — `/admin/stock` : tableau de bord des stocks avec édition inline, recherche, filtres
- **Newsletter** — API endpoint avec validation email
- **Animations** — Révélation au scroll, image zoom, hover raffinés
- **Curseur custom** — Élégant sur desktop, désactivé sur mobile/tactile
- **Accessibilité** — `aria-label` sur tous les boutons d'icônes, contrastes WCAG

---

## 🚀 Installation

```bash
# 1. Cloner le dépôt
git clone <votre-repo> cad
cd cad

# 2. Installer les dépendances
npm install

# 3. Copier et configurer les variables d'environnement
cp .env.example .env.local
# → Modifier les valeurs dans .env.local

# 4. Placer le logo dans /public/logo/logo-cad.png

# 5. Lancer le serveur de développement
npm run dev

# 6. Ouvrir http://localhost:3000
```

---

## 📁 Structure du Projet

```
src/
├── app/
│   ├── layout.tsx              ← Layout racine (polices, cursor, navbar, footer, JSON-LD)
│   ├── page.tsx                ← Accueil (Hero + sections)
│   ├── boutique/
│   │   ├── page.tsx
│   │   └── BoutiqueContent.tsx ← Filtres catégories + grille produits
│   ├── collection/page.tsx     ← Collections vedettes
│   ├── produit/[id]/page.tsx   ← Fiche produit détaillée
│   ├── wishlist/page.tsx       ← Page des favoris
│   ├── a-propos/page.tsx       ← Histoire de la marque
│   ├── contact/page.tsx        ← Formulaire + localisation
│   ├── admin/
│   │   ├── layout.tsx          ← Garde d'authentification
│   │   └── stock/page.tsx      ← Gestion des stocks
│   └── api/
│       ├── products/route.ts   ← API produits (filtres)
│       └── newsletter/route.ts ← API newsletter
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          ← Navigation responsive + 5-tap admin
│   │   ├── Footer.tsx          ← Pied de page complet
│   │   └── CartPanel.tsx       ← Panier slide-over + WhatsApp
│   ├── sections/
│   │   ├── HeroSection.tsx     ← Hero animée avec parallaxe
│   │   ├── FeaturedProducts.tsx
│   │   ├── CategoriesSection.tsx
│   │   ├── NewsletterSection.tsx
│   │   └── AboutSection.tsx
│   ├── ui/
│   │   ├── ProductCard.tsx     ← Carte produit (stock, favoris, tailles)
│   │   ├── SearchOverlay.tsx   ← Recherche instantanée
│   │   ├── CustomCursor.tsx    ← Curseur personnalisé
│   │   └── PlausibleAnalytics.tsx
│   └── shared/
│       └── AdminAccess.tsx     ← Révélation admin (Ctrl+Shift+A, easter egg "admin")
├── lib/
│   ├── store.ts                ← Zustand (panier, wishlist, stocks, auth admin)
│   ├── products.ts             ← 116 produits + helpers (formatPrice, categories)
│   ├── stock.ts                ← Helpers stock (effective, status, label)
│   └── useReveal.ts            ← Hook IntersectionObserver réutilisable
└── styles/
    └── globals.css             ← Design tokens, animations, boutons, badges
```

---

## 🔐 Accès Admin

Le panneau d'administration est **volontairement caché**. Trois méthodes secrètes :

| Méthode | Action |
|---------|--------|
| ⌨️ `Ctrl` + `Shift` + `A` | Depuis n'importe quelle page |
| 🔤 Taper `admin` rapidement | Easter egg clavier (n'importe où) |
| 👆 Taper 5× sur le logo CAD | Fonctionne aussi sur mobile |

Le mot de passe est défini dans `.env.local` :

```
NEXT_PUBLIC_ADMIN_PASSWORD=tonMotDePasseIci
```

---

## 🛠️ Gestion des Stocks

Chaque produit a une propriété `stock` (nombre). Les valeurs spéciales :

- **0** → "Rupture" (badge rouge, achat désactivé)
- **≤ 5** → "Bientôt épuisé" (badge doré)
- **> 5** → Aucune alerte

Depuis `/admin/stock`, le propriétaire peut :

- Chercher un produit par nom
- Filtrer par catégorie et état de stock
- Modifier le stock en ligne (input direct + bouton valider)
- Voir les statistiques : total produits, ruptures, stocks faibles, stock moyen

Les modifications sont persistées dans `localStorage`.

---

## 🌐 API

### `GET /api/products`

| Paramètre | Type | Description |
|-----------|------|-------------|
| `category` | string | Filtrer par catégorie |
| `featured` | boolean | Produits en vedette |
| `search` | string | Recherche texte |
| `id` | string | Produit spécifique |

### `POST /api/newsletter`

```json
{ "email": "user@example.com" }
```

Retourne `201` si succès, `400` si email invalide.

---

## 🔧 Configuration (.env)

Toutes les variables documentées dans `.env.example` :

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Numéro pour les commandes |
| `NEXT_PUBLIC_SITE_URL` | URL de production |
| `NEXT_PUBLIC_CONTACT_*` | Coordonnées (téléphone, adresse, email) |
| `NEXT_PUBLIC_SOCIAL_*` | Liós réseaux sociaux |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Analytics Plausible (optionnel) |
| `NEXT_PUBLIC_ADMIN_PASSWORD` | Mot de passe du panneau admin |

---

## 🎨 Design System

| Token | Valeur | Usage |
|-------|--------|-------|
| Ivoire | `#F7F3EC` | Fond principal |
| Parchemin | `#EDE7DA` | Cartes, alternance |
| Lin | `#D9CFBE` | Bordures, séparateurs |
| Or | `#C9A84C` | Accents, CTA |
| Or foncé | `#A07A2E` | Texte contrasté |
| Bordeaux | `#6B1E3A` | Alertes, ruptures |
| Encre | `#1A1410` | Texte principal |
| Gris | `#8C8275` | Texte secondaire |

**Polices :** Cormorant Garamond (serif) · Montserrat (sans-serif)

---

## 📦 Ajouter un Produit

Éditer `src/lib/products.ts` :

```typescript
{
  id: 'mon-produit',
  name: 'Nom du Produit',
  category: 'costumes', // costumes | chemises | pantalons | chaussures | accessoires
  price: 45000,
  currency: 'FCFA',
  images: ['/images/products/mon-image.jpg'],
  sizes: ['S', 'M', 'L', 'XL'],
  description: 'Description élégante...',
  badge: 'Nouveau',     // optionnel
  isFeatured: true,      // page collection
  isNew: true,           // badge "Nouveau"
  stock: 8,              // 0 = rupture
}
```

---

## 📱 Commandes WhatsApp

Le client ajoute des articles au panier, puis clique **"Commander via WhatsApp"**. Un message structuré est généré automatiquement avec le récapitulatif et le total, envoyé au numéro configuré.

---

## 🌐 Déploiement (Vercel)

```bash
npm run build
# Déployer sur Vercel, Netlify, ou tout hébergeur Next.js
```

Les variables d'environnement doivent être configurées dans le dashboard du fournisseur.

---

## 🧪 Scripts

```bash
npm run dev      # Développement
npm run build    # Production build
npm start        # Démarrer le serveur production
npx tsc --noEmit # Vérification TypeScript
```

---

## 📄 Licence

Projet privé — Campus Accoutrement Divers © 2026
