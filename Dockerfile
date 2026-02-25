# Estágio de Build
FROM node:18-alpine as build

WORKDIR /app

# Copia arquivos de dependências
COPY package*.json ./

# Instala dependências
RUN npm install

# Copia o restante do código
COPY . .

# Build da aplicação
RUN npm run build

# Estágio de Produção (Nginx para servir os arquivos estáticos)
FROM nginx:stable-alpine

# Copia os arquivos buildados para o diretório padrão do nginx
COPY --from=build /app/build /usr/share/nginx/html

# Expõe a porta 80
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
