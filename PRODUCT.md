# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Femmes d'Arequipa** qui achètent un bijou pour elles-mêmes, au quotidien ou pour une occasion.
- **Acheteurs de cadeaux** : personnes qui offrent un bijou (anniversaire, fête des mères, Saint-Valentin, baptême…).
- **Touristes** de passage à Arequipa qui cherchent un bijou à rapporter.

La vente en gros existe en boutique (« Ventas al por mayor y menor » sur la banderole), mais les revendeurs ne sont **pas** une cible prioritaire du site.

## Product Purpose

Site vitrine et catalogue de **Marleny Joyería**, boutique physique de bijoux à Arequipa (Pérou). Il présente les modèles avec leur prix en soles, donne envie de commander ou de passer en boutique, et facilite le contact. Un bon résultat : la visiteuse trouve un modèle qui lui plaît et écrit sur WhatsApp ou vient Calle Ayaviri 100.

## Positioning

- **Grand choix de modèles** : beaucoup de designs différents (filigrane, pierres de couleur, perles, cristaux, pendentifs, sets collier + boucles, bracelets à breloques).
- **Accueil en boutique** : conseil personnalisé et relation de confiance sur place.

## Operating Context

- Boutique physique : **Calle Ayaviri 100, Arequipa**. Ouverte du **lundi au samedi, 8h–18h**.
- Contact et commande : téléphone et WhatsApp **964 167 861**.
- Paiement : **Yape** et **efectivo** uniquement, pour l'instant.
- Pas de panier ni de checkout pour le moment : chaque produit renvoie vers WhatsApp avec un message pré-rempli. Le panier et le checkout sont prévus dans une étape ultérieure.

## Capabilities and Constraints

- Site **en espagnol uniquement** (locale `es`) ; tous les textes vivent dans `messages/es.json` (next-intl), sans texte en dur.
- Prix en soles, format `S/ 0.00`.
- Pages actuelles : Inicio (`/`) et Tienda (`/tienda`, avec filtre par catégorie, recherche et tri).
- Catégories actuelles : Juegos (collier + boucles), Collares, Pulseras.
- **Matériaux : à confirmer par produit.** Les bijoux ne sont pas tous en argent 950 (la boutique vend aussi du plaqué or 14k/18k et de l'acier inoxydable). Le propriétaire fournira le matériau de chaque produit plus tard ; ne pas affirmer « Plata 950 » de façon générique tant que ce n'est pas confirmé.
- **Prix : provisoires** dans `src/lib/products.ts`, en attente des vrais prix.
- **Noms des produits : provisoires**, choisis d'après les photos.
- Déploiement prévu sur Vercel ; variable `NEXT_PUBLIC_SITE_URL` à définir.

## Brand Commitments

- Nom affiché : **Marleny Joyería** (la banderole d'origine dit « Importaciones Marleny »).
- Logo : M couronné avec des branches fleuries de chaque côté, redessiné en SVG doré (`src/components/Logo.tsx`) d'après la banderole (`images/logo.jpg`).
- Couleurs imposées par le brief initial : **rouge et/ou doré** ; **thème sombre**.

## Evidence on Hand

- Photos produits générées avec Higgsfield à partir des photos réelles : `images/images_pulgares/resultats/` (22 bracelets) et `images/images_collares-y-aretes/resultats/` (17 sets et colliers). Photos d'origine dans les dossiers `origine/`, correspondances dans `correspondance.csv`.
- Photo d'ambiance des bracelets : `images/IMG_3605.jpg`.
- Photo de la banderole : `images/logo.jpg`.
- **Absents, à ne pas inventer** : avis clients, témoignages, réseaux sociaux (WhatsApp uniquement), historique ou année de création, certifications, livraison et retours.

## Product Principles

1. **Le bijou d'abord** : chaque page met les pièces en valeur et aide à choisir parmi un large catalogue.
2. **Du site à la conversation** : la commande passe par WhatsApp ou par la visite en boutique. Le contact doit toujours être à un geste.
3. **Ancré à Arequipa** : adresse, horaires et moyens de paiement réels, visibles et exacts.
4. **Ne rien affirmer sans confirmation** : matériaux, prix et disponibilités viennent du propriétaire.
5. **Mobile d'abord** : la clientèle arrive surtout depuis WhatsApp et son téléphone.
