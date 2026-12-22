# Plantilla de informe de auditoría de seguridad

> Copia esta plantilla para cada revisión. Un informe sin evidencia (`ruta:línea`, petición
> reproducible o salida de herramienta) es una opinión, no una auditoría.

## 1. Encabezado

| Campo | Valor |
| --- | --- |
| Sistema auditado | nombre y versión / commit |
| Tipo de revisión | caja blanca estática · dinámica · mixta |
| Fecha de inicio y cierre | AAAA-MM-DD |
| Autor | nombre |
| Versión del informe | 1.0 |
| Estado | borrador · final |

## 2. Resumen ejecutivo

Dos o tres párrafos: qué se revisó, qué se encontró y si el sistema es apto para el uso
previsto. Sin jerga. Incluir la tabla de conteo por severidad:

| Severidad | Total | Corregidos | Abiertos | Aceptados |
| --- | ---: | ---: | ---: | ---: |
| Crítica | 0 | 0 | 0 | 0 |
| Alta | 0 | 0 | 0 | 0 |
| Media | 0 | 0 | 0 | 0 |
| Baja | 0 | 0 | 0 | 0 |
| Informativa | 0 | 0 | 0 | 0 |

Criterio de severidad (dónde cae cada caso):

- **Crítica**: toma de control remoto sin credenciales o fuga masiva de datos.
- **Alta**: escalada de privilegios, acceso entre inquilinos (tenant) o a datos ajenos.
- **Media**: modificación de datos de otro usuario, denegación de servicio, defensa
  importante ausente.
- **Baja**: fuga de información menor, mala práctica con impacto limitado.
- **Informativa**: higiene o defensa en profundidad.

## 3. Alcance

- Activos y componentes incluidos (uris, roles, datos).
- Fuera de alcance (explícito).
- Credenciales y entorno usados (nunca valores reales de secretos).
- Límites: lo que no se verificó (configuración de despliegue, valores de entorno, base real).

## 4. Metodología

- Categorías revisadas: OWASP Top 10 2021 y WSTG v4.2.
- Técnica: lectura de código y configuración, pruebas con el arnés del proyecto (unitarias y
  de integración), comprobaciones manuales.
- Herramientas (`npm audit`, `pnpm audit`, linters) y fecha de ejecución.

## 5. Hallazgos

Un bloque por hallazgo, ordenado por severidad. El identificador no se reutiliza nunca.

### <ID> — <título> · Severidad: <nivel> · <Abierto|Corregido|Aceptado>

| Campo | Valor |
| --- | --- |
| Categoría | OWASP 2021 · WSTG (si aplica) |
| Ubicación | `ruta:línea` |
| Estado | abierto / corregido en `<commit>` / aceptado con justificación |

- **Descripción y causa raíz**: qué hace el código y por qué permite el abuso.
- **Escenario de explotación**: prerrequisitos, pasos mínimos y resultado para el atacante.
- **Impacto**: qué activo se ve afectado y cuánto.
- **Remediación recomendada**: cambio concreto y, si existe, la prueba que lo fija.
- **Evidencia de cierre** (si corregido): prueba roja antes, verde después; ruta de la prueba.

## 6. Controles verificados

Lista corta de los controles que sí están presentes y bien resueltos, cada uno con `ruta:línea`.
Sirve para que el informe no parezca un listado de quejas y para no volver a revisar lo mismo.

## 7. No verificado

Lo que el método no puede afirmar: configuración del despliegue, valores secretos, cabeceras
HTTP reales, límites efectivos del proxy, etc.

## 8. Recomendaciones priorizadas

Las tres acciones siguientes por relación impacto/esfuerzo. Una línea cada una.

## 9. Anexo: historia del informe

| Fecha | Cambio | Autor |
| --- | --- | --- |
| AAAA-MM-DD | versión inicial | — |
