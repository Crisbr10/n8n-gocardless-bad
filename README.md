# 🌐 n8n-nodes-gocardless-bad

[![n8n](https://img.shields.io/badge/built%20for-n8n-0A1A2F.svg?style=flat&logo=n8n)](https://n8n.io)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![GoCardless](https://img.shields.io/badge/API-GoCardless%20BankAccountData-blue)](https://bankaccountdata.gocardless.com/overview/)

> Nodos personalizados para [n8n](https://n8n.io/) que integran la **Bank Account Data API (Open Banking)** de [GoCardless](https://gocardless.com/).  

Estos nodos permiten trabajar con **Institutions, Agreements, Requisitions, Accounts y Transactions** de manera nativa dentro de tus flujos de n8n.

---

## ✨ Características

- 🔑 Autenticación con `secret_id` y `secret_key`  
- 🔄 Manejo automático de tokens de acceso (creación, refresco y reintentos en 401)  
- 🏦 Recursos organizados como en nodos oficiales (al estilo Telegram/Slack)  
- 📚 Operaciones soportadas:
  - **Institutions** → Listar instituciones disponibles
  - **Agreements** → Crear, listar, obtener, eliminar, aceptar, reconfirmar
  - **Requisitions** → Crear, listar, obtener, eliminar
  - *(Próximamente: Accounts, Transactions)*  
- 🎨 Icono personalizado para los nodos

---

## 📂 Estructura del proyecto

```bash
n8n-nodes-gocardless-bad/
├── nodes/
│   └── GoCardlessBAD/
│       ├── GoCardlessBAD.node.ts       # Nodo principal
│       ├── actions/
│       │   ├── institutions/           # Institutions → list
│       │   ├── agreements/             # Agreements → create, list, get, ...
│       │   ├── requisitions/           # Requisitions → create, list, get, delete
│       │   └── ... (accounts, transactions)
│       ├── methods/
│       │   └── helpers.ts              # apiRequest con gestión de tokens
│       └── icons/
│           └── GoCardLess.png          # Icono del nodo
├── dist/                               # Código compilado (tsc)
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🚀 Instalación

### 1. Clonar en tu instancia de n8n
En tu servidor (ej. Hetzner, Docker host):

```bash
cd /opt/n8n/custom-nodes
git clone https://github.com/<tu-usuario>/n8n-nodes-gocardless-bad.git
cd n8n-nodes-gocardless-bad
```

### 2. Instalar dependencias y compilar
```bash
npm ci
npm run build
```

### 3. Ajustar permisos y reiniciar n8n
```bash
chown -R 1000:1000 /opt/n8n/custom-nodes/n8n-nodes-gocardless-bad
docker restart n8n
```

---

## 🔧 Configuración en n8n

1. Entra al **Editor de n8n** → `Credenciales`.  
2. Crea nuevas credenciales **GoCardless BAD API**.  
   - `Secret ID`  
   - `Secret Key`  
3. Usa el nodo **GoCardless BAD** en tus flujos:  
   - Resource → `Institutions` / `Agreements` / `Requisitions`  
   - Operation → elige la operación (`list`, `create`, `get`, …).  

---

## 🧩 Ejemplos rápidos

### Listar instituciones en España

1. Añade un nodo **GoCardless BAD**.  
2. Selecciona:
   - **Resource:** `Institutions`
   - **Operation:** `List`
   - **Country:** `ES`
3. Ejecuta → verás el listado de bancos disponibles.

### Crear una requisición

1. Añade un nodo **GoCardless BAD**.  
2. Selecciona:
   - **Resource:** `Requisitions`
   - **Operation:** `Create`
   - **Institution ID:** `<id>` (obtenido del nodo Institutions)
   - **Redirect URL:** `https://tuapp.com/callback`
3. Ejecuta → obtendrás un `link` para enviar al usuario al banco.

---

## 🛠️ Desarrollo

Para desarrollar y probar cambios:

```bash
# Instalar dependencias
npm install

# Compilar
npm run build

# Modo watch (auto-recompila al guardar)
npm run watch

# Linter
npm run lint
```

---

## 📌 Roadmap

- [x] Institutions → List  
- [x] Agreements → Create, List, Get, Delete, Accept, Reconfirm  
- [x] Requisitions → Create, List, Get, Delete  
- [ ] Accounts → List, Get  
- [ ] Transactions → List  

---

## 🤝 Contribuir

¡Las PRs son bienvenidas! 🎉  
Si quieres añadir operaciones, mejorar documentación o tests, crea un PR o abre un issue en [GitHub](https://github.com/<tu-usuario>/n8n-nodes-gocardless-bad).

---

## 📄 Licencia

[MIT](LICENSE) © 2024 Tu Nombre

---

> 🚨 Disclaimer: Este proyecto no está afiliado oficialmente con GoCardless. Úsalo bajo tu propia responsabilidad, especialmente en entornos de producción.
