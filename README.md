# OJO DE DIOS – RISK AI

Aplicación web responsive para inspecciones preliminares de Seguridad e Higiene y Protección Civil. Permite capturar una fotografía desde el navegador o cargar una imagen, analizarla mediante visión artificial, mostrar hallazgos con probabilidad × severidad, sugerir controles y referencias normativas a verificar, e imprimir/guardar PDF o exportar la matriz a Excel/CSV.

## Requisitos
- Node.js 18 o superior.
- Una clave de API de OpenAI (se factura por separado de ChatGPT; no uses una clave en el navegador).

## Ejecutar localmente
1. `npm install`
2. Copia `.env.example` a `.env` y agrega tu clave como `OPENAI_API_KEY=...`.
3. `npm start`
4. Abre `http://localhost:3000`.

## Publicar en Railway
1. Sube el contenido de esta carpeta a la raíz del repositorio GitHub.
2. En Railway crea/abre un proyecto y despliega desde ese repositorio.
3. En Variables del servicio configura `OPENAI_API_KEY` y, opcionalmente, `OPENAI_MODEL=gpt-4.1-mini`.
4. En Networking genera un dominio público.
5. Verifica que `https://TU-DOMINIO/api/health` responda `{"ok":true,...}`.

El proyecto usa Railpack, `npm start`, y `/api/health` como healthcheck.

## Seguridad y límites
La clave API solo se usa en el servidor. No subas `.env` a GitHub. El análisis es orientativo, se limita a lo visible en la imagen y no certifica cumplimiento legal ni sustituye inspecciones, mediciones o validación por personal competente. Las referencias NOM/Protección Civil son sugerencias sujetas a verificación según el centro de trabajo.
