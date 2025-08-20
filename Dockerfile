FROM node:20-alpine

# Instalar dumb-init para manejo correcto de señales (PID 1)
RUN apk add --no-cache dumb-init

# Crear directorio y cambiar permisos
RUN mkdir -p /home/node/app/node_modules && chown -R node:node /home/node/app

# Configurar directorio de trabajo
WORKDIR /home/node/app

# Copiar archivos de dependencias como usuario node
COPY --chown=node:node package*.json ./

# Cambiar a usuario node ANTES de npm install
USER node

# Instalar dependencias - USAR npm install si no hay package-lock.json
RUN npm install --only=production && npm cache clean --force

# Copiar código fuente
COPY --chown=node:node . .

# Exponer puerto
EXPOSE 3000

# Usar dumb-init con node directo (NO npm start)
CMD ["dumb-init", "node", "index.js"]