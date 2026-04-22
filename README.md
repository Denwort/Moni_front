# 💻 Expenses Frontend (Angular)

Frontend para la gestión de gastos (expenses), construido con **Angular** y conectado a una API REST en .NET.

---

## 🚀 Características

- Listar gastos
- Crear nuevos gastos
- Consumo de API REST
- Uso de Angular Signals y Forms

---

## 🧱 Arquitectura

Estructura basada en componentes y separación por responsabilidades:

```
src/
├── app/
│   ├── core/
│   │   └── layout/
│   ├── domain/
│   │   └── expenses/
│   │       ├── components...
│   │       ├── models/
│   │       └── services/
│   ├── shared/
│   │   ├── components/
│   │   ├── directives/
│   │   └── pipes/
│   └── app.ts
└── environments/
```

---

## ⚙️ Tecnologías

- Angular
- TypeScript
- RxJS
- HTML + CSS

---

## 🛠️ Configuración

### 1. Clonar repositorio

```
git clone <repo-url>
cd expenses-app
```

---

### 2. Instalar dependencias

```
npm install
```

---

### 3. Configurar URL del backend

Modificar `environment.ts`:

```ts
apiUrl: '<Backend URL>'
```

---

### 4. Ejecutar la aplicación

```
ng serve --ssl true
```

La app estará disponible en:

```
http://localhost:4200
```

---

## 🔐 CORS

Asegúrate de que el backend permita solicitudes desde:

```
http://localhost:4200
```

---
