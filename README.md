# CENTRO IA

Prototipo conceptual y funcional para un Trabajo Fin de Máster: **CENTRO IA — Plataforma interna de gestión asistida para centros educativos**.

Representa una plataforma interna en la que el profesorado comunica necesidades o preocupaciones sin clasificarlas ni priorizarlas. Una capa de IA simulada ordena la información, detecta el tipo de necesidad, sugiere una urgencia directiva, vincula documentos del centro y prepara una lectura revisable para el equipo directivo.

## Cómo abrirlo

Abre `index.html` con doble clic en un navegador moderno. No necesita instalación, servidor local, framework ni compilación.

El fondo 3D usa Three.js desde CDN. Si no hay conexión o la librería no carga, la interfaz mantiene un fallback visual CSS.

## Partes simuladas

- Datos de incidencias, documentos, agentes y métricas.
- Clasificación asistida por IA.
- Urgencia directiva sugerida por el análisis asistido.
- Relación con documentos institucionales.
- Generación de borradores.
- Estados del panel directivo.
- Registro de nuevas entradas desde el formulario.
- Panel de criterios usados por el análisis asistido para estimar la urgencia directiva.
- Resumen operativo para dirección con indicadores ficticios del prototipo.
- Historial de revisión humana y trazabilidad de actuaciones.
- Centro de control responsable sobre límites, riesgos y automatización.

Todo funciona en memoria dentro del navegador. Al recargar la página, los datos vuelven al estado inicial.

La decisión final siempre corresponde a las personas responsables del centro. El prototipo no automatiza actuaciones, comunicaciones ni validaciones.

## Límites del prototipo

- No toma decisiones automáticas.
- No evalúa alumnado ni profesorado.
- No sanciona, diagnostica ni sustituye al equipo directivo.
- No envía comunicaciones automáticamente.
- No guarda datos reales.
- No incluye autenticación, permisos, auditoría ni base de datos.
- No conecta con modelos reales de IA.

El prototipo utiliza datos ficticios y no debe emplearse con datos reales de alumnado, familias, profesorado o personal del centro. Evita nombres reales, diagnósticos o cualquier información personal sensible.

## Evolución a una versión real

Una versión de producción podría incorporar:

- Backend con API segura para registrar incidencias y tareas.
- Base de datos con trazabilidad, histórico de cambios y auditoría.
- Autenticación por rol para profesorado, equipo directivo, orientación, secretaría y coordinación TIC.
- Gestión de permisos y registros de acceso.
- Integración con documentos oficiales del centro mediante un repositorio autorizado.
- IA conectada a servicios validados, con filtros de datos sensibles y revisión humana obligatoria.
- Paneles de seguimiento, notificaciones internas y exportación de actas o comunicaciones.
- Políticas de protección de datos, consentimiento, retención, borrado y cumplimiento normativo.
