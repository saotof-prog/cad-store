const fs = require('fs');
const path = require('path');

// ── Luxury product names per category ──
const luxuryNames = {
  costumes: [
    'Costume Prince de Galles Gris Chiné', 'Costume Tailleur Bleu Nuit',
    'Costume Croisé Noir Absolu', 'Costume Slim Gris Perle',
    'Costume Royal Marine Doré', 'Costume Tweed Beige Poivre',
    'Costume Smoking Noir Satin', 'Costume 3 Pièces Charbon',
    'Costume Coupe Italienne Camel', 'Costume Flanelle Gris Fer',
    'Costume Lin Chenil Écru', 'Costume Boss Vintage Fumé',
    'Costume Glencheck Bleu Ardoise',
  ],
  chemises: [
    'Chemise Lin Blanc Cassé', 'Chemise Oxford Bleu Ciel',
    'Chemise Popeline Rose Poudré', 'Chemise Satin Noir Prestige',
    'Chemise Colombage Vert Sauge', 'Chemise Jean Bleu Indigo',
    'Chemise Chambray Bleu Cobalt', 'Chemise Flanelle Rouge Bordeaux',
    'Chemise Lin Beige Sable', 'Chemise Oxford Blanc Neige',
    'Chemise Madame Brodée Or', 'Chemise Georgette Motif Floral',
    'Chemise Crêpe Noir Mat', 'Chemise Viscose Fleurie',
    'Chemise Coton Écru Relax',
  ],
  accessoires: [
    'Montre Or Champagne Boîtier Doré', 'Montre Acier Brossé Cadran Noir',
    'Ceinture Cuir Noir Grainé', 'Ceinture Cuir Cognac Doré',
    'Cravate Soie Bordeaux', 'Cravate Soie Noir Mat',
    'Portefeuille Cuir Noir', 'Portefeuille Cuir Marron',
    'Lunettes Acier Doré', 'Lunettes Écaille Premium',
    'Bague Or Fin',
    'Bracelet Cuir Tressé',
    'Boutons Manchette Or',
    'Écharpe Cachemire Beige', 'Écharpe Laine Bordeaux',
    'Gants Cuir Noir Doublés Soie', 'Gants Cuir Marron',
    'Sacoche Cuir Noir', 'Sacoche Toile Beige',
    'Casquette Lin Beige', 'Casquette Tweed Gris',
    'Chapeau Fedora Noir',
  ],
  chaussures: [
    'Derby Cuir Marron Glacé', 'Richelieu Noir Verni',
    'Oxford Cuir Noir Premium', 'Oxford Cognac Cuir Plein',
    'Sneaker Cuir Blanc Signature', 'Sneaker Cuir Noir Premium',
    'Mocassin Cuir Marron', 'Mocassin Cuir Noir',
    'Bottine Cheville Noir', 'Bottine Brown Cuir Vieilli',
    'Botte Daim Camel', 'Botte Noir Mat',
    'Espadrille Lin Beige', 'Espadrille Toile Bleu',
    'Sandale Cuir Marron', 'Sandale Noir Cuir',
    'Loafer Cuir Noir', 'Loafer Cuir Cognac',
    'Tennis Cuir Blanc', 'Tennis Cuir Noir',
    'Basket Montante Blanc', 'Basket Montante Noir',
    'Chukka Daim Fauve', 'Chukka Daim Gris',
    'Mocassin Driver Cuir', 'Mocassin Driver Suède',
    'Derby Daim Bleu Nuit', 'Derby Daim Camel',
    'Bottillon Lacé Noir', 'Bottillon Cuir Marron',
    'Sneakers Mode Noir', 'Sneakers Mode Beige',
    'Escarpin Cuir Noir', 'Escarpin Cuir Beige',
    'Mule Cuir Blanc', 'Mule Cuir Noir',
    'Tong Cuir Marron',
  ],
  pantalons: [
    'Pantalon Slim Noir Couture', 'Chino Beige Sable',
    'Pantalon Taille Haute Bleu Nuit', 'Chino Vert Olive',
    'Pantalon Coupe Droite Gris', 'Pantalon Carreau Prince de Galles',
    'Chino Bordeaux Prestige', 'Pantalon Lin Écru',
    'Pantalon Smoking Noir', 'Chino Blanc Cassé',
    'Pantalon Slim Denim Indigo', 'Chino Bleu Ciel',
    'Pantalon Tweed Gris', 'Pantalon Flanelle Noir',
    'Chino Beige Doré', 'Pantalon Pinacle Noir',
    'Pantalon Plissé Beige',
  ],
};

const luxuryDesc = {
  costumes: [
    'Coupe prince de Galles intemporelle, tissu chiné italien. L\'élégance du pouvoir en toute circonstance.',
    'Tailleur bleu nuit à fines rayures, laine vierge peignée. La pièce maîtresse du vestiaire d\'affaires.',
    'Croisé noir absolu, revers satin. Pour les soirées où l\'on ne passe pas inaperçu.',
    'Slim gris perlé, tissu stretch premium. Le costume moderne qui épouse votre silhouette.',
    'Marine royal aux boutons dorés, doublure soie. L\'audace discrète d\'un gentleman.',
    'Tweed beige poivre et sel, coupe décontractée. Le chic campagnard réinventé.',
    'Smoking noir à revers satinés. La distinction absolue pour vos galas.',
    'Trois pièces charbon, gilet assorti. Le retour d\'une élégance d\'un autre temps.',
    'Coupe italienne camel, tissu léger. Pour l\'homme qui voyage avec style.',
    'Flanelle gris fer, coupe classique. La fiabilité d\'un costume bien né.',
    'Lin chenil écru, coupe estivale. La légèreté au service de l\'élégance.',
    'Boss vintage fumé, patine veloutée. Un caractère qui se bonifie avec le temps.',
    'Glencheck bleu ardoise, motif traditionnel. L\'alliance parfaite du classique et du moderne.',
  ],
  chemises: [
    'Lin blanc cassé, col italien. La chemise essintielle du vestiaire masculin.',
    'Oxford bleu ciel, boutonnage classique. L\'intemporelle réinventée.',
    'Popeline rose poudré, col français. Une touche de douceur dans votre garde-robe.',
    'Satin noir, col officier. Pour les soirées où l\'élégance est de mise.',
    'Colombage vert sauge, coupe ajustée. La nature au service de votre style.',
    'Jean bleu indigo, col américain. Le casual chic dans sa plus belle expression.',
    'Chambray bleu cobalt, boutons nacrés. La chemise qui passe du bureau au dîner.',
    'Flanelle rouge bordeaux, col classique. La chaleur d\'une couleur audacieuse.',
    'Lin beige sable, manches retroussables. L\'été dans toute sa légèreté.',
    'Oxford blanc neige, col boutonné. La pureté d\'un grand classique.',
    'Madame brodée or, détail fleuri. Quand la chemise devient bijou.',
    'Georgette motif floral, coupe fluide. Une touche romantique contemporaine.',
    'Crêpe noir mat, col lavallière. L\'élégance féminine dans sa forme la plus pure.',
    'Viscose fleurie, coupe légère. Le printemps sur vos épaules.',
    'Coton écru relax, coupe décontractée. Le confort sans compromis.',
  ],
  accessoires: [
    'Montre analogique boîtier doré, bracelet acier. Le temps précieux à votre poignet.',
    'Montre acier brossé, cadran noir. La robustesse élégante au quotidien.',
    'Ceinture cuir véritable, boucle dorée. Le détail qui fait toute la différence.',
    'Ceinture cuir cognac, finition main. L\'élégance à la taille.',
    'Cravate soie tissée, motif ton sur ton. La signature du gentleman.',
    'Cravate soie unie, tombé parfait. L\'indispensable du vestiaire formel.',
    'Portefeuille cuir pleine fleur, 8 emplacements. L\'essentiel bien rangé.',
    'Portefeuille cuir marron grainé. Le compagnon fidèle de vos poches.',
    'Lunettes acier doré, verre bleu. Voir le monde en premium.',
    'Lunettes écaille, monture italienne. Le détail rétro qui modernise.',
    'Bague or fin, gravure possible. Un symbole d\'élégance au doigt.',
    'Bracelet cuir tressé, fermoir argent. Le brin de caractère au poignet.',
    'Boutons manchette or, forme carrée. Le détail qui distingue.',
    'Écharpe cachemire, franges. Le luxe qui réchauffe.',
    'Écharpe laine bordeaux, tissage large. La couleur de l\'automne.',
    'Gants cuir doublés soie, coutures apparentes. Le toucher du luxe.',
    'Gants cuir marron, doublure laine. La protection élégante.',
    'Sacoche cuir, bandoulière ajustable. Le compagnon du quotidien.',
    'Sacoche toile, finitions cuir. Le décontracté chic.',
    'Casquette lin, bords courts. L\'accessoire décontracté du gentleman.',
    'Casquette tweed, motif à chevrons. Le classique revisité.',
    'Chapeau fedora, bande noire. L\'aura d\'un autre âge.',
  ],
  chaussures: [
    'Derby cuir marron, semelle cuir. Le classique polyvalent par excellence.',
    'Richelieu noir, finition vernie. La chaussure du pouvoir.',
    'Oxford cuir noir, laçage fermé. L\'indémodable des grandes occasions.',
    'Oxford cognac, cuir pleine fleur. La patine du temps.',
    'Sneaker cuir blanc, semelle crantée. Le casual chic redéfini.',
    'Sneaker cuir noir, détails dorés. L\'élégance urbaine.',
    'Mocassin cuir marron, glands. Le weekend bien chaussé.',
    'Mocassin cuir noir, style penny. L\'élégance sans effort.',
    'Bottine cheville noire, fermeture éclair. Le style qui monte.',
    'Bottine cuir vieilli, patine artisanale. Le caractère à vos pieds.',
    'Botte daim camel, semelle crêpe. L\'aventure élégante.',
    'Botte noire, doublure laine. Le froid n\'a qu\'à bien se tenir.',
    'Espadrille lin beige, semelle corde. L\'été dans toute sa simplicité.',
    'Espadrille toile bleue, semelle naturelle. La décontraction estivale.',
    'Sandale cuir marron, deux brides. La respirabilité élégante.',
    'Sandale noire, cuir souple. Le pied libre et chic.',
    'Loafer cuir noir, mors doré. L\'élégance à pas feutrés.',
    'Loafer cuir cognac, style belge. Le confort d\'une pantoufle chic.',
    'Tennis cuir blanc, bande verte. Le sportswear de luxe.',
    'Tennis cuir noir, semelle blanche. Le contraste parfait.',
    'Basket montante blanche, lacets larges. Le streetwear premium.',
    'Basket montante noire, cuir mat. L\'élégance rebelle.',
    'Chukka daim fauve, deux oeillets. La botte décontractée.',
    'Chukka daim gris, semelle crêpe. Le confort stylé.',
    'Mocassin driver cuir, picots. La conduite en élégance.',
    'Mocassin driver suède, semelle fine. La ville à vos pieds.',
    'Derby daim bleu, semelle cuir. L\'originalité maîtrisée.',
    'Derby daim camel, laçage ouvert. Le chic décontracté.',
    'Bottillon lacé noir, cuir lisse. Le caractère à la cheville.',
    'Bottillon cuir marron, style work. L\'élégance robuste.',
    'Sneakers mode noire, plateforme. La tendance en hauteur.',
    'Sneakers mode beige, semelle épaisse. Le confort stylé.',
    'Escarpin cuir noir, talon fin. La puissance au féminin.',
    'Escarpin beige, talon bloc. L\'élégance stable.',
    'Mule cuir blanc, bout pointu. La touche mode.',
    'Mule cuir noir, semelleplate. Le confort chic.',
    'Tong cuir marron, bride unique. L\'été minimaliste.',
  ],
  pantalons: [
    'Slim noir, coupe haute, tissu stretch. La base du vestiaire masculin.',
    'Chino beige sable, coupe droite. L\'indispensable du dressing.',
    'Taille haute bleu nuit, plis devant. L\'élégance d\'une autre époque.',
    'Chino vert olive, coupe ajustée. Le militaire chic.',
    'Coupe droite gris chiné, pinces. Le pantalon qui va partout.',
    'Carreau prince de Galles, coupe large. Le retour du chic britannique.',
    'Bordeaux, coupe slim. L\'audace maîtrisée.',
    'Lin écru, coupe large. La légèreté estivale.',
    'Smoking noir, bande satin. La distinction jusqu\'au bout.',
    'Blanc cassé, chino coupe droite. La pureté d\'un classique.',
    'Denim indigo, slim brut. Le jean de caractère.',
    'Bleu ciel, chino coupe ajustée. La fraîcheur au quotidien.',
    'Tweed gris, coupe droite. L\'élégance campagne.',
    'Flanelle noire, coupe large. Le confort du luxe.',
    'Beige doré, chino coupe slim. La lumière à vos jambes.',
    'Pinacle noir, coupe fuselée. Le summum de l\'élégance.',
    'Plissé beige, taille haute. L\'aisance d\'un grand couturier.',
  ],
};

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

const catConfig = {
  costumes:    { folder:'costumes et vestes',              priceBase:15000, sizes:['38','40','42','44','46'] },
  chemises:    { folder:'chemises et hauts',               priceBase:5000,  sizes:['S','M','L','XL'] },
  accessoires: { folder:'Accessoires Montres . Ceintures', priceBase:4000,  sizes:[] },
  chaussures:  { folder:'chaussures et sneakers',          priceBase:10000, sizes:['39','40','41','42','43','44'] },
  pantalons:   { folder:'pantalons Slim . Chino',          priceBase:6000,  sizes:['36','38','40','42','44'] },
};

let idx = 100;
for (const [catId, cat] of Object.entries(catConfig)) {
  const dir = path.join('public/images', cat.folder);
  if (!fs.existsSync(dir)) continue;
  const files = fs.readdirSync(dir).filter(f => /\.(jpg|png|jpeg)$/i.test(f));
  files.forEach((file, i) => {
    idx++;
    const name = luxuryNames[catId]?.[i] || `${catId} ${idx}`;
    const desc = luxuryDesc[catId]?.[i] || 'Pièce de qualité premium — Sélection CAD.';
    existing.push({
      id: `${catId}-${idx}`,
      name,
      category: catId,
      price: cat.priceBase + (i % 5) * 1000,
      currency: 'FCFA',
      images: [`/images/${encodeURIComponent(cat.folder)}/${file}`],
      sizes: cat.sizes.length > 0 ? cat.sizes : undefined,
      description: desc,
    });
  });
}

const lines = [
  "import { Product } from './store'",
  "",
  "export const products: Product[] = [",
];
existing.forEach(p => {
  lines.push("  {");
  Object.entries(p).forEach(([k, v]) => {
    if (v === undefined) return;
    if (typeof v === 'string') {
      lines.push(`    ${k}: '${v.replace(/'/g, "\\'")}',`);
    } else if (typeof v === 'number') {
      lines.push(`    ${k}: ${v},`);
    } else if (Array.isArray(v)) {
      lines.push(`    ${k}: [${v.map(x => `'${x}'`).join(', ')}],`);
    } else if (typeof v === 'boolean') {
      lines.push(`    ${k}: ${v},`);
    }
  });
  lines.push("  },");
});
lines.push("]");
lines.push("");
lines.push("export const categories = [");
lines.push("  { id: 'tout',        label: 'Toute la Collection', count: products.length },");
['costumes','chemises','pantalons','chaussures','accessoires'].forEach(c => {
  const label = c.charAt(0).toUpperCase() + c.slice(1);
  lines.push(`  { id: '${c}', label: '${label}', count: products.filter(p => p.category === '${c}').length },`);
});
lines.push("]");
lines.push("");
lines.push("export const featuredProducts = products.filter(p => p.isFeatured)");
lines.push("");
lines.push("export const formatPrice = (price: number, currency = 'FCFA') =>");
lines.push("  `$" + "{price.toLocaleString('fr-FR')} ${currency}`");

fs.writeFileSync('src/lib/products.ts', lines.join('\n') + '\n', 'utf-8');
console.log('✅ Done — ' + existing.length + ' products with luxury names');
