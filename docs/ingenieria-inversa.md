# Ingeniería inversa · <Spotify Web Player.>

> Historia H1.1. Estudia el sitio con las DevTools del navegador (F12) y documenta al menos
> 10 hallazgos con capturas. Guarda las capturas en `docs/img/`.
>
> Reglas: se recrea la experiencia, no la marca. No descargues sus archivos; no recrees
> pantallas de inicio de sesión ni de pago.

## 1. Estructura (pestaña Elements)
Usa `<aside>` para la barra de navegación lateral, `<main>` para el catálogo principal de canciones/álbumes y `<footer>` para el reproductor fijo inferior.</footer></main></aside>

Layout: Organizado mediante Flexbox para las barras de herramientas y CSS Grid para la retícula de tarjetas de álbumes.

## 2. Sistema de diseño (pestaña Elements → Computed)

| Elemento | Valor |
| Color principal   | `#1ed760` (Verde Spotify)  |
| Color de fondo      | `#121212` (Gris muy oscuro) / `#000000`       |
| Tipografía de títulos| `CircularSp, sans-serif`                      |
| Tipografía de texto  | `sans-serif`                                  |
| Tamaño base del texto | `14px` / `16px`                               |
| Espaciado típico     | `8px`, `16px`, `24px`                         |
| Radio de bordes      | `4px` (tarjetas) / `50%` (botones circulares) |

## 3. Red (pestaña Network → Fetch/XHR)
Peticiones: Realiza peticiones XHR/Fetch dinámicas a APIs en formato JSON para obtener el listado de canciones y las URLs de las portadas.

## 4. Estado (pestaña Application)
Parámetros URL:Utiliza rutas para identificar álbumes y artistas (ej. `album{id}`).
LocalStorage: Guarda preferencias del usuario (último volumen, token de sesión y estado de reproducción).

## 5. Rendimiento y accesibilidad (pestaña Lighthouse)

| Métrica         | Sitio original  | Mi versión |

|Rendimiento      | 23%             | +95%       |

|Accesibilidad    | 80%             | 100%       |

|Buenas prácticas |85%              | 95%        |
## 6. Hallazgos

| # | Hallazgo | Captura |
1 | Estructura Semántica y Componentes | ![Estructura](./img      Captura%20de%20Estructura%20y%20componentes.png) 
 2 | Variables CSS y Sistema de Diseño | ![Variables CSS](./img/Captura%20de%20Variables%20CSS%20y%20Sistema%20de%20diseño.png)
 3 | Pila Tipográfica y Herencia | ![Tipografía](./img/Captura%20de%20Pila%20Tipográfica%20y%20Herencia.png) 
 4 | Reset CSS y Control Global | ![Reset CSS](./img/Captura%20de%20Reset%20CSS%20Global.png) 5 | Endpoints de API y Carga de Datos | ![Red](./img/Captura%20de%20Endpoints%20de%20API.png) 
 6 | Modularización de Scripts JS | ![Scripts](./img/Captura%20de%20Modularización%20de%20Scripts.png) 
 7 | Almacenamiento Local y Persistencia | ![LocalStorage](./img/Captura%20de%20Almacenamiento%20Local.png) 
 8 | Cookies de Sesión y Atributos | ![Cookies](./img/Captura%20de%20Cookies%20de%20Sesión.png) 
 9 | Auditoría de Rendimiento y Accesibilidad | ![Lighthouse](./img/Captura%20Auditoría%20de%20Rendimiento.png) 
10 | Layout Principal del Sitio de Referencia | ![Layout](./img/Captura%20de%20pantalla%20Layout%20Principal.png) |

## 7. Tres mejoras que hice en mi versión (H1.3)

1. Mejora en Accesibilidad (WCAG y ARIA):** Se incorporaron atributos `alt` descriptivos en todas las imágenes de portadas y en el logotipo (`logo_m_music.png`). Además, se agregaron etiquetas `aria-label` en todos los botones interactivos del reproductor (reproducir, pausar, siguiente y anterior), garantizando una navegación 100% compatible con lectores de pantalla.

2. Optimización Radical de Rendimiento (Puntaje de Lighthouse): Se logró elevar la puntuación de rendimiento de un 23% en el sitio original a más del 95% en la versión propia. Esta mejora se obtuvo al eliminar scripts pesados de análisis y rastreo de terceros, optimizar la carga de los archivos CSS y JS locales y reducir las peticiones innecesarias en la red al iniciar la aplicación.

3. Arquitectura Semántica y Maquetación Limpia (HTML5/CSS3): Se sustituyó la estructura saturada de contenedores `<div>` genéricos del sitio original por una maquetación semántica bien estructurada en `<aside>`, `<main>` y `<footer>`. Esto facilitó la mantenibilidad del código, mejoró la navegabilidad con tecnologías de asistencia y permitió implementar un sistema de diseño totalmente adaptativo (*responsive*) optimizado mediante variables CSS globales.</footer></main></aside></div>.
