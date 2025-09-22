# Stage 1: Build React app
FROM node:20-alpine AS build
WORKDIR /app

# Clone frontend repo
RUN apk add --no-cache git
RUN git clone https://github.com/AnkithChowdary/NewsFrontend.git .
RUN npm install
RUN npm run build

# Stage 2: Serve with Nginx
FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
