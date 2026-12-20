FROM node:24-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
RUN rm /etc/nginx/conf.d/default.conf
COPY nginx.conf /etc/nginx/conf.d/default.conf
RUN mkdir -p /usr/share/nginx/html/SocialMediaDashboardWithThemeSwitcher
COPY --from=build /app/dist/analog/public/ /usr/share/nginx/html/SocialMediaDashboardWithThemeSwitcher/

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
