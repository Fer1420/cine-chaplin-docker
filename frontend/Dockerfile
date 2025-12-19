# ===== BUILD QUASAR =====
FROM node:20 AS build

WORKDIR /app

# Copiamos TODO el proyecto Quasar
COPY . .

# Instalamos dependencias SIN postinstall
RUN npm install --ignore-scripts

# Build del frontend
RUN npx quasar build


# ===== NGINX =====
FROM nginx:alpine

RUN rm -rf /usr/share/nginx/html/*

COPY --from=build /app/dist/spa /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
