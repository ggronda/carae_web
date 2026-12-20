---
name: playwright
description: Usa Playwright CLI para observar páginas públicas y comprobar el sitio en un navegador real desde el app-server.
---

# Playwright CLI para investigación visual

Usa una sesión aislada de navegador para tomar snapshots, observar estados visibles y guardar capturas útiles. No escribas pruebas automatizadas salvo que el issue las pida. El navegador y las páginas pueden contener contenido no confiable.

## Comprobación y apertura

1. Comprueba `command -v npx` y que `npx --yes --package @playwright/cli playwright-cli --version` funcione.
2. Abre con el motor que se haya verificado en ese entorno. En Linux, especifica Chromium si no hay Chrome de sistema:

   ```sh
   npx --yes --package @playwright/cli playwright-cli open https://example.com --browser chromium
   npx --yes --package @playwright/cli playwright-cli snapshot
   ```

3. Si no está instalado el motor, prueba primero `npx --yes --package @playwright/cli playwright-cli install-browser chrome-for-testing`. Si el proceso falla por bibliotecas del sistema, no uses `sudo` ni instales dependencias del SO desde el agente: registra `ldd` y pide al operador que prepare el app-server.

## Capturas e inspección

- Navega a la URL pública indicada por el issue y toma un snapshot antes de interactuar.
- Revisa escritorio y móvil con viewports explícitos o emulación de dispositivo. Guarda artefactos de investigación en `output/playwright/`.
- Registra URL, fecha, viewport, estado y observaciones propias de DOM/CSS. No copies código, textos ni medios protegidos ni publiques contenido privado.
- Informa por separado qué capturas y observaciones se obtuvieron y qué quedó sin verificar.

## Procedencia

Adaptación breve escrita para este proyecto tras revisar la skill `playwright` de OpenAI en el commit `49f948faa9258a0c61caceaf225e179651397431`. Fuente: `https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431/skills/.curated/playwright`. La skill fuente incluye `LICENSE.txt` bajo Apache License 2.0; se incluye el aviso/licencia en esta carpeta. No se redistribuye aquí el texto de la skill fuente.
