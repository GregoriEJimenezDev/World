FROM nginx:alpine

COPY hola_mundo_ios_web_app.html /usr/share/nginx/html/index.html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
