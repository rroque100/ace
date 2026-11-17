# Changelog

Todos los cambios notables en este proyecto seran documentados en este archivo.

El formato esta basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/),
y este proyecto adhiere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [No publicado]

### Agregado
- Cursos: pestaña «Casuística» en cada clase del taller de certificación OECE, con 69 casos tipo examen (3 por clase) y resolución revelable.
- Cursos: cinco clases de refuerzo (XIX–XXIII) para los bloques que el examen más pregunta: plazos y buena pro, trámite de modificaciones, adelantos y penalidades, suspensión y reprogramación de obra, y contratos estandarizados internacionales.
- Simulador: práctica por tema del curso — cuatro colecciones («Actos preparatorios», «Fase de selección», «Ejecución contractual», «Obras») que filtran las 360 preguntas de los balotarios, y soporte del parámetro `?tema=` en los puntos de control del curso.
- Simulador: la URL `?seccion=banco` que circula entre alumnos ahora abre el banco revisado (antes se ignoraba).
- Documentación: análisis de coherencia simulador ↔ curso (741 preguntas contra 18 clases) con anexos por pregunta, en `docs/evaluaciones/2026-11-17-coherencia-simulador-curso.md`.

### Corregido
- Cursos: reglas vigentes del D.S. 001-2026-EF que el curso enseñaba incompletas o derogadas — segmentación de lo no programado (Art. 42.3 sustituido), excepciones de segmentación (42.5 y 295.1), indelegabilidad de la AGA y TCP para nulidad/cancelación (302), jurado en negociación y diálogo (60.4) y registro en Pladicop por evaluador (14.2.a, 59.5.c, 60.3).

## [0.1.0] - 2024-XX-XX

### Agregado
- Configuracion completa para deploy en Netlify
- `netlify.toml` con plugin de Next.js y configuracion de build
- GitHub Actions para CI (lint, typecheck, test, build)
- GitHub Actions para deploy automatico a Netlify
- Netlify Scheduled Functions para reemplazar Vercel Cron (drain de indexacion cada 5 min)
- Headers de seguridad (HSTS, X-Frame-Options, CSP, etc.)
- Archivo `.nvmrc` fijando Node.js 20 LTS
- Documentacion completa en `docs/DEPLOY-NETLIFY.md`

### Cambiado
- `next.config.ts`: agregado `output: "standalone"` para mejor performance en serverless
- `package.json`: agregado `engines.node: ">=20.0.0"` y `@netlify/plugin-nextjs` como devDependency
- `.gitignore`: agregado `.netlify/`, `.netlify-cache/`, artefactos de Playwright

### Eliminado
- `vercel.json` (migracion completa a Netlify)
- Configuracion de regiones Vercel-specific
- Cron jobs de Vercel (reemplazados por Netlify Scheduled Functions)

### Seguridad
- Headers de seguridad estrictos en `netlify/_headers`
- HSTS con `includeSubDomains; preload`
- `X-Frame-Options: DENY` para prevenir clickjacking
- `Permissions-Policy` desactiva camara, microfono y geolocalizacion

## [0.0.x] - Pre-Netlify

### Estado anterior
- Aplicacion ACE funcional con Next.js 15 + React 19
- Modulo de expedientes con IA (RAG + OCR + busqueda semantica)
- 19 modulos documentados en SDD
- 123 tests passing
- Anti-alucinacion de 3 capas
- Compliance integrado (Ley 32069, OECE)
- Deploy original en Vercel con cron jobs
