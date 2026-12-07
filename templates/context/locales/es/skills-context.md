# Contexto del proyecto: {{PROJECT_NAME}}

> Plantilla inicial incluida en AI Drivers. Reemplaza los placeholders con hechos verificados en el repositorio. No trates este documento como una Constitución ni inventes herramientas, comandos, patrones o integraciones.

## Identidad del proyecto

Describe el propósito, usuarios, alcance actual y límites del producto usando el README, las especificaciones y la evidencia del repositorio.

- Propósito: <Propósito verificado>
- Usuarios: <Usuarios o actores conocidos>
- Alcance actual: <Capacidades soportadas>
- Fuera de alcance: <Exclusiones conocidas>

## Stack y runtime

Lista lenguajes, versiones, frameworks, gestores de paquetes, bases de datos y servicios auxiliares realmente presentes.

- Lenguaje y versión: <Lenguaje y versión>
- Runtime y versión: <Runtime y versión>
- Frameworks: <Frameworks o N/A>
- Gestor de paquetes: <Gestor>
- Base de datos y versión: <Base de datos o N/A>
- Servicios auxiliares: <Servicios verificados o N/A>

## Dependencias y configuración

Registra dependencias, archivos de configuración, variables de entorno y servicios locales importantes. Nunca incluyas secretos ni sus valores.

- Manifiestos de dependencias: <Rutas>
- Archivos de configuración: <Rutas>
- Variables de entorno requeridas: <Solo nombres>
- Configuración local: <Instrucciones verificadas o N/A>
- Preguntas abiertas: <Datos de configuración faltantes>

## Comandos

Lista únicamente comandos definidos por manifiestos, scripts, Makefiles, CI o documentación del proyecto.

- Instalación: `<comando>`
- Desarrollo: `<comando>`
- Tests: `<comando>`
- Tests de integración o end-to-end: `<comando o N/A>`
- Typecheck o análisis estático: `<comando o N/A>`
- Linter: `<comando o N/A>`
- Formatter: `<comando o N/A>`
- Build: `<comando>`
- Migraciones o seeds: `<comando o N/A>`
- Workers o procesos auxiliares: `<comando o N/A>`

## Estructura del repositorio

Describe directorios de código, tests, documentación, configuración, migraciones y despliegue, junto con sus responsabilidades verificadas.

- Código fuente: `<Ruta y responsabilidad>`
- Tests: `<Ruta y tipos>`
- Documentación: `<Ruta>`
- Configuración: `<Ruta>`
- Base de datos o migraciones: `<Ruta o N/A>`
- Otros directorios relevantes: `<Ruta y responsabilidad>`

## Arquitectura y límites

Describe patrones arquitectónicos solo cuando el repositorio los documente o demuestre. Indica dirección de dependencias, propiedad y dependencias prohibidas. Si no está claro, deja una pregunta abierta.

- Estilo arquitectónico: `<Estilo verificado o no claro>`
- Límite de dominio o negocio: `<Responsabilidad>`
- Límite de aplicación: `<Responsabilidad o N/A>`
- Límite de infraestructura: `<Responsabilidad o N/A>`
- Límite de interfaz: `<Responsabilidad>`
- Reglas de dependencias: `<Reglas verificadas>`

## Dominio y módulos de negocio

Lista módulos, entidades, casos de uso, agregados, flujos y reglas de negocio verificados. No crees conceptos de dominio solo a partir de nombres de directorios.

- Módulo: `<Nombre y responsabilidad>`
- Módulo: `<Nombre y responsabilidad>`
- Regla crítica: `<Regla verificada>`
- Preguntas abiertas: `<Decisiones de dominio pendientes>`

## Entradas HTTP y APIs

Documenta rutas, endpoints, controladores, routers, handlers, autenticación, autorización, validación y contratos cuando existan.

- Entrada: `<Método, ruta y handler>`
- Autenticación: `<Mecanismo verificado o N/A>`
- Autorización: `<Mecanismo verificado o N/A>`
- Validación y serialización: `<Comportamiento verificado>`
- Límites de controladores o handlers: `<Reglas respaldadas por evidencia>`

## Base de datos y migraciones

Documenta motor, ORM o cliente, modelos, comandos de migración, seeds, transacciones, constraints e índices únicamente cuando estén verificados.

- Base de datos: `<Motor y versión>`
- ORM o cliente: `<Nombre o N/A>`
- Modelos o esquema: `<Ruta>`
- Migraciones: `<Ruta>`
- Comando de migración: `<Comando existente o N/A>`
- Seeds o fixtures: `<Ruta y comando o N/A>`
- Reglas de integridad: `<Reglas verificadas o preguntas abiertas>`

## APIs externas e integraciones

Lista APIs externas, SDKs, adaptadores, webhooks, autenticación, timeouts, reintentos y reglas de datos existentes.

- Integración: `<Sistema y responsabilidad>`
- Cliente o adaptador: `<Ruta o paquete>`
- Autenticación: `<Mecanismo verificado o N/A>`
- Reintentos y timeout: `<Comportamiento verificado o N/A>`
- Webhooks o callbacks: `<Rutas y handlers o N/A>`
- Límites de datos sensibles: `<Límites verificados>`

## Eventos, jobs y trabajo asíncrono

Documenta eventos, colas, workers, jobs, listeners, consumers, reintentos, idempotencia y fallos únicamente cuando existan.

- Mecanismo de eventos: `<Nombre o N/A>`
- Job o worker: `<Nombre y responsabilidad>`
- Reintentos y timeout: `<Reglas verificadas o N/A>`
- Idempotencia: `<Reglas verificadas o N/A>`
- Trabajo fallido: `<Mecanismo verificado o N/A>`

## Estrategia de testing

Describe ubicaciones, tipos de tests, fixtures, factories, mocks, cobertura y comportamientos críticos que deben probarse.

- Tests unitarios: `<Ruta y comando>`
- Tests de integración: `<Ruta y comando o N/A>`
- Tests end-to-end: `<Ruta y comando o N/A>`
- Fixtures o factories: `<Ruta o N/A>`
- Cobertura crítica requerida: `<Requisito verificado o pregunta abierta>`

## Calidad de código y revisión

Lista formatters, linters, typecheckers, análisis estático, cobertura, controles de CI y reglas de revisión configurados. No agregues controles inexistentes.

- Formatter: `<Herramienta y comando o N/A>`
- Linter: `<Herramienta y comando o N/A>`
- Typechecker: `<Herramienta y comando o N/A>`
- Análisis estático: `<Herramienta y comando o N/A>`
- Controles CI: `<Workflow o comandos>`
- Reglas de revisión y ramas: `<Reglas verificadas o preguntas abiertas>`

## Seguridad y límites operativos

Documenta autenticación, autorización, privacidad, secretos, aislamiento, logs, observabilidad, despliegue y límites operativos respaldados por evidencia.

- Autenticación: `<Mecanismo verificado o N/A>`
- Autorización: `<Mecanismo verificado o N/A>`
- Secretos: `<Reglas de almacenamiento y manejo>`
- Datos sensibles: `<Reglas verificadas>`
- Logs y observabilidad: `<Herramientas y reglas o N/A>`
- Límites operativos: `<Límites verificados o preguntas abiertas>`

## Convenciones y patrones verificados

Registra nombres, organización, errores, respuestas, documentación y patrones arquitectónicos solo cuando el proyecto los demuestre. No etiquetes el proyecto con un patrón solo porque sea útil.

- Nombres: `<Convención verificada>`
- Organización: `<Convención verificada>`
- Errores: `<Convención verificada>`
- Documentación: `<Convención verificada>`
- Patrones: `<Patrón y evidencia o N/A>`

## Límites conocidos y preguntas abiertas

Lista restricciones verificadas y decisiones que los agentes deben preguntar en vez de inventar.

- Límite: `<Límite verificado>`
- Pregunta abierta: `<Pregunta que requiere decisión>`

## Idioma de trabajo

- Idioma preferido para respuestas y documentación: `<Idioma o N/A>`
- Conserva los nombres de archivos, comandos, identificadores y código requeridos por el repositorio.
