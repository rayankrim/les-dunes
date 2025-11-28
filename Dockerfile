# ---- 1. Étape de Build ----
# Cette étape installe les dépendances (y compris de dev) et construit le projet.
FROM node:20-alpine AS builder

# Définir le répertoire de travail
WORKDIR /app

# Copier les fichiers de dépendances et les installer
# On copie uniquement ces fichiers d'abord pour profiter du cache de Docker
COPY package*.json ./
RUN npm install

# Copier tout le reste du code source
COPY . .

# Exécuter le script de build pour la production
# Cela va créer le dossier /dist avec le client et le serveur prêts pour la prod.
RUN npm run build

# ---- 2. Étape de Production ----
# Cette étape crée l'image finale, plus légère, avec uniquement le nécessaire pour tourner.
FROM node:20-alpine AS runner

# Définir le répertoire de travail
WORKDIR /app

# S'assurer que l'environnement est bien en production
ENV NODE_ENV=production
ENV PORT=5000

# Copier les fichiers de dépendances...
COPY package*.json ./
# ...et installer UNIQUEMENT les dépendances de production
RUN npm install --omit=dev

# Copier les fichiers construits depuis l'étape "builder"
COPY --from=builder /app/dist ./dist

# Exposer le port que le serveur écoute (défini par l'ENV PORT)
EXPOSE 5000

# La commande pour démarrer l'application.
# 'npm start' est défini dans package.json comme "NODE_ENV=production node dist/index.js"
CMD ["node", "dist/index.js"]
