# HD Next Print — premier lot du site définitif

Ce projet Next.js est séparé de la landing page et du site de transition Havet Digital. La cible de lancement reste début janvier 2027. Le premier lot couvre l’accueil, le catalogue, la présentation MyHD, le back-office et le parcours de demande par e-mail.

## Essayer localement

```powershell
pnpm install --frozen-lockfile
$env:CATALOG_LOCAL_ADMIN = "1"
pnpm dev
```

Ouvrir `http://127.0.0.1:4175/` et `http://127.0.0.1:4175/admin`. Le mode administrateur local fonctionne uniquement avec le serveur de développement, lié à l’interface de boucle locale. Pour tester une authentification, retirer ce mode et définir un mot de passe unique `CATALOG_ADMIN_PASSWORD` dans `.env.local`. L’administration en production requiert un mot de passe configuré, HTTPS et une revue des accès.

## Créer une fiche

1. Saisir une référence unique, un nom, une famille et les caractéristiques techniques vérifiées.
2. Rédiger la fiche ou utiliser le bouton de génération IA après avoir configuré `OPENAI_API_KEY` et `OPENAI_MODEL` côté serveur. Seuls les champs produit destinés au public sont transmis au fournisseur.
3. Enregistrer un brouillon, ouvrir son aperçu et vérifier les informations. La version publique existante reste disponible pendant la révision.
4. Cocher la case de validation et publier. L’URL reste stable lorsque le libellé change. Le bouton de devis reprend la référence.

Le contenu est conservé dans `.local/catalog.sqlite`. Utiliser `CATALOG_DB` pour sélectionner un fichier distinct, par exemple pour des essais. En charge multi-instance, remplacer le stockage local par une base partagée et conserver la séparation brouillon / publication. L’indexation est désactivée pendant ce premier lot.

En développement, le catalogue affiche six fiches de démonstration détaillées. Elles restent séparées des fiches réelles et servent à tester la navigation et le devis prérempli. Elles ne sont ni enregistrées dans la base ni exposées par la version de production.

## Intégrations à câbler et vérifier

- **Catalogue MyHD**. Obtenir la documentation de l’API, un environnement de test et des exemples de données. Mapper référence, famille, formats, matières, finitions, visuels autorisés et variantes. Le flux local utilise une saisie éditoriale.
- **Accès MyHD**. Le compte entreprise est obligatoire. Les boutons pointent vers les routes publiques d’inscription et de connexion de MyHD. Les variables `MYHD_SIGNUP_URL` et `MYHD_LOGIN_URL` permettent de changer de destination par environnement.
- **CRM**. Confirmer l’API et les champs de qualification. Aujourd’hui, le site compose un e-mail à `service@hdnextia.fr` avec la référence de la fiche sélectionnée.
- **Assistant IA client et comptes MyHD**. Inventorier les capacités réellement disponibles et les accès autorisés avant d’intégrer ces parcours.

Le socle éditorial retient **plus de 50 ateliers** et **96 % des ateliers partenaires en facturation directe**. L’élargissement des familles, les pages institutionnelles et métiers, le benchmark et le contenu éditorial complet font partie des lots suivants.

## Démonstrations et aide au brief

Les vidéos MP4 produites sont dans `public/myhd/`. Le clip catalogue utilise la capture fournie. Le clip sur la campagne multisite illustre un scénario fictif. Pour les réencoder, lancer `node scripts/render-myhd-demos.mjs CHEMIN_FFMPEG` depuis la racine du projet.

Le visiteur peut saisir un besoin, le dicter dans un navigateur compatible, puis relire et ouvrir le brief dans sa messagerie. La trame fonctionne sans fournisseur IA. Pour tester la reformulation avec le modèle en développement, définir `MYHD_ASSISTANT_ENABLED=1`, `OPENAI_API_KEY` et `OPENAI_MODEL` côté serveur. Avant d’ouvrir ce service au public, définir les limites d’usage, la politique de confidentialité et les informations de traitement. L’aperçu des mentions légales est accessible dans le pied de page et attend les données vérifiées de l’éditeur et de l’hébergeur.
# nextprint
