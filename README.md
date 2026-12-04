# Kayros · KairosPlanner

> **Tu tiempo, a tu ritmo.**

Planificador de tareas y horarios para organizar la vida universitaria: tareas por estado, espacios separados por semestre o proyecto, y un asistente llamado **Kayos** que te ayuda a planear sin que tengas que pensar en todo a la vez.

---

## Descripción

Kayros nace para estudiantes que llevan varias materias, trabajos y pendientes personales al mismo tiempo. La app separa la información en **espacios** (por ejemplo, "Semestre actual" o "Matemáticas"), y dentro de cada espacio organiza las **tareas** por estado en un tablero o en una lista.

El objetivo es reducir la carga mental: ver rápido qué está pendiente, qué está en curso y qué ya terminaste, y que la herramienta te avise y te sugiera cuándo hacer cada cosa.

---

## Estado actual

| Área | Funcionalidad | Estado |
|---|---|---|
| Espacios | Crear, renombrar y cambiar de espacio | ✅ Listo |
| Tareas | Crear, editar, listar y cambiar de estado | ✅ Listo |
| Tareas | Arrastrar entre columnas (drag and drop) | ✅ Listo |
| Tareas | Vista tablero y vista lista | ✅ Listo |
| Tareas | Búsqueda, filtros y orden por fecha | ✅ Listo |
| Categorías | Visualización en el sidebar | ✅ Listo |
| Progreso | Tarjeta con porcentaje de tareas completadas | ✅ Listo |
| Autenticación | Inicio de sesión | 🟡 Provisional (localStorage) |
| Hoy | Vista de tareas del día | 🔜 Planeado |
| Mi semana | Tablero de 7 días con carga diaria | 🔜 Planeado |
| Mi horario | Cuadrícula de horas de clases | 🔜 Planeado |
| Kayos | Asistente de planificación | 🔜 Planeado |

---

## Funcionalidades

### Espacios
- Cada espacio agrupa sus propias tareas y horarios.
- Desde el selector del sidebar puedes cambiar de espacio, renombrarlo con el lápiz y crear uno nuevo.
- El renombrado se guarda al presionar Enter o al salir del campo; Escape cancela.

### Tareas
- Cada tarea tiene nombre, descripción, responsable, fecha límite y estado.
- Estados: **Pendiente**, **En progreso** y **Completada**.
- Se pueden mover entre columnas arrastrándolas; el cambio se muestra al instante y se revierte si el servidor falla.
- Las tareas se pueden buscar por nombre y filtrar, y se ordenan por fecha.

### Vistas
- **Tablero:** tres columnas por estado, con contador y botón para agregar tarea en cada una.
- **Lista:** todas las tareas en filas, con fecha, responsable y estado.

### Categorías
- Trabajo, Clases, Estudio y Personal, cada una con su color.

### Progreso
- Tarjeta con el número de tareas completadas, el porcentaje y una barra que se actualiza al mover tareas.

---

## Kayos, el asistente

Kayos es el asistente de planificación de Kayros. Hoy aparece como acompañante visual en la interfaz; la versión planeada le da capacidad de **analizar tu agenda y avisarte antes de que haya problemas**.

### Capacidades planeadas

**1. Detección de conflictos al crear o mover tareas**
Antes de confirmar una tarea, Kayos revisa si choca con algo:
- Más de tres tareas con fecha límite el mismo día.
- Una tarea que cae en una hora ocupada por clases (cuando esté listo Mi horario).
- Una fecha límite que ya pasó o que queda demasiado pegada a otra entrega.

Ejemplo: *"Vas a mover 'Taller de cálculo' al jueves 10, pero ese día ya tienes 4 entregas. ¿Quieres moverla al viernes 11 o la dejas igual?"*

**2. Recordatorios de vencimiento**
Kayos te avisa cuando una tarea está por vencer:
- 3 días antes, para tareas grandes.
- 1 día antes, para tareas pendientes.
- El mismo día, si sigue en Pendiente.

Los recordatorios aparecen dentro de la app y, más adelante, por correo o notificación del navegador.

**3. Sugerencia de cuándo hacer cada tarea**
Según la carga de cada día, Kayos propone en qué día conviene empezar una tarea, en lugar de dejarla para el último momento.

**4. Resumen diario en Hoy**
Cada mañana, la vista Hoy muestra qué toca hacer, en qué orden conviene y cuánto tiempo aproximado requiere.

**5. Creación por lenguaje natural**
Puedes escribir *"recuérdame entregar el informe de física el viernes"* y Kayos crea la tarea con los datos sugeridos, pidiendo confirmación antes de guardarla.

**6. Seguimiento de tareas estancadas**
Si una tarea lleva varios días en "En progreso" sin cambios, Kayos pregunta si sigue activa, si necesita dividirla o si conviene devolverla a Pendiente.

### Principios de diseño de Kayos

- **Nunca cambia nada sin confirmación.** Las sugerencias son propuestas; la decisión es tuya.
- **Explica el motivo.** Cada aviso indica qué lo disparó, por ejemplo "tienes 4 entregas el mismo día".
- **Es silencioso por defecto en exceso.** Limita los recordatorios para no saturar, y puedes ajustar la frecuencia o desactivar cada tipo de aviso.
- **Respeta tu espacio.** Las sugerencias solo usan datos del espacio activo.

### Ideas adicionales para evaluar

- Resumen semanal los domingos con la carga de la siguiente semana.
- Detección de tareas duplicadas al crear.
- Bloques de estudio sugeridos entre clases.
- Modo enfoque que muestra solo la tarea en curso, con el texto "Una cosa a la vez".

---

## Stack tecnológico

### Frontend: `kayros-angular`
- Angular (componentes standalone, signals y control de flujo con `@if` y `@for`)
- Angular CDK para arrastrar y soltar
- Bootstrap 5 y Bootstrap Icons
- SCSS con tokens de diseño en `tokens.css`

### Backend: Spring Boot
- Spring Boot, expuesto en `http://localhost:9093`
- Endpoints bajo `/api/planner`
- El asistente Kayos usará un modelo de lenguaje para interpretar mensajes y generar sugerencias; la lógica de conflictos y recordatorios vive en el backend.

---

## Estructura del frontend

```
src/app/
├── layout/
│   └── sidebar/
│       └── components/
│           ├── sidebar-brand/
│           ├── space-selector/
│           ├── sidebar-nav/
│           ├── sidebar-categories/
│           ├── sidebar-promo/
│           └── sidebar-footer/
├── shared/
│   ├── page-header/          # encabezado reutilizable de cada página
│   ├── progress-card/        # tarjeta de progreso
│   └── new-space-dialog/     # diálogo para crear espacios
└── features/
    └── tasks/
        ├── list/             # página Mis tareas (contenedor)
        ├── components/
        │   ├── tasks-board/
        │   ├── tasks-board-column/
        │   ├── tasks-list/
        │   ├── task-card/
        │   ├── task-filters/
        │   └── task-form/
        ├── services/         # estado y acceso a la API
        └── models/
```

---

## Instalación

### Requisitos
- Node.js y Angular CLI
- Java 17 o superior y Maven
- Backend corriendo en el puerto 9093

### Frontend

```bash
cd kayros-angular
npm install
ng serve
```

La app queda disponible en `http://localhost:4200`.

### Backend

```bash
cd kayros-backend
mvn spring-boot:run
```

---

## Autenticación

El inicio de sesión es **provisional**: valida email y contraseña contra usuarios guardados en `localStorage`. Esta lógica se reemplazará por autenticación real en el backend, sin cambiar la interfaz.

---

## Roadmap

1. **Ahora:** completar la migración de Angular, con espacios, tareas, vistas y progreso.
2. **Siguiente:** vistas Hoy, Mi semana y Mi horario.
3. **Después:** Kayos con detección de conflictos y recordatorios.
4. **Luego:** creación por lenguaje natural y resúmenes automáticos.

---

## Autora

**Narciris Mena** · [GitHub: SoyNar](https://github.com/SoyNar) · [LinkedIn: narcirismena](https://www.linkedin.com/in/narcirismena)