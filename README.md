# NOVA SPORT — Boutique de bandeau de sport

Site vitrine e-commerce responsive en HTML, CSS et JavaScript, prêt à publier avec GitHub Pages.

**Propriétaire du site : Ayoub Ayari.**

## Avant publication (important)

Ouvre `script.js` et modifie ces deux valeurs :

```js
const WHATSAPP_NUMBER = "216XXXXXXXX"; // Ton numéro réel, sans + ni espaces
const PRODUCT_PRICE = 29.900;          // Prix en dinars tunisiens
```

Exemple de format pour un numéro tunisien : `21620123456`.

Dans `index.html`, tu peux aussi modifier :
- `NOVA SPORT` : nom de ta boutique.
- Le nom, la description et les caractéristiques du produit.
- Le prix affiché (il est automatiquement calculé dans le formulaire à partir de `script.js`).

## Tester sur ton PC

1. Extrais le fichier ZIP.
2. Ouvre le dossier `nova-sport-store`.
3. Double-clique sur `index.html` pour ouvrir le site dans ton navigateur.
4. Teste le formulaire après avoir configuré ton numéro WhatsApp.

## Publier gratuitement sur GitHub Pages

1. Connecte-toi à https://github.com et crée un nouveau dépôt (repository), par exemple `nova-sport`.
2. Choisis **Public** et crée le dépôt.
3. Dans le dépôt, clique **Add file → Upload files**.
4. Envoie `index.html`, `style.css`, `script.js` et le dossier `assets` (avec son image).
   - Important : `index.html` doit être à la racine du dépôt, pas dans un sous-dossier supplémentaire.
5. Clique **Commit changes**.
6. Va dans **Settings → Pages**.
7. Dans **Build and deployment**, choisis **Deploy from a branch**.
8. Choisis la branche **main** et le dossier **/(root)**, puis clique **Save**.
9. Attends quelques minutes : GitHub affichera l'adresse publique de ton site dans cette page.

## Ce que le site fait / ne fait pas

- Adapté aux mobiles, tablettes et ordinateurs.
- Présentation du produit, avantages, FAQ et formulaire de commande.
- Le formulaire prépare un message WhatsApp avec les coordonnées et le total.
- Il n'y a pas de paiement en ligne, de base de données, ni de gestion automatique du stock. Les commandes doivent être confirmées par le vendeur.

## Image et marque

L'image fournie a été recadrée depuis la capture envoyée. Elle montre un bandeau avec un logo Nike. Ce site n'est pas affilié à Nike et ne certifie pas l'authenticité du produit. Avant de vendre un article portant une marque, vérifie son authenticité et ton droit de le commercialiser. Ne le présente pas comme un produit officiel si tu ne peux pas le prouver.
