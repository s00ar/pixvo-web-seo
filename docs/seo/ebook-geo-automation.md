# Pixvo — AI-Ready Web 2027: entrega automática

## Estado
La landing /recursos/guia-geo-2027 está preparada para WhatsApp y para un endpoint de captación opcional. La conexión de Klaviyo con ChatGPT está confirmada, pero no se ha podido administrar la cuenta mediante acciones del conector. No activar planes pagos ni publicar hasta comprobar el flujo.

## Configuración
1. Confirmar plan gratuito y límites reales en la cuenta.
2. Autenticar el dominio remitente de Pixvo con los registros DNS proporcionados por el proveedor.
3. Alojar el PDF aprobado en una URL HTTPS estable y comprobar su descarga.
4. Crear el formulario/lista o evento de solicitud de guía. Separar el consentimiento de marketing opcional de la solicitud del PDF. Usar un formulario embebido oficial si permite este flujo o un endpoint seguro de servidor con credenciales privadas; nunca exponer una API key privada al navegador. Si la plataforma exige un plan pago para la entrega solicitada sin consentimiento comercial, no contratarlo: revisar una alternativa gratuita.
5. Configurar la entrega solicitada y la secuencia comercial únicamente para los contactos con consentimiento verificable.
6. Probar recepción, duplicados, bajas, errores, UTMs y ausencia de datos personales en analítica. Verificar npm run build y npm run check antes de fusionar.

## Mensaje de entrega
Asunto: Tu guía AI-Ready Web 2027 de Pixvo

Hola,

Gracias por solicitar nuestra guía. En ella encontrarás 55 técnicas de SEO, GEO y AEO, ejemplos de implementación y un modelo de auditoría para detectar las oportunidades de mejora de tu web.

Descarga tu ejemplar: [URL HTTPS definitiva del PDF]

Te recomendamos comenzar por el diagnóstico técnico y priorizar las mejoras según impacto y esfuerzo.

Equipo Pixvo
https://pixvo.tech

## Seguimiento (solo con consentimiento comercial)
- Día 3: ¿Pueden las IA encontrar tu web? Explicar cómo revisar rastreo y HTML.
- Día 7: Qué hace que un contenido sea útil como fuente. Explicar evidencia, claridad y originalidad.
- Día 12: Diagnóstico GEO: invitar a consultar con Pixvo, sin prometer resultados.

Mantener límites gratuitos, permitir bajas y revisar la política de privacidad antes del lanzamiento.
