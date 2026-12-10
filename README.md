# World

Una pequeña ventana al planeta: una app web ligera en **Node.js + Express** con una interfaz adaptable, estado del servicio y publicación continua con **Docker**, **GitHub Actions** y **Render**.

## Ejecutar localmente

Requiere Node.js 22 o superior.

```bash
npm ci
npm test
npm start
```

Abre [http://localhost:3000](http://localhost:3000). El puerto puede cambiarse con la variable `PORT`.

## Rutas

| Ruta | Método | Descripción |
| --- | --- | --- |
| `/` | `GET` | Página World con información de la ejecución |
| `/health` | `GET` | Estado del servicio en JSON |

## Docker

```bash
docker build -t world-app .
docker run --rm -p 3000:3000 world-app
```

La imagen usa Node.js 22 Alpine, ejecuta el proceso como usuario sin privilegios y comprueba `/health`.

## Publicación continua

El workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) ejecuta las pruebas en cada `push` a `main` y también puede iniciarse manualmente desde **Actions**. Si configuras las credenciales, construye y publica `world-app` en Docker Hub con etiquetas `latest` y el SHA del commit; después invoca el deploy hook de Render.

En **Settings → Secrets and variables → Actions**, configura:

| Secreto | Uso |
| --- | --- |
| `DOCKERHUB_USERNAME` | Usuario de Docker Hub |
| `DOCKERHUB_TOKEN` | Token de Docker Hub con permisos de escritura |
| `RENDER_DEPLOY_HOOK` | Deploy Hook del Web Service en Render |

En Render, crea un Web Service usando la imagen `docker.io/<USUARIO_DOCKERHUB>/world-app:latest`, puerto `3000`, y copia su Deploy Hook a `RENDER_DEPLOY_HOOK`. Sin estos secretos, el job de pruebas sigue funcionando y los pasos de publicación/despliegue se omiten.
