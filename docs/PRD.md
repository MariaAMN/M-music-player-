# PRD · <M-music-player>

> Documento de requisitos del producto (Product Requirements Document).
> Complétalo en el Sprint 0 (historia H0.3) y pide la aprobación del profesor en un Issue.
> Cada requisito funcional (RF) se convierte en un Issue con la plantilla "Historia de usuario".

| Campo | Valor |
| --- | --- |
| Alumno |MariaAMN |
| Proyecto n.º |1|
| Sitio de referencia |Spotify |
| Compañero revisor |Jeison Pernia |
| URL desplegada | (se completa en el Sprint 5) |

## 1. Problema

Algunos reproductores de música web son pesados o sobrecargan la interfaz con anuncios y menús complejos. Los usuarios necesitan una aplicación ligera, rápida que les permita organizar su catálogo de música local o en streaming y gestionar listas de reproducción sin interrupciones.
## 2. Usuarios

- **Usuario principal:** Estudiante o usuario que busca escuchar música en la web de forma ágil desde su laptop o teléfono móvil.
- **Usuario secundario:** Profesor académico que evalúan la calidad del código y el rendimiento del mismo.
## 3. Objetivo y métrica de éxito

Objetivo: Permitir la reproducción continua de canciones y la gestión de playlists en menos de 3 clics.
Metrica:Carga inicial de la aplicación en menos de 3 segundos y reproducción inmediata al hacer clic en un tema.

## 4. Alcance del MVP

Entre 5 y 8 funcionalidades que SÍ entran este semestre.

1. Exploración del catálogo de canciones y álbumes.
2. Controles completos de audio (Play, Pause, Anterior, Siguiente, Barra de progreso).
3. Creación y edición de listas de reproducción (Playlists). 
4. Gestión de cola de reproducción. 
5. Búsqueda y filtrado rápido por canción o artista.

### Funcionalidades → carpetas de `src/` (screaming architecture)

Cada funcionalidad del alcance será una carpeta en `src/`. Nómbralas en inglés y en plural.

| Funcionalidad | Carpeta |
| --- | --- |
|Reproductor de audio |`src/player` | 
| Listas de reproducción | `src/playlists` | 
| Catálogo de canciones | `src/tracks` | 
| Usuarios / Perfiles | `src/users` |


## 5. Fuera de alcance

Lo que NO vas a construir.

- Descarga de archivos de audio a la memoria local. 
- Integración con APIs externas de pago (como Spotify SDK comercial). 
- Sistema de pagos o suscripciones Premium.

## 6. Requisitos funcionales

| ID | Requisito | Prioridad (alta, media, baja) |
| --- | --- | --- |
| RF-01 | Reproducir, pausar y saltar pistas de audio | Alta | 
| RF-02 | Crear y guardar listas de reproducción personalizadas | Alta | 
| RF-03 | Buscar canciones por título o artista | Media | | RF-04 | Visualizar la cola de canciones pendientes | Media |

## 7. Requisitos no funcionales

- Responsive, móvil primero (375 px y 1280 px).
- Lighthouse ≥ 90 en Accesibilidad y Buenas prácticas.
- 0 errores en la consola del navegador.
- Funciona con 10.000 registros sin congelarse.

## 8. Modelo de datos

1. `users`  ( Usuarios del sistema)
-`id`: SERIAL PRIMARY KEY 
-`username`: VARCHAR(50) UNIQUE NOT NULL 
-`email`: VARCHAR(255) UNIQUE NOT NULL 
-`password_hash`: VARCHAR(255) NOT NULL 
-`created_at`: TIMESTAMP DEFAULT CURRENT_TIMESTAMP 

2. `artists` (Artistas / Agrupaciones) 
-`id`: SERIAL PRIMARY KEY 
-`name`: VARCHAR(100) NOT NULL 
-`bio`: TEXT 
-`image_url`: VARCHAR(500) 
-`created_at`: TIMESTAMP DEFAULT CURRENT_TIMESTAMP 

3. `albums` (Álbumes musicales - Relación 1:N con `artists`) 
-`id`: SERIAL PRIMARY KEY 
- `artist_id`: INT NOT NULL REFERENCES artists(id) ON DELETE CASCADE 
- `title`: VARCHAR(150) NOT NULL 
-`release\_year\`: INT CHECK (release_year >= 1900) 
- `cover_url`: VARCHAR(500) 
- `created_at`: TIMESTAMP DEFAULT CURRENT_TIMESTAMP 

4. `tracks\` (Canciones / Pistas - Relación 1:N con `albums`) 
- `id`: SERIAL PRIMARY KEY 
- `album_id`: INT NOT NULL REFERENCES albums(id) ON DELETE CASCADE 
- `title`: VARCHAR(150) NOT NULL 
- `duration_seconds`: INT CHECK (duration_seconds > 0) 
- `track_number`: INT CHECK (track_number > 0) 
- `audio_url`: VARCHAR(500) NOT NULL 
- `created_at`: TIMESTAMP DEFAULT CURRENT_TIMESTAMP 

5. `playlists\` (Listas de reproducción - Relación 1:N con `users`) 
- `id`: SERIAL PRIMARY KEY 
- `user_id`: INT NOT NULL REFERENCES users(id) ON DELETE CASCADE 
- `name`: VARCHAR(100) NOT NULL 
- `description`: TEXT 
- `is_public`: BOOLEAN DEFAULT true 
- `created_at`: TIMESTAMP DEFAULT CURRENT_TIMESTAMP 

6. `playlist_tracks` (Tabla intermedia N:M entre `playlists` y `tracks`) 
- `playlist_id`: INT NOT NULL REFERENCES playlists(id) ON DELETE CASCADE 
- `track_id`: INT NOT NULL REFERENCES tracks(id) ON DELETE CASCADE 
- `position`: INT NOT NULL CHECK (position > 0) 
- `added_at`: TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
- PRIMARY KEY: (`playlist_id`, `track_id`)



## 9. Reto técnico distintivo

Implementación de estructuras de datos propias en `src/shared/structures/` para gestionar el bucle de reproducción sin depender de librerías externas. 

## 10. Riesgos y preguntas abiertas

Optimización del almacenamiento de archivos de audio de gran tamaño.

MoODELO DE DATOS INICIAL:
 1.Entidad:`Album` (Álbumes)
 `id` (INT, PK, Autoincremental): Identificador único del álbum. 
 -`titulo` (VARCHAR 100, NOT NULL): Nombre del álbum (ej.Neón Vibes). 
 -`artista` (VARCHAR 100, NOT NULL): Nombre del artista o estudio (ej.M-Music Studio).
- `anio` (INT): Año de lanzamiento (ej.2026). 
- `portada_url` (TEXT): Ruta o URL de la imagen de portada.
 -`total_pistas` (INT): Número de canciones del álbum.
 
 2. Entidad: `Track` (Canciones / Pistas)
 - `id` (INT, PK, Autoincremental): Identificador único de la canción.
 - `album_id` (INT, FK -&gt; Album.id): Álbum al que pertenece la pista.
 - `numero_pista` (INT): Posición dentro del álbum.
 -`titulo` (VARCHAR 150, NOT NULL): Nombre del tema (ej. Sintetizadores en la Noche). 
 -`artista` (VARCHAR 100): Artista principal o colaborador. 
 -`duracion` (VARCHAR 10): Tiempo del audio (ej.3:45). 
 -`audio_url` (TEXT): Ruta del archivo de audio para reproducción.

3. Entidad:`Playlist` (Listas de Reproducción) 
- `id` (INT, PK, Autoincremental): Identificador de la lista. 
- `nombre` (VARCHAR 100, NOT NULL): Nombre de la lista (ej. Mis Favoritos de Neón). 
-`descripcion` (TEXT): Breve descripción opcional. 
-`fecha_creacion` (DATETIME): Fecha en que se creó la lista. 

4. Entidad: `UserFavorite` (Canciones Guardadas) 
- `id` (INT, PK, Autoincremental): Identificador del registro. 
- `track_id` (INT, FK -&gt; Track.id): Canción marcada como favorita. 
-`fecha_agregado` (DATETIME): Fecha de guardado en la biblioteca.