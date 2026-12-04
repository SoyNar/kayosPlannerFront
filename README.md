# Kayros · KairosPlanner

> **Tu tiempo, a tu ritmo.**

Planificador de tareas para organizar la vida universitaria. Separa tu trabajo en **espacios** (por ejemplo, "Semestre actual" o "Matemáticas"), y dentro de cada espacio organiza las **tareas** por estado, en tablero o en lista.

El proyecto tiene un frontend en Angular y un backend en Spring Boot. A futuro incluirá **Kayos**, un asistente que detecta conflictos y avisa de vencimientos.

---

## Descripción

Kayros nace para estudiantes que llevan varias materias, entregas y pendientes personales al mismo tiempo. La idea es que, al abrir la app, sepas de un vistazo qué está pendiente, qué está en curso y qué ya terminaste, sin tener que revisar cuadernos o chats.

Cada espacio tiene sus propias tareas. Cambiar de espacio cambia todo el contenido de la pantalla.

---

## Estado actual

| Área | Funcionalidad | Estado |
|---|---|---|
| Espacios | Listar espacios | ✅ Hecho |
| Espacios | Crear espacio | 🚧 En proceso |
| Espacios | Editar nombre del espacio | 🚧 En proceso |
| Espacios | Cada espacio trae sus propias tareas | ✅ Hecho |
| Tareas | Listar tareas (tablero y lista) | ✅ Hecho |
| Tareas | Cambiar estado con arrastrar y soltar | ✅ Hecho |
| Tareas | Crear tarea | 🚧 En proceso |
| Tareas | Editar tarea | 🚧 En proceso |
| Tareas | Eliminar tarea | 🚧 En proceso |
| Autenticación | Inicio de sesión | 🟡 Provisional (localStorage) |
| Hoy | Vista de tareas del día | 🔜 Planeado |
| Mi semana | Tablero de 7 días con carga diaria | 🔜 Planeado |
| Mi horario | Cuadrícula de horas de clases | 🔜 Planeado |
| Kayos | Asistente de planificación | 🔜 Planeado |

---

## Funcionalidades

### Espacios
- El selector del sidebar muestra todos tus espacios y el activo.
- Al seleccionar un espacio, sus tareas se cargan automáticamente.
- Renombrar: haz clic en el lápiz junto al nombre, escribe y presiona Enter. Escape cancela y salir del campo también guarda.
- Crear: el botón "Nuevo espacio" abre un formulario con un solo campo de nombre.

### Tareas
- Cada tarea tiene nombre, descripción, responsable, fecha límite y estado.
- Estados: **Pendiente**, **En progreso** y **Completada**.
- **Cambio de estado con arrastrar y soltar:** mueve la tarjeta a otra columna. El cambio se muestra al instante y se revierte si el servidor falla.
- Las tareas se pueden ver en **tablero** (tres columnas por estado) o en **lista**.

### Crear, editar y eliminar
- **Crear:** botón "Nueva tarea" o "Agregar tarea" dentro de cada columna. Abre un formulario con validación.
- **Editar:** abre la tarea desde la tarjeta o la fila de la lista.
- **Eliminar:** disponible desde la tarjeta. *(en proceso)*

---

## Kayos, el asistente

Kayos aparece hoy como acompañante visual en la interfaz. La versión planeada le dará capacidad de analizar tu agenda y avisarte antes de que haya problemas.

### Capacidades planeadas

**1. Detección de conflictos al crear o mover tareas**
Antes de confirmar, Kayos revisa si la tarea choca con algo:
- Más de tres entregas el mismo día.
- Una tarea en una hora ocupada por clases (cuando esté listo Mi horario).
- Una fecha límite que ya pasó.

Ejemplo: *"Vas a mover 'Taller de cálculo' al jueves 10, pero ese día ya tienes 4 entregas. ¿La movemos al viernes 11 o la dejamos igual?"*

**2. Recordatorios de vencimiento**
- 3 días antes, para tareas grandes.
- 1 día antes, para tareas pendientes.
- El mismo día, si sigue en Pendiente.

Los recordatorios aparecerán dentro de la app y, más adelante, por correo o notificación del navegador.

**3. Sugerencia de cuándo empezar**
Según la carga de cada día, Kayos propone en qué día conviene empezar una tarea.

**4. Resumen diario en Hoy**
La vista Hoy mostrará qué toca hacer, en qué orden conviene y cuánto tiempo aproximado requiere.

**5. Creación por lenguaje natural**
Por ejemplo, *"recuérdame entregar el informe de física el viernes"*. Kayos prepara la tarea y pide confirmación antes de guardarla.

**6. Seguimiento de tareas estancadas**
Si una tarea lleva varios días en "En progreso" sin cambios, Kayos pregunta si sigue activa, si conviene dividirla o devolverla a Pendiente.

### Principios de diseño

- **Nunca cambia nada sin confirmación.** Las sugerencias son propuestas; la decisión es tuya.
- **Explica el motivo.** Cada aviso indica qué lo disparó.
- **Poco ruido.** Puedes ajustar la frecuencia de los recordatorios o desactivar cada tipo de aviso.
- **Respeta el espacio activo.** Las sugerencias solo usan datos del espacio en el que estás.

---

## Stack tecnológico

### Frontend: `kayros-angular`
- Angular con componentes standalone, signals y control de flujo (`@if`, `@for`)
- Angular CDK para arrastrar y soltar
- Bootstrap 5 y Bootstrap Icons
- SCSS con tokens de diseño en `tokens.css`

### Backend: Spring Boot
- Spring Boot, expuesto en `http://localhost:9093`
- Endpoints bajo `/api/planner`
- Gestión de espacios, tareas y estados
- Kayos usará un modelo de lenguaje para interpretar mensajes; la lógica de conflictos y recordatorios vivirá en el backend.

---

## Estructura del frontend

```
src/app/
├── layout/
│   └── sidebar/
│       └── components/
│           ├── sidebar-brand/
│           ├── space-selector/      # listar, cambiar, renombrar y crear espacios
│           ├── sidebar-nav/
│           ├── sidebar-categories/
│           ├── sidebar-promo/
│           └── sidebar-footer/
├── shared/
│   ├── page-header/                 # encabezado reutilizable
│   ├── progress-card/               # tarjeta de progreso
│   └── new-space-dialog/            # diálogo para crear espacios
└── features/
    └── tasks/
        ├── list/                    # página Mis tareas (contenedor)
        ├── components/
        │   ├── tasks-board/         # tablero con drag and drop
        │   ├── tasks-board-column/  # columna por estado
        │   ├── tasks-list/          # vista de lista
        │   ├── task-card/
        │   ├── task-filters/
        │   └── task-form/           # crear y editar tarea
        ├── services/                # estado y acceso a la API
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

La app queda en `http://localhost:4200`.

### Backend

```bash
cd kayros-backend
mvn spring-boot:run
```

---

## Autenticación

El inicio de sesión es **provisional**: valida email y contraseña contra usuarios guardados en `localStorage`. Se reemplazará por autenticación real en el backend sin cambiar la interfaz.

---

## Roadmap

1. **Ahora:** terminar crear, editar y eliminar tareas, y crear y editar espacios.
2. **Siguiente:** vistas Hoy, Mi semana y Mi horario.
3. **Después:** Kayos con detección de conflictos y recordatorios.
4. **Luego:** creación por lenguaje natural y resúmenes automáticos.

---

## Autora

**Narciris Mena** · [GitHub: SoyNar](https://github.com/SoyNar) · [LinkedIn: narcirismena](https://www.linkedin.com/in/narcirismena)