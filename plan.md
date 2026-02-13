ViteFait est une solution web de restauration rapide de nouvelle génération (Fast-Food 2.0). Contrairement aux sites classiques, il est conçu comme une Web App temps réel, optimisée pour la conversion et la rapidité de commande.

🎯 La Mission
Offrir une interface où l'utilisateur peut passer de "J'ai faim" à "Commande validée" en moins de 60 secondes, avec une personnalisation totale de ses plats.

🌟 Valeur Ajoutée (Points Clés)
Réactivité Totale (Real-time) : Grâce à Convex, les stocks et les statuts de commande sont mis à jour instantanément sans recharger la page.

Expérience Mobile-First : Interface tactile fluide inspirée des meilleures applications de livraison (UberEats/Deliveroo).

Architecture Moderne : Utilisation de React + TypeScript pour une maintenance facile et une sécurité du code accrue.

Gestion Intelligente : Un tableau de bord pour le restaurateur qui reçoit les commandes en direct.

II. Plan de Travail Détaillé (Step-by-Step)
Ce plan est divisé en 4 phases clés pour une progression logique.

Phase 1 : Architecture et Données (Le Cœur)
C'est ici que l'on définit "l'intelligence" du site avec Convex.

Modélisation du Schéma : Définir les tables dishes (plats), categories et orders (commandes) dans convex/schema.ts.

Insertion des Données : Créer des fonctions de "seed" pour remplir la base de données avec vos premiers burgers et tacos.

Authentification (Optionnel) : Configurer Clerk ou l'auth native de Convex pour que les clients puissent retrouver leurs adresses.

Phase 2 : Développement du Frontend (Le Visuel)
Utilisation de React et Tailwind CSS pour créer l'interface.

Layout & Navigation : Créer une barre de navigation fixe et un système de catégories qui "scrolle" automatiquement.

Composants UI :

ProductCard : Image, prix, bouton "+" rapide.

CustomizerModal : Fenêtre pour choisir la sauce ou les suppléments.

Hooks de Données : Utiliser useQuery de Convex pour afficher les plats en direct depuis la base de données.

Phase 3 : Gestion du Panier et Commandes (La Logique)
State Management (Zustand) : Créer un "Store" global pour gérer le panier (ajouter, retirer, multiplier la quantité).

Calculateur de Prix : Logique TypeScript pour calculer le total avec les options choisies.

Mutation de Commande : Créer la fonction createOrder dans Convex qui envoie le panier final en base de données.

Phase 4 : Dashboard Administrateur & Déploiement (La Finition)
Vue "Cuisine" : Une page spéciale affichant les commandes par ordre d'arrivée avec un bouton "Marquer comme Prêt".

Optimisation SEO & Performance : Compression des images de burgers (WebP) pour un chargement instantané.

Mise en ligne : Déploiement sur Vercel pour le frontend et synchronisation automatique du backend Convex.