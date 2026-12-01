# HaptiGo — Navegación Háptica Microespacial

Proyecto académico desarrollado para el curso **1ASI0784 - HCI for UX Design** (Sección 15398, Ciclo 2026-2) de la **Universidad Peruana de Ciencias Aplicadas (UPC)**.

## Enlaces del Proyecto

- **Repositorio GitHub:** https://github.com/yazidmathias23092007-spec/haptigo-web
- **Demo Web Desplegada (GitHub Pages):** https://yazidmathias23092007-spec.github.io/haptigo-web/
- **Prototipo UI/UX en Figma (Aplicación Móvil):** [Ver prototipo móvil en Figma](https://www.figma.com/design/1wfaWUTEZuxJ8Ag9qKA15E/HaptiGo-Prototipo-Aplicacion-Movil)
- **Diseño UI/UX en Figma (Web Responsive):** [Ver diseño web en Figma](https://www.figma.com/design/Y9TpHj7chlanDMYZFUJVIO/HaptiGo-Diseno-Web-Responsive)

## Descripción de la Solución

**HaptiGo** es un sistema conceptual complementario de asistencia para la navegación microespacial de personas con ceguera total o baja visión severa. Mediante un dispositivo portátil (*Haptic One*) equipado con sensor de proximidad frontal (`< 2 m`, cono de `35°`) y audio opcional por conducción ósea, comunica obstáculos elevados (a la altura del torso o la cabeza) a través de tres patrones vibrotáctiles progresivos sin sustituir el bastón blanco ni bloquear la percepción auditiva del entorno. *(Prototipo académico; el hardware físico no ha sido fabricado ni validado experimentalmente).*

## Estructura del Repositorio

- `index.html`: Interfaz interactiva organizada en 7 vistas independientes (`Inicio`, `Funcionamiento`, `Simulador`, `Demostración`, `Ficha técnica`, `Recursos` y `Contacto`) con estructura semántica HTML5, soporte ARIA, tabla técnica accesible y criterios de accesibilidad basados en WCAG 2.2 AA/AAA.
- `styles.css`: Sistema visual alineado a la guía de estilos (*Dark 900* `#05070B`, *Primary 700* `#0B7A68`, *Brand 500* `#0E9C86`, *Danger 700* `#D93025`, *Background* `#F2F2F7`, *Ink* `#1C1C1E`), con áreas táctiles mínimas de `48 × 48 px`, anillo de foco visible de `3 px` y diseño responsivo con punto de corte en `920 px` (`320 px` a `1440 px`).
- `script.js`: Navegación entre vistas con sincronización de ruta (`hash`), menú móvil con trampa de foco y cierre por tecla `Escape`, simulador interactivo de proximidad (`0,2 m` a `2,5 m`) con botones rápidos, calibración por zona (`Probar`), alerta de batería baja (`< 15 %`), tono opcional por conducción ósea, botón de seguridad con pulsación sostenida (`1,5 s`) y guardado en `localStorage`, prueba aleatoria para especialistas O&M, storyboard accesible de 5 escenas, acordeón FAQ y validación local de formulario.
- `manual-haptigo.txt`: Manual de inducción y uso seguro descargable en formato de texto plano accesible con patrones hápticos, advertencias de seguridad (HU-040) y canales de contacto directo.

## Canales de Contacto y Soporte

- **Teléfono / WhatsApp accesible:** `970366474`
- **Correo electrónico:** `1924yazidmathias23092007@gmail.com`

## Integrantes del Equipo

- Arenas Cardenas, Lionel Aldo (`U20251G442`)
- Enriquez Yampul, Caleb Natanael (`U20251G448`)
- Espinoza Espinoza, Yazid Mathias (`U202517749`)
- Mogollon Salcedo, Luis Enrrique (`U20251F680`)
- Poma Rojas, Arnny (`U20251G342`)
- Salvador Pomasoncco, Kevin Leonardo (`U20251F988`)
