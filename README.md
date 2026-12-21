# Oficina ApliArte — Repositorio Soberano

Repositorio independiente y soberano de la **Oficina ApliArte**, desacoplada de `erbolamm-trabajo` conforme a los principios de arquitectura modular del ecosistema (ADR-0014 y ADR-0013).

[![Web en Vivo](https://img.shields.io/badge/🌐_Web_en_Vivo-erbolamm.github.io-0284c7.svg)](https://erbolamm.github.io/oficina-apliarte/)
[![Dictado ApliArte](https://img.shields.io/badge/🎙️_Dictado_ApliArte-erbolamm.github.io-005fa9.svg)](https://erbolamm.github.io/dictado-apliarte/)
[![ia.apliarte.com](https://img.shields.io/badge/🎓_ia.apliarte.com-Cursos_&_Noticias_Gratis-emerald.svg)](https://ia.apliarte.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![GitHub Stars](https://img.shields.io/github/stars/erbolamm/oficina-apliarte?style=social)](https://github.com/erbolamm/oficina-apliarte)

---

## 🌐 Enlaces Oficiales del Ecosistema

- 🚀 **Web en Vivo (Oficina ApliArte)**: [https://erbolamm.github.io/oficina-apliarte/](https://erbolamm.github.io/oficina-apliarte/)
- 🎙️ **Dictado ApliArte (Whisper 100 % Local)**: [https://erbolamm.github.io/dictado-apliarte/](https://erbolamm.github.io/dictado-apliarte/)
- 🤖 **Fábrica de Agentes & Prompts ApliArte**: [https://erbolamm.github.io/FabricaDeAgentesApliarte/](https://erbolamm.github.io/FabricaDeAgentesApliarte/)
- 🎓 **Noticias & Formación en IA Gratuita**: [https://ia.apliarte.com](https://ia.apliarte.com)
- 🌌 **Portal Central ApliArte**: [https://apliarte.com](https://apliarte.com)
- 🐙 **Repositorio GitHub**: [https://github.com/erbolamm/oficina-apliarte](https://github.com/erbolamm/oficina-apliarte)

---

## 🌐 Puerta de Entrada Viva (Escaparate Público Estático)

Acceso directo y abierto para cualquier visitante en [https://oficina.apliarte.com/](https://oficina.apliarte.com/) y en GitHub Pages, sin bloqueo de inicio de sesión ni servidor local activo:

- **Portada Oficial (Dominio Raíz)**: [https://oficina.apliarte.com/](https://oficina.apliarte.com/)
- **Espejo en GitHub Pages**: [https://erbolamm.github.io/oficina-apliarte/](https://erbolamm.github.io/oficina-apliarte/)
- **Módulos Verticales Desacoplados**: [https://oficina.apliarte.com/vistas/verticales.html](https://oficina.apliarte.com/vistas/verticales.html)
- **Escaparate de Aplicaciones**: [https://oficina.apliarte.com/vistas/aplicaciones.html](https://oficina.apliarte.com/vistas/aplicaciones.html)
- **Catálogo de Paquetes Flutter**: [https://oficina.apliarte.com/vistas/paquetes.html](https://oficina.apliarte.com/vistas/paquetes.html)
- **Tablero Comunitario de Propuestas**: [https://oficina.apliarte.com/vistas/propuestas.html](https://oficina.apliarte.com/vistas/propuestas.html)
- **Banco de Habilidades**: [https://oficina.apliarte.com/vistas/skills.html](https://oficina.apliarte.com/vistas/skills.html)
- **Descargas (5 Ediciones Libres MIT)**: [https://oficina.apliarte.com/vistas/construccion.html?slug=descargas](https://oficina.apliarte.com/vistas/construccion.html?slug=descargas)
- **Próximos Módulos**: [https://oficina.apliarte.com/vistas/construccion.html?slug=proximamente](https://oficina.apliarte.com/vistas/construccion.html?slug=proximamente)

### Ediciones Libres Publicadas (Licencia MIT — Software Libre y Código Abierto)

- **Motor ApliArte**: [https://erbolamm.github.io/motor-apliarte/](https://erbolamm.github.io/motor-apliarte/) ([erbolamm/motor-apliarte](https://github.com/erbolamm/motor-apliarte))
- **Tareas ApliArte**: [https://erbolamm.github.io/tareas-apliarte/](https://erbolamm.github.io/tareas-apliarte/) ([erbolamm/tareas-apliarte](https://github.com/erbolamm/tareas-apliarte))
- **Asistente ApliArte (+ Supervisor Global opcional)**: [https://erbolamm.github.io/asistente-apliarte-libre/](https://erbolamm.github.io/asistente-apliarte-libre/) ([erbolamm/asistente-apliarte-libre](https://github.com/erbolamm/asistente-apliarte-libre))
- **Orquestador ApliArte (+ Supervisor de Repositorio opcional)**: [https://erbolamm.github.io/orquestador-apliarte-libre/](https://erbolamm.github.io/orquestador-apliarte-libre/) ([erbolamm/orquestador-apliarte-libre](https://github.com/erbolamm/orquestador-apliarte-libre))
- **Dictado ApliArte**: [https://erbolamm.github.io/dictado-apliarte/](https://erbolamm.github.io/dictado-apliarte/) ([erbolamm/dictado-apliarte](https://github.com/erbolamm/dictado-apliarte))

---

## 🎯 Misión y Arquitectura

1. **Capa Visual Modular Desacoplada**: `oficina-apliarte` es estrictamente la interfaz visual desacoplada desde la que cualquier usuario o cliente descarga y activa en local únicamente los módulos necesarios sobre `motor-apliarte`. Se basa en un modelo abierto de libre descarga para uso en local por cuenta propia, con opción de acompañamiento profesional e instalación llave en mano mediante presupuesto a medida y sin compromiso (sin tarifas fijas).
2. **Habilidades Troncales Únicas en el Motor**: `motor-apliarte` es la fuente única de toda habilidad compartida. Queda prohibido duplicar habilidades en satélites o verticales; cada módulo comercial reutiliza las capacidades existentes del motor.
3. **Libertad de Terminal**: Todo módulo y contrato opera de forma agnóstica con cualquier terminal cliente elegida por el usuario (incluidos planes gratuitos de Antigravity, Codex o Grok, modelos locales o suscripciones como Claude Pro), funcionando con opciones accesibles sin forzar dependencias exclusivas.
4. **Modo Exclusivo de Solo Lectura Inicial**: Durante la fase de construcción, el servidor opera en modo de solo lectura para consulta y descarga de datos (habilidades, metadatos, catálogo), garantizando cero escrituras imprevistas o mutaciones no verificadas.
5. **Dominio Público Estático Abierto**: El dominio oficial `https://oficina.apliarte.com/` opera como escaparate público estático de solo lectura abierto para cualquier visitante, sin bloqueo de inicio de sesión ni llamadas a puertos locales.

---

## 📦 Estructura del Proyecto

```text
oficina-apliarte/
├── .github/               # Plantillas oficiales de incidencias para tareas y propuestas
├── datos/                 # Catálogos declarativos estructurados (verticales, aplicaciones, paquetes, tareas, propuestas, pestañas)
├── habilidades/           # Catálogo de habilidades soberanas servidas a los clientes
├── servidor/              # Servidor HTTP modular ligero en Python con soporte local y pruebas
├── tests/                 # Suite de pruebas unitarias automatizadas (48 pruebas superadas)
├── vistas/                # Vistas web responsivas y módulos estáticos del escaparate
├── index.html             # Portada principal y cliente universal tri-modo
├── README.md              # Documentación y puerta de entrada viva
└── AGENTS.md              # Protocolo canónico del orquestador local
```

---

## 🚀 Hoja de Ruta de Desarrollo

- [x] **Fase 0**: Inicialización del repositorio soberano, desacoplamiento, pruebas unitarias y blindaje ADR-0013.
- [x] **Fase 1**: Escaparate público con catálogos declarativos en JSON (`datos/aplicaciones.json`, `datos/paquetes.json`), vistas web dedicadas y navegación relativa de seis pestañas sin sondeo a red local.
- [x] **Fase 2**: Oficina Comunitaria con modelo unificado de siete campos (`datos/tareas.json`, `datos/propuestas.json`), vistas con formulario integrado y tope de 800 caracteres con contador en vivo, bifurcación limpia (puerto 8795 local vs visitante público con guardado en navegador y redirección a GitHub Issues), plantillas en `.github/ISSUE_TEMPLATE/` y 40 pruebas unitarias superadas.
- [ ] **Fase 3**: Migración progresiva de las siguientes herramientas del ecosistema a modo conectado y escaparate interactivo.
- [x] **Fase 4**: Despliegue público estático en dominio raíz `oficina.apliarte.com` abierto a visitantes, sin bloqueo de inicio de sesión ni sondeo a puertos locales.

---

## 🤝 Agradecimientos y Proyectos Abiertos

Oficina ApliArte y el ecosistema modular se construyen sobre los hombros de grandes proyectos libres, abiertos y comunitarios. Nuestro sincero reconocimiento y gratitud a:

- **Flutter y Dart**: Por proporcionar una base sólida, multiplataforma y tipada para interfaces y lógica de negocio.
- **Python**: Por su ecosistema versátil y determinista en servidores locales y herramientas de automatización.
- **Git**: Por la soberanía en el control de versiones y la trazabilidad quirúrgica.
- **Herdr**: Por el protocolo ligero y desacoplado de comunicación entre procesos y agentes.
- **Engram**: Por la persistencia estructurada y recuperación eficiente de memoria y contexto de trabajo.
- **Tailscale**: Por hacer posible redes malladas privadas y seguras con configuración mínima.
- **Docker**: Por el empaquetado reproducible y la contención de servicios.
- **n8n**: Por la orquestación visual y automatización de flujos de trabajo e integraciones.
- **Ollama y llama.cpp**: Por democratizar la inferencia de modelos de lenguaje en hardware local y de consumo.
- **mlx-whisper, Kokoro y Piper**: Por las capacidades punteras y eficientes de transcripción y síntesis de voz en local.
- **OpenCode y Pi**: Por los entornos ágiles y accesibles de ejecución en terminal.
- **HyperFrames**: Por la generación y renderizado programático declarativo de vídeo.
- **rea-agents**: Por la ingeniería inversa y el análisis riguroso de artefactos y binarios.

---

## 🤝 Cómo Contribuir y Compartir

1. **Deja una estrella (Star)** en el repositorio si el proyecto te resulta útil o inspirador.
2. **Comparte** el escaparate en vivo ([https://erbolamm.github.io/oficina-apliarte/](https://erbolamm.github.io/oficina-apliarte/)) con tu comunidad o equipo.
3. **Haz un Fork** del repositorio para adaptar los módulos visuales a tu propio flujo local.
4. **Abre un Issue o Pull Request** con mejoras, correcciones o nuevas propuestas en [GitHub Issues](https://github.com/erbolamm/oficina-apliarte/issues).

---

## 👤 Autor

**F. Javier Mateo Márquez**
- 🐙 GitHub: [@erbolamm](https://github.com/erbolamm)
- 🐦 X / Twitter: [@erbolamm](https://x.com/erbolamm)
- 🌐 Web: [apliarte.com](https://apliarte.com) · [ia.apliarte.com](https://ia.apliarte.com)
- 🟣 Twitch (En Vivo): [@apliarte](https://www.twitch.tv/apliarte) *(Directos de programación e IA)*
- 🟢 Kick: [@apliarte](https://kick.com/apliarte)
- ▶️ YouTube: [@erbolammapliarte](https://www.youtube.com/@erbolammapliarte)
- ✉️ Contacto / Sugerencias: `erbolamm@gmail.com`

---

## ☕ Formas de Apoyo y Mecenazgo

El proyecto es libre y abierto. Si quieres apoyar el mantenimiento de la infraestructura, las herramientas locales y la formación abierta:

- ☕ **Ko-fi (Café o Donación rápida)**: [ko-fi.com/C0C11TWR1K](https://ko-fi.com/C0C11TWR1K)
- 💳 **PayPal**: [paypal.me/erbolamm](https://paypal.me/erbolamm)
- 🐙 **GitHub Sponsors**: [github.com/sponsors/erbolamm](https://github.com/sponsors/erbolamm)
- 🟣 **Twitch Tips**: [streamelements.com/apliarte/tip](https://streamelements.com/apliarte/tip)

---

<details>
<summary>🌐 <strong>Multilingual Note / Nota Multilingüe / Note Multilingue</strong></summary>

### English
This repository is the sovereign modular web interface and public showcase of **Oficina ApliArte**, decoupled from the core engine under open-source principles. Live showcase at https://erbolamm.github.io/oficina-apliarte/

### Español
Este repositorio es la interfaz web modular soberana y escaparate público de **Oficina ApliArte**, desacoplada del motor central bajo principios de código abierto. Escaparate en vivo en https://erbolamm.github.io/oficina-apliarte/

### Français
Ce dépôt est l'interface web modulaire souveraine et la vitrine publique d'**Oficina ApliArte**, découplée du moteur central selon des principes open-source. Vitrine en direct sur https://erbolamm.github.io/oficina-apliarte/

### Deutsch
Dieses Repository ist die souveräne modulare Weboberfläche und das öffentliche Schaufenster von **Oficina ApliArte**, entkoppelt von der Kern-Engine nach Open-Source-Prinzipien. Live-Schaufenster unter https://erbolamm.github.io/oficina-apliarte/

</details>

---

## 📄 Licencia

Este proyecto está bajo la Licencia [MIT](LICENSE) © 2026 F. Javier Mateo Márquez (ApliArte).

