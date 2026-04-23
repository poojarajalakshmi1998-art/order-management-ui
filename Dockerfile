# Step 1: Build Angular app
FROM node:20 as build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build --configuration production

# Step 2: Serve using nginx
FROM nginx:alpine

COPY --from=build /app/dist/order-management-ui /usr/share/nginx/html


EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]