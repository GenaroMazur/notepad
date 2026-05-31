# 📒 Notepads

Proyecto personal para aprender y practicar dos conceptos clave: **monorepos con pnpm workspaces** y **desarrollo fullstack con TypeScript**.

> Este proyecto no está pensado para producción — es un espacio de experimentación y aprendizaje.

---

## ¿Qué se practica acá?

- Configuración de un monorepo con **pnpm workspaces**
- Separación de código compartido en un paquete interno (`@mi-app/shared`)
- **Clean Architecture** en el backend
- **React + Vite** en el frontend
- TypeScript moderno (v6) en todos los proyectos

---

## Estructura del proyecto

```
notepads/
├── apps/
│   ├── backend/          # API REST con Express
│   └── frontend/         # SPA con React + Vite
├── packages/
│   └── shared/           # Código compartido (logger, excepciones, utilidades)
├── tsconfig.json         # Config base de TypeScript
├── pnpm-workspace.yaml   # Definición de workspaces
└── package.json          # Scripts globales
```

---

## Stack

| Capa | Tecnología |
|---|---|
| Monorepo | pnpm workspaces |
| Lenguaje | TypeScript 6 |
| Backend | Express 5, Argon2, Helmet, CORS |
| Frontend | React 19, Vite 8 |
| Logger | Pino + pino-pretty |
| Linting | ESLint + typescript-eslint |

---

## Requisitos

- Node.js >= 22
- pnpm >= 11.5.0

```bash
npm install -g pnpm
```

---

## Instalación

```bash
git clone https://github.com/tu-usuario/notepads.git
cd notepads
pnpm install
```

---

## Scripts disponibles

Desde la raíz del proyecto:

```bash
# Levantar todos los proyectos en modo desarrollo
pnpm dev

# Levantar solo el backend
pnpm dev:backend

# Compilar todos los proyectos
pnpm build

# Correr linting en todos los proyectos
pnpm lint
```

Desde un workspace específico:

```bash
# Solo el backend
pnpm --filter @mi-app/backend dev

# Solo el frontend
pnpm --filter @mi-app/frontend dev
```

---

## Variables de entorno

Copiá el archivo de ejemplo en el backend y completá los valores:

```bash
cp apps/backend/.env.example apps/backend/.env
```

---

## Workspaces

| Paquete | Descripción |
|---|---|
| `@mi-app/backend` | API REST con Express y Clean Architecture |
| `@mi-app/frontend` | SPA con React y Vite |
| `@mi-app/shared` | Logger, excepciones y utilidades compartidas |

---

## Aprendizajes documentados

### Monorepo con pnpm
- Uso de `workspace:*` para referenciar paquetes internos
- Flag `--filter` para ejecutar comandos en workspaces específicos
- Un solo `pnpm-lock.yaml` en la raíz
- `tsconfig.json` base con `extends` en cada workspace

---

## Licencia

ISC