# Avatar Assistant with OpenClaw Integration

Este proyecto consiste en una interfaz de avatar interactivo conectada a una sesión de OpenClaw.

## Requisitos
- Node.js 18+
- Sesión activa de OpenClaw en el Gateway remoto configurado.

## Configuración

### 1. Backend Bridge
El backend actúa como un puente seguro entre el frontend y el gateway de OpenClaw.

```bash
cd server
npm install
# Verifica el archivo .env con tus credenciales de OpenClaw
npm run dev
```

### 2. Frontend UI
La interfaz de usuario construida con React, Tailwind y Framer Motion.

```bash
cd avatar-assistant-ui
npm install
npm run dev
```

## Características
- **Avatar Animado**: Cambia de estado según la interacción (thinking, listening, happy).
- **Chat en Tiempo Real**: Envío de mensajes de texto al asistente.
- **Voz a Texto**: Soporte para reconocimiento de voz en el navegador.
- **Integración OpenClaw**: Conexión directa a sesiones de agente.

## Variables de Entorno del Servidor (.env)
- `OPENCLAW_REMOTE_BASE_URL`: URL del Gateway de OpenClaw.
- `OPENCLAW_GATEWAY_PASSWORD`: Contraseña del gateway.
- `OPENCLAW_SESSION_KEY`: ID de la sesión (ej. `agent:main:main`).
- `PORT`: Puerto donde corre el bridge (default 8787).
