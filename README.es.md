# AirDemo — Spring PetClinic

[English](README.md) · [العربية](README.ar.md)

Una versión del clásico ejemplo Spring PetClinic: una aplicación de clínica veterinaria para gestionar dueños de mascotas, sus mascotas, las visitas y los veterinarios de la clínica. Tiene un backend REST con [Spring Boot](https://spring.io/projects/spring-boot) 3 y un frontend con [React](https://react.dev/) 19 + [Vite](https://vite.dev/).

## Primeros pasos

Necesitas Java 21+, Maven y Node.js. Ejecuta el backend y el frontend en dos terminales:

```bash
# 1. Backend — API REST en http://localhost:8080
cd backend
mvn spring-boot:run

# 2. Frontend — interfaz en http://localhost:5173
npm install
npm run dev
```

El servidor de desarrollo de Vite redirige las peticiones `/api` al backend. Los datos se guardan en una base de datos H2 en memoria que se carga desde `backend/src/main/resources/data.sql` cada vez que arranca el backend, así que los cambios no se conservan entre reinicios.

## Funcionalidades

- Buscar dueños por apellido (si hay una sola coincidencia, se abre directamente)
- Añadir y editar dueños, con los errores de validación junto a cada campo
- Añadir y editar mascotas, y registrar visitas
- Ver los veterinarios y sus especialidades

## API REST

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/api/owners?lastName=` | Buscar dueños cuyo apellido empieza por el texto dado |
| `GET` | `/api/owners/{id}` | Dueño con sus mascotas y visitas |
| `POST` / `PUT` | `/api/owners`, `/api/owners/{id}` | Crear / actualizar un dueño |
| `GET` | `/api/pettypes` | Tipos de mascota disponibles |
| `POST` / `PUT` | `/api/owners/{id}/pets`, `/api/owners/{id}/pets/{petId}` | Añadir / actualizar una mascota |
| `POST` | `/api/owners/{id}/pets/{petId}/visits` | Añadir una visita |
| `GET` | `/api/vets` | Veterinarios con sus especialidades |

Los errores de validación devuelven `400` con `{"errors": {"campo": "mensaje"}}`.

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo de Vite con HMR |
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente el contenido generado en `dist/` |
| `npm run lint` | Analiza el frontend con [Oxlint](https://oxc.rs) |
| `mvn test` (en `backend/`) | Ejecuta las pruebas de la API del backend |

## Estructura del proyecto

```
backend/                     Aplicación Spring Boot (Maven)
  src/main/java/.../owner/   Entidades Owner, Pet, PetType, Visit + OwnerController
  src/main/java/.../vet/     Entidades Vet, Specialty + VetController
  src/main/java/.../system/  Gestión de errores (404, validación)
  src/main/resources/        application.properties, datos iniciales
src/main.jsx                 Monta <App /> dentro de un router
src/App.jsx                  Diseño (barra de navegación) y rutas
src/pages/                   Un componente por pantalla
src/components/              Campo de formulario y estado de carga/error compartidos
src/api.js                   Envoltorio de fetch para la API REST
src/index.css                Variables de diseño (claro/oscuro) y estilos base
src/App.css                  Estilos de diseño y componentes
```

Los estilos usan CSS normal con propiedades personalizadas definidas en `src/index.css`. Los temas claro y oscuro cambian automáticamente mediante `prefers-color-scheme`, así que es preferible usar las variables existentes (`--text`, `--text-h`, `--muted`, `--bg`, `--surface`, `--border`, `--accent`, `--danger`) en lugar de colores fijos.
