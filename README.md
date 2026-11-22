# Ojo de Dios – Risk AI

Aplicación web responsive para análisis preliminar de riesgos en Seguridad e Higiene. Incluye captura/subida de fotografía, análisis mediante API de OpenAI, hallazgos, matriz probabilidad × severidad, recomendaciones, referencias normativas sugeridas, impresión a PDF y exportación CSV.

## Publicación en Railway
1. Sube esta carpeta a un repositorio GitHub o usa el método de despliegue desde código que admita tu cuenta.
2. Crea un servicio desde el repositorio en Railway.
3. En Variables agrega `OPENAI_API_KEY` con tu clave de API de OpenAI. Opcional: `OPENAI_MODEL=gpt-4.1-mini`.
4. Genera un dominio público en Railway.

No coloques la clave API en el navegador ni la compartas por chat. El uso de la API de OpenAI puede generar cargos separados de la suscripción ChatGPT.

## Ejecución local
`npm install` y después `npm start`; abre `http://localhost:3000`.

## Límites
El análisis es orientativo, no certifica cumplimiento legal y no sustituye inspección presencial ni evaluación por personal competente. Las NOM y demás referencias deben validarse según el centro de trabajo y normativa vigente.
