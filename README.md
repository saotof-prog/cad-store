# CAD — Campus Accoutrement Divers
## Site E-commerce Luxury · Next.js 14

> *Luxury in Every Stitch*

---

## 🚀 Installation

```bash
# 1. Installer les dépendances
npm install

# 2. Placer le logo
# → Copier logo-cad.png dans /public/logo/logo-cad.png

# 3. Lancer en développement
npm run dev

# 4. Ouvrir dans le navigateur
# → http://localhost:3000
```

---

## 📁 Structure du Projet

```
src/
├── app/
│   ├── layout.tsx          ← Layout principal (fonts, cursor, navbar, footer)
│   ├── page.tsx            ← Page d'accueil (Hero + sections)
│   ├── boutique/
│   │   └── page.tsx        ← Catalogue complet
│   ├── collection/
│   │   └── page.tsx        ← Collections vedettes
│   ├── a-propos/
│   │   └── page.tsx        ← Histoire de la marque
│   └── contact/
│       └── page.tsx        ← Contact + localisation
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      ← Navigation (logo, liens, panier)
│   │   ├── Footer.tsx      ← Pied de page
│   │   └── CartPanel.tsx   ← Panier slide-over + WhatsApp
│   ├── sections/
│   │   ├── Hero.tsx        ← Section hero animée
│   │   ├── FeaturedProducts.tsx
│   │   ├── Categories.tsx
│   │   └── ...
│   └── ui/
│       ├── CustomCursor.tsx
│       └── ProductCard.tsx
├── lib/
│   ├── store.ts            ← État global (panier, UI)
│   └── products.ts         ← Catalogue produits + prix
└── styles/
    └── globals.css         ← Tokens design + animations
```

---

## 🎨 Design System

| Token | Valeur |
|-------|--------|
| Fond principal | `#F7F3EC` (Ivoire) |
| Accent or | `#C9A84C` (Or champagne) |
| Bordeaux | `#6B1E3A` (Accents) |
| Encre | `#1A1410` (Texte) |
| Police serif | Cormorant Garamond |
| Police sans | Montserrat |

---

## 📦 Ajouter des Produits

Editer `src/lib/products.ts` :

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
  badge: 'Nouveau', // optionnel
  isFeatured: true,  // afficher en vedette
}
```

---

## 📱 WhatsApp

Le numéro WhatsApp est configuré dans `src/components/layout/CartPanel.tsx` :

```typescript
const WHATSAPP_NUMBER = '221775844772'
```

---

## 🌐 Déploiement (Vercel)

```bash
npm run build
# Puis déployer sur Vercel, Netlify, ou tout hébergeur Next.js
```
