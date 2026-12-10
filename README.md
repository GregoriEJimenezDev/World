# Hola Mundo · iOS Web App (CI/CD con Docker Hub y Render.com)

Aplicación web estática estilo iOS a pantalla completa servida con **Nginx (`nginx:alpine`)**, construida y publicada automáticamente con **GitHub Actions** hacia **Docker Hub** y desplegada en **Render.com**.

## Estructura del proyecto

- `hola_mundo_ios_web_app.html`: Página web clásica y minimalista con `¡Hola, Mundo!`.
- `Dockerfile`: Imagen basada en `nginx:alpine` que sirve el HTML en el puerto `80`.
- `.github/workflows/deploy.yml`: Pipeline de CI/CD que se ejecuta en cada `push` a `main`.
- `.gitignore`: Exclusiones locales de sistema, editor, entorno y logs.

---

## 1. Configurar los 3 secretos en GitHub

En tu repositorio de GitHub, ve a **Settings → Secrets and variables → Actions → New repository secret** y crea estos tres secretos:

1. `DOCKERHUB_USERNAME`: Tu usuario de Docker Hub (en minúsculas).
2. `DOCKERHUB_TOKEN`: Un **Access Token** de Docker Hub (en Docker Hub: **Account Settings → Personal access tokens → Generate new token** con permisos de *Read & Write*).
3. `RENDER_DEPLOY_HOOK`: La URL del **Deploy Hook** que obtendrás en Render.com en el siguiente paso.

---

## 2. Configurar el Web Service en Render.com

1. Inicia sesión en [Render.com](https://render.com) y haz clic en **New + → Web Service**.
2. Selecciona **Deploy an existing image from a registry**.
3. En **Image URL**, introduce:
   ```text
   docker.io/<TU_DOCKERHUB_USERNAME>/hola-mundo-ios:latest
   ```
   *(Asegúrate de que el repositorio en Docker Hub sea público, o configura las credenciales del registro en Render si es privado).*
4. Elige el plan (por ejemplo **Free**). Render detectará el puerto `80` del `Dockerfile` (si te pide puerto, indica `80` o `PORT=80`).
5. Crea el servicio, ve a su pestaña **Settings → Deploy Hook**, copia la URL generada y guárdala en GitHub como el secreto `RENDER_DEPLOY_HOOK`.

A partir de ese momento, cada `git push` a la rama `main` reconstruirá la imagen `hola-mundo-ios` (`latest` y `${{ github.sha }}`), la subirá a Docker Hub y disparará el redespliegue automático en Render.com.

---

## Prueba local opcional con Docker

```cmd
docker build -t hola-mundo-ios .
docker run -d -p 8080:80 hola-mundo-ios
```

Luego abre `http://localhost:8080` en tu navegador.
