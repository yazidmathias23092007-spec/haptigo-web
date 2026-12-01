# HaptiGo — Navegación Háptica Microespacial (Web V2)

Proyecto académico desarrollado para el curso **1ASI0784 - HCI for UX Design** (NRC 15398, ciclo 2026-20) de la **Universidad Peruana de Ciencias Aplicadas (UPC)**.

## Enlaces del Proyecto y Contacto
- **Repositorio GitHub:** https://github.com/yazidmathias23092007-spec/haptigo-web
- **Demo Web Desplegada (GitHub Pages):** https://yazidmathias23092007-spec.github.io/haptigo-web/
- **Diseño Figma – Aplicación Móvil:** https://www.figma.com/design/1wfaWUTEZuxJ8Ag9qKA15E/HaptiGo-%E2%80%94-Prototipo-Aplicaci%C3%B3n-M%C3%B3vil
- **Diseño Figma – Web Responsive:** https://www.figma.com/design/Y9TpHj7chlanDMYZFUJVIO/HaptiGo-%E2%80%94-Dise%C3%B1o-Web-Responsive
- **Teléfono / WhatsApp de soporte:** `970366474`
- **Correo de soporte:** `1924yazidmathias23092007@gmail.com`

## Descripción de la Solución
**HaptiGo** es un sistema complementario de asistencia para la navegación microespacial de personas con ceguera total o baja visión severa. Mediante un dispositivo portátil (*Haptic One*) equipado con sensor de proximidad frontal (`< 2,0 m`, cono de `35°`) y audio opcional por conducción ósea, comunica obstáculos elevados (a la altura del torso o la cabeza) a través de tres patrones vibrotáctiles progresivos sin sustituir el bastón blanco ni bloquear la percepción auditiva del entorno.

## Estructura del Repositorio
- `index.html`: Interfaz interactiva organizada en 7 vistas navegables (`Inicio`, `Funcionamiento`, `Simulador`, `Demostración`, `Ficha técnica`, `Recursos`, `Contacto`) con soporte semántico ARIA y cumplimiento WCAG 2.2 AA/AAA.
- `styles.css`: Sistema visual con los tokens exactos del prototipo Figma Web V2 (`--color-dark` `#05070B`, `--color-primary` `#0B7A68`, `--color-brand` `#0E9C86`, `--color-danger` `#D93025`, `--color-bg` `#F2F2F7`, `--color-ink` `#1C1C1E`) y diseño responsivo (*breakpoint 920px*, Desktop 1440px y Mobile 390px).
- `script.js`: Navegación entre vistas, simulador interactivo de proximidad (`0,2 m` a `2,5 m`), calibración por zona (`Probar`), simulación de batería baja (`< 15 %`), botón de seguridad con pulsación sostenida (`1,5 s`), storyboard accesible de 5 escenas, acordeón FAQ y validación accesible de formulario.
- `manual-haptigo.txt`: Manual de inducción y uso seguro descargable en formato accesible.

## Integrantes del Equipo
- Arenas Cardenas, Lionel Aldo (`U20251G442`)
- Enriquez Yampul, Caleb Natanael (`U20251G448`)
- Espinoza Espinoza, Yazid Mathias (`U202517749`)
- Mogollon Salcedo, Luis Enrrique (`U20251F680`)
- Poma Rojas, Arnny (`U20251G342`)
- Salvador Pomasoncco, Kevin Leonardo (`U20251F988`)
