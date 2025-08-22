# Usa una imagen base de Nginx ligera
FROM nginx:alpine

# Copia tus archivos de sitio web estático al directorio de Nginx
COPY . /usr/share/nginx/html

# Cambia el puerto de Nginx al 8080 para Cloud Run
RUN sed -i 's/listen\s\+80;/listen 8080;/' /etc/nginx/conf.d/default.conf

# Expone el puerto que Cloud Run usará
EXPOSE 8080

# Nginx se inicia por defecto al iniciar el contenedor
