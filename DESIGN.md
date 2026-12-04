# DESIGN.md · Dr. Fernando Gómez, periodoncia (v2, boutique oscuro)

Sitio de marca personal de un periodoncista en Posadas, en varias páginas.
**Sensación:** consultorio boutique. Oscuro, sereno, preciso. Se lee como una revista: títulos grandes, mucho aire, columnas asimétricas, fotos a sangre.

La paleta sale del propio consultorio: la pared azul marino profundo y las letras doradas del logo de FLOD. No se basa en sitios de referencia porque no hubo ejemplos reales para comparar.

## Color

El sitio alterna secciones oscuras (base) y secciones claras (`.claro`) para que no sea todo oscuro.

| Token | Valor | Uso |
|---|---|---|
| `--tinta` | `#111C29` | Fondo general |
| `--tinta-2` | `#172435` | Superficies: inputs, header al hacer scroll, bloques destacados |
| `--tinta-3` | `#0C141E` | Footer y franjas de cierre |
| `--hueso` | `#EDE7DE` | Texto principal y títulos (14:1 sobre tinta) |
| `--texto-2` | `#A9B2BD` | Texto secundario (8:1) |
| `--champan` | `#D2BC98` | Único acento: botón principal, links, numeración de etapas (9:1) |
| `--champan-2` | `#E3D2B4` | Hover del acento |
| `--linea` | `rgba(237,231,222,.14)` | Divisores y bordes |
| `--encia` | `#E3A395` | Solo en la ilustración del diente |
| `--error` | `#F2A49A` | Errores de formulario |
| `--exito` | `#9FD5B6` | Confirmaciones |
| `--papel` | `#EEE9E2` | Fondo de las secciones claras |

**Secciones claras (`.claro`)**: redefinen los tokens dentro de la sección: texto `#111C29`, texto secundario `#4E5B69`, acento bronce `#7A6240` (el champán no tiene contraste sobre papel), inputs blancos y botón principal en tinta con texto hueso. Se usan para manifiesto, señales, preguntas, "qué es la periodoncia", formación y formularios.

**WhatsApp**: el botón flotante usa el verde de WhatsApp `#25D366` con ícono blanco, por reconocimiento inmediato. Es la única excepción a la paleta.

## Tipografía

- **Cormorant Garamond** (500, 600): títulos. Serif de alto contraste, la voz "boutique". Nunca por debajo de 24px.
- **Jost** (400, 500): texto, navegación, botones y formularios.

| Token | Tamaño / interlineado | Uso |
|---|---|---|
| `--fs-hero` | clamp(48px, 7.4vw, 112px) / 0.95 | h1 de la portada |
| `--fs-h1` | clamp(44px, 6vw, 88px) / 1 | h1 de páginas internas |
| `--fs-h2` | clamp(36px, 4.4vw, 64px) / 1.05 | Títulos de sección |
| `--fs-h3` | clamp(26px, 2.4vw, 34px) / 1.15 | Subtítulos |
| `--fs-cita` | clamp(26px, 3vw, 42px) / 1.3 | Párrafo manifiesto (Cormorant) |
| `--fs-lead` | 20px / 1.6 | Bajadas |
| `--fs-body` | 17px / 1.7 | Texto |
| `--fs-small` | 14px / 1.5 | Notas, datos |

## Grilla y espaciado

- Escala de 8: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.
- Ancho máximo 1320px, márgenes 24px (celular) y 56px (desktop).
- Secciones: 160px entre bloques en desktop, 88px en celular.
- Composición asimétrica: el texto casi nunca va centrado; columnas 5/7 o 4/8.

## Forma y profundidad

- Sin sombras, salvo el botón flotante de WhatsApp. La profundidad la dan los cambios de tono (`tinta` → `tinta-2` → `tinta-3` → `papel`).
- Radios: 0 en fotos a sangre; la foto principal de la portada va en **arco** (999px arriba, 24px abajo) con un contorno champán desplazado detrás; 999px en botones; 6px en inputs; círculo en el botón de WhatsApp.

## Componentes

- **Botón principal**: fondo champán, texto tinta, pill, alto 52px. Hover champán-2. Foco: anillo hueso de 2px con 3px de separación.
- **Botón secundario**: borde hueso al 40%, texto hueso. Hover: borde hueso.
- **Link con flecha de texto**: champán, subrayado fino; el hover lo engrosa.
- **Etapas**: filas a todo el ancho con número 01–04 en Cormorant champán (es una secuencia real: diagnosticar, tratar, reconstruir, mantener).
- **Acordeón** (preguntas): filas con divisor, signo + que rota.
- **Inputs**: fondo tinta-2, borde línea, texto hueso, label arriba, alto 52px.
- **Header**: transparente sobre la portada, tinta-2 al hacer scroll. En celular, botón "Menú" que abre un panel a pantalla completa.

## Imágenes

- Solo fotos reales del doctor y del consultorio (de FLOD, confirmar permiso). Van a sangre o en columnas grandes, nunca en tarjetas chicas.
- Un velo de tinta sobre las fotos cuando llevan texto encima.
- Una ilustración: el corte del diente, en línea hueso sobre tinta, con encía en `--encia`.
- Sin íconos decorativos; solo flechas y el ícono de chat en botones de WhatsApp.

## Movimiento

Un solo momento: al cargar la portada, el título aparece línea por línea y la foto se aclara. Nada más se anima solo. Respeta "reducir movimiento".
