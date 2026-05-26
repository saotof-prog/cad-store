const fs = require('fs');
const path = require('path');

// ── Existing named products (keep these with their specific data) ──
const existing = [
  { id:'costume-slim-gris', name:'Costume Slim Gris Chiné', category:'costumes', price:18000, currency:'FCFA', images:['/images/products/costume-gris.jpg'], sizes:['38','40','42','44','46','48'], description:'Costume deux pièces coupe slim, tissu chiné premium. Idéal pour les occasions formelles.', badge:'Bestseller', isFeatured:true },
  { id:'costume-navy', name:'Costume Marine Royal', category:'costumes', price:25000, currency:'FCFA', images:['/images/products/costume-navy.jpg'], sizes:['38','40','42','44','46'], description:'Costume trois pièces bleu marine, doublure soie, boutons dorés. L\'élégance absolue.', isNew:true, isFeatured:true },
  { id:'chemise-fleurie', name:'Chemise Fleurie Satin', category:'chemises', price:6000, currency:'FCFA', images:['/images/products/chemise-fleurie.jpg'], sizes:['S','M','L','XL','XXL'], description:'Chemise en satin doux, motif floral élégant. Col italien, coupe droite.', isFeatured:true },
  { id:'chemise-blanche', name:'Chemise Blanche Oxford', category:'chemises', price:4500, currency:'FCFA', images:['/images/products/chemise-blanche.jpg'], sizes:['S','M','L','XL','XXL'], description:'Chemise blanche col classique en coton Oxford. La pièce intemporelle.', badge:'Essentiel' },
  { id:'oxford-cognac', name:'Oxford Cognac Premium', category:'chaussures', price:9000, currency:'FCFA', images:['/images/products/oxford-cognac.jpg'], sizes:['39','40','41','42','43','44','45'], description:'Chaussure Oxford en cuir pleine fleur cognac. Semelle cuir, finition main.', badge:'Premium', isFeatured:true },
  { id:'sneaker-luxury', name:'Sneaker Luxury Edition', category:'chaussures', price:15000, currency:'FCFA', images:['/images/products/sneaker.jpg'], sizes:['39','40','41','42','43','44'], description:'Sneaker haut de gamme, cuir blanc et semelle dorée. Le casual chic redéfini.', isNew:true },
  { id:'montre-or', name:'Montre Or Champagne', category:'accessoires', price:7500, currency:'FCFA', images:['/images/products/montre-or.jpg'], description:'Montre analogique boitier doré, bracelet acier. Mouvement quartz précis.', badge:'Exclusif', isFeatured:true },
  { id:'montre-argent', name:'Montre Acier Brossé', category:'accessoires', price:5000, currency:'FCFA', images:['/images/products/montre-argent.jpg'], description:'Montre sportive acier brossé, cadran noir. Élégance quotidienne.', isNew:true },
  { id:'ceinture-cuir', name:'Ceinture Cuir Véritable', category:'accessoires', price:1000, currency:'FCFA', images:['/images/products/ceinture.jpg'], sizes:['S','M','L','XL'], description:'Ceinture en cuir véritable, boucle dorée.', badge:'Essentiel' },
  { id:'cravate-or', name:'Cravate Or & Soie', category:'accessoires', price:2500, currency:'FCFA', images:['/images/products/cravate.jpg'], description:'Cravate en soie tissée, motif or discret.', isFeatured:true },
  { id:'pantalon-noir', name:'Pantalon Slim Noir', category:'pantalons', price:6000, currency:'FCFA', images:['/images/products/pantalon-noir.jpg'], sizes:['36','38','40','42','44','46'], description:'Pantalon slim taille haute, tissu stretch premium.', isFeatured:true },
  { id:'pantalon-kaki', name:'Pantalon Chino Kaki', category:'pantalons', price:7500, currency:'FCFA', images:['/images/products/pantalon-kaki.jpg'], sizes:['36','38','40','42','44'], description:'Chino kaki coupe droite, tissu coton satiné.', isNew:true },
];

// ── New products from category folders ──
const catConfig = {
  costumes:    { label:'Costume',  folder:'costumes et vestes',              priceBase:15000, sizes:['38','40','42','44','46'] },
  chemises:    { label:'Chemise',  folder:'chemises et hauts',               priceBase:5000,  sizes:['S','M','L','XL'] },
  accessoires: { label:'Accessoire', folder:'Accessoires Montres . Ceintures', priceBase:4000,  sizes:[] },
  chaussures:  { label:'Chaussure', folder:'chaussures et sneakers',          priceBase:10000, sizes:['39','40','41','42','43','44'] },
  pantalons:   { label:'Pantalon', folder:'pantalons Slim . Chino',           priceBase:6000,  sizes:['36','38','40','42','44'] },
};

let idx = 100;
for (const [catId, cat] of Object.entries(catConfig)) {
  const dir = path.join('public/images', cat.folder);
  if (!fs.existsSync(dir)) continue;
  const files = fs.readdirSync(dir).filter(f => /\.(jpg|png|jpeg)$/i.test(f));
  files.forEach((file, i) => {
    idx++;
    existing.push({
      id: `${catId}-${idx}`,
      name: `${cat.label} ${i + 1}`,
      category: catId,
      price: cat.priceBase + (i % 5) * 1000,
      currency: 'FCFA',
      images: [`/images/${encodeURIComponent(cat.folder)}/${file}`],
      sizes: cat.sizes.length > 0 ? cat.sizes : undefined,
      description: `${cat.label} de qualité premium — Sélection CAD.`,
    });
  });
}

// ── Write products.ts ──
const lines = [
  "import { Product } from './store'",
  "",
  `export const products: Product[] = [`,
];
existing.forEach(p => {
  lines.push("  {");
  Object.entries(p).forEach(([k, v]) => {
    if (v === undefined) return;
    const key = k;
    if (typeof v === 'string') {
      lines.push(`    ${key}: '${v.replace(/'/g, "\\'")}',`);
    } else if (typeof v === 'number') {
      lines.push(`    ${key}: ${v},`);
    } else if (Array.isArray(v)) {
      lines.push(`    ${key}: [${v.map(x => `'${x}'`).join(', ')}],`);
    } else if (typeof v === 'boolean') {
      lines.push(`    ${key}: ${v},`);
    }
  });
  lines.push("  },");
});
lines.push("]");
lines.push("");
lines.push("export const categories = [");
lines.push("  { id: 'tout',        label: 'Toute la Collection', count: products.length },");
['costumes','chemises','pantalons','chaussures','accessoires'].forEach(c => {
  lines.push(`  { id: '${c}', label: '${c.charAt(0).toUpperCase() + c.slice(1)}', count: products.filter(p => p.category === '${c}').length },`);
});
lines.push("]");
lines.push("");
lines.push("export const featuredProducts = products.filter(p => p.isFeatured)");
lines.push("");
lines.push("export const formatPrice = (price: number, currency = 'FCFA') =>");
lines.push("  `$" + "{price.toLocaleString('fr-FR')} ${currency}`");

fs.writeFileSync('src/lib/products.ts', lines.join('\n') + '\n', 'utf-8');
console.log('✅ Done — ' + existing.length + ' products total');
