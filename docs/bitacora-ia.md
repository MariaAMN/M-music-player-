Bitácora de Uso de Inteligencia Artificial
 Sesión: H10.1 
 - Diseño del Modelo ER (Sprint 2) 
 - Fecha: 5 de diciembre de 2026 
 - Asistente:Gemini Notebook (Asesor Virtual) 
 - Objetivo: Definición de la estructura relacional de la base de datos PostgreSQL para M-Music Player.
 
 Registro de Interacción:
 - Prompt / Solicitud del estudiante:
 "Necesito que hagas el rol de asesor para que me ayudes a coregir, evaluar y completar la actividad indicada en una captura, (dicha captura contiene las instrucciones de la actividad del sprint 2),para ir creando la BASE DE DATOS Y API."
 
 - Respuesta / Asesoría de la IA: La IA guio la estructuración del Modelo ER definiendo 5 tablas principales (`users`, `artists`, `albums`, `tracks`, `playlists`) más una tabla intermedia `playlist_tracks` para la relación (N:M), especificando claves primarias, foráneas con borrado en cascada y restricciones `CHECK`. 
 
 - Validación del Estudiante:Se revisó la coherencia del esquema relacional con las pantallas del reproductor M-Music Player y se verificó el cumplimiento de las restricciones antes de su incorporación al `PRD.md`.

Sesión: H10.2 
- Migración SQL (Sprint 2) 
- Fecha: 5 de diciembre de 2026 
- Asistente: Gemini Notebook (Asesor Virtual) 
- Objetivo:Creación del script DDL de migración PostgreSQL `002_m_music.sql`.

 Registro de Interacción 
 
 - Prompt / Solicitud del estudiante:"Avanzar a la Historia H10.2 para crear la migración de base de datos." 
 - Respuesta / Asesoría de la IA: La IA proporcionó el script SQL DDL parametrizado usando `CREATE TABLE IF NOT EXISTS`, claves primarias, foráneas con `ON DELETE CASCADE` y validaciones `CHECK`. 
 - Validación del Estudiante: Se verificó la sintaxis SQL en PostgreSQL y la correcta ubicación dentro de `db/migrations/002_m_music.sql`.

 Sesión: H10.3 
 - Carga Masiva de Datos (Sprint 2) 
 - Fecha:5 de diciembre de 2026 
 - Asistente:Gemini Notebook (Asesor Virtual) 
 - Objetivo:Adaptación de `db/seed.ts` para la carga masiva de más de 10.000 registros con `generate_series`. 
 Registro de Interacción 
 - Prompt / Solicitud del estudiante: "Avanzar a la Historia H10.3 Carga Masiva de 10.000 Registros. 
 - Respuesta / Asesoría de la IA: La IA explicó la diferencia entre la plantilla de ejemplo `tasks` y las tablas reales de M-Music Player, suministrando el script SQL optimizado con `generate_series` para insertar 10.500 registros en las 6 tablas relacionales. 
 - Validación del Estudiante:Se verificó que el script utilice transacciones `BEGIN`/`COMMIT` y borrado reproducible `TRUNCATE`.

 Sesión: H5.1 
 - API REST de Tracks (Sprint 2) 
 - Fecha: 5 de diciembre de 2026 
 - Asistente: Gemini Notebook (Asesor Virtual) 
 - Objetivo:Creación del módulo API REST CRUD para la entidad `tracks` en `src/tracks/` con Screaming Architecture. 

  Registro de Interacción 
  -*Prompt / Solicitud del estudiante: "Implementación del Repositorio y Rutas API para la entidad principal." 
  - Respuesta / Asesoría de la IA: La IA estructuró la carpeta `src/tracks/` conteniendo el modelo Zod (`track.model.ts`), el repositorio 
  con consultas SQL nativas (`track.repository.ts\`) y las rutas Express (`track.routes.ts`). -Validación del Estudiante:Se verificó la adhesión a Screaming Architecture y la correcta implementación de los endpoints HTTP (GET, POST, PUT, DELETE).

  Sesión: H2.1 
  - Documentación y Validación de Screaming Architecture (Sprint 2) 
  - Fecha:5 de diciembre de 2026 
  - Asistente: Gemini Notebook 
  - Objetivo:Actualización de `docs/arquitectura.md` con el módulo `src/tracks/` y comprobación automatizada de arquitectura. 
  
  Registro de Interacción 
  - Prompt del estudiante: "Verificación de arquitectura". 
  - Respuesta de la IA: Se orientó la edición de `docs/arquitectura.md` reflejando la estructura por dominio de negocio y la ejecución exitosa de `npm test`. 
  - Validación: Pruebas unitarias de arquitectura en verde (`3 passed`).

  Sesión: H2.2 y H2.3 
  - Configuración de DEBUG y Compilación Build (Sprint 2) 
  - Fecha:5 de diciembre de 2026 
  - Asistente: Gemini Notebook 
  - Objetivo: Verificar la compilación de producción en verde (`npm run build`) y la configuración del modo DEBUG. ### Registro de Interacción 
  - Prompt del estudiante: "Verificación H2.2 y H2.3 build en verde". 
  - Respuesta de la IA: Se confirmó la correcta ejecución de `npm run build` y la generación de la carpeta `dist/`. 
  - Validación:Compilación exitosa en verde (`✓ built in 2.69s`).

  Sesión: H2.4 
  - Definición de Tipos y Typecheck (Sprint 2) 
  - Fecha: 5 de diciembre de 2026 
  - Asistente:Gemini Notebook 
  - Objetivo:Confirmar que los tipos del módulo `src/tracks/track.model.ts\` y del proyecto superan la verificación estricta de TypeScript. 
  
  Registro de Interacción 
  - Prompt del estudiante:"Verificación de H2.4 con "npm run typecheck",mediante una captura de pantalla
  - Respuesta de la IA:Se analizó el resultado de `npm run typecheck` (`tsc --noEmit`), confirmando 0 errores de compilación. 
  - Validación:Comprobación de tipos en verde sin errores en consola.