# Financial Products App

Aplicación móvil desarrollada en **React Native + TypeScript** que permite **consultar, buscar, crear, editar y eliminar productos financieros** mediante una API REST.

La aplicación fue diseñada siguiendo buenas prácticas de **arquitectura, testing y experiencia de usuario**, cumpliendo con el requerimiento mínimo de **70% de cobertura de pruebas**.

---

# 📱 Funcionalidades

* 📋 Listado de productos financieros
* 🔍 Búsqueda por nombre o descripción
* ➕ Creación de nuevos productos
* ✏️ Edición de productos existentes
* 🗑 Eliminación de productos
* 🔄 Pull to refresh
* 🧪 Tests automatizados con Jest
* ⚠️ Manejo de errores de red
* 🖼 Fallback de imágenes cuando falla el logo
* 📱 UI optimizada para experiencia móvil

---

# 🧱 Arquitectura del proyecto

El proyecto sigue una arquitectura modular que separa responsabilidades:

```
src
 ├── api
 │    └── apiClient.ts
 │
 ├── components
 │    └── ProductCard.tsx
 │
 ├── navigation
 │    └── AppNavigator.tsx
 │
 ├── screens
 │    ├── ProductsListScreen.tsx
 │    ├── ProductDetailScreen.tsx
 │    └── ProductFormScreen.tsx
 │
 ├── services
 │    └── productsService.ts
 │
 ├── types
 │    └── Product.ts
 │
 ├── utils
 │    └── textUtils.ts
 │
 └── __tests__
```

Principios utilizados:

* **Separation of Concerns**
* **Reusable components**
* **Typed services**
* **Centralized API client**
* **Testable architecture**

---

# ⚙️ Tecnologías utilizadas

| Tecnología       | Uso                        |
| ---------------- | -------------------------- |
| React Native     | Framework móvil            |
| TypeScript       | Tipado estático            |
| React Navigation | Navegación entre pantallas |
| Axios            | Cliente HTTP               |
| Jest             | Testing                    |
| Testing Library  | Pruebas de componentes     |
| ESLint           | Calidad de código          |

---

# 🧩 Configuración del API Client

Se creó un cliente centralizado con **Axios** para manejar todas las peticiones HTTP.

```
src/api/apiClient.ts
```

Ejemplo:

```ts
import axios from "axios"

export const apiClient = axios.create({
  baseURL: "http://localhost:3002",
  timeout: 10000
})
```

Ventajas:

* centralización de configuración
* fácil manejo de headers
* reutilización en servicios

---

# 🧠 Servicios

Los servicios abstraen la lógica de comunicación con la API.

```
src/services/productsService.ts
```

Ejemplo:

```ts
export const getProducts = async (): Promise<Product[]> => {
  const { data } = await apiClient.get("/bp/products")
  return data.data
}
```

Esto permite que **las pantallas trabajen solo con datos limpios**.

---

# 🧪 Testing

El proyecto utiliza **Jest + React Native Testing Library**.

### Objetivo

Cumplir con al menos **70% de cobertura de pruebas**.

### Tipos de pruebas implementadas

* pruebas de utilidades
* pruebas de servicios
* pruebas de componentes
* pruebas de lógica de pantallas

---

# 📊 Ejecutar pruebas

```bash
npm run test
```

Para ver cobertura:

```bash
npm run test -- --coverage
```

Ejemplo esperado:

```
Statements : 75%
Branches   : 72%
Functions  : 78%
Lines      : 76%
```

---

# ⚙️ Configuración de Jest

Debido a que **React Navigation usa módulos ESM**, fue necesario ajustar `transformIgnorePatterns`.

```
jest.config.js
```

```js
module.exports = {
  preset: "react-native",
  transformIgnorePatterns: [
    "node_modules/(?!(@react-native|react-native|@react-navigation)/)"
  ]
}
```

Esto permite que Jest **transpile correctamente las dependencias de navegación**.

---

# 🧪 Ejemplo de prueba

```
src/utils/textUtils.test.ts
```

```ts
describe("normalizeText", () => {

  it("should remove accents", () => {
    expect(normalizeText("Crédito")).toBe("credito")
  })

  it("should convert to lowercase", () => {
    expect(normalizeText("PRODUCTO")).toBe("producto")
  })

})
```

---

# 🎨 Experiencia de usuario (UX)

Se implementaron mejoras para una experiencia más profesional:

* búsqueda optimizada
* estado vacío
* indicador de carga
* pull to refresh
* fallback de imagen
* botón flotante de creación
* tarjetas con jerarquía visual

---

# 🚀 Instalación

1️⃣ Clonar repositorio

```bash
git clone <repo>
```

2️⃣ Instalar dependencias

```bash
npm install
```

3️⃣ Ejecutar aplicación

```bash
npm run android
```

o

```bash
npm run ios
```

---

# 📦 Scripts disponibles

```
npm run start
npm run android
npm run ios
npm run test
```

---

# 🧩 Posibles mejoras futuras

* manejo de estado global (Zustand / Redux)
* caching de API
* paginación
* skeleton loaders
* dark mode
* manejo offline

---

# 👨‍💻 Autor

Desarrollado como parte de una **prueba técnica de React Native**.

---

# ⭐ Consideraciones finales

Este proyecto fue construido priorizando:

* código limpio
* mantenibilidad
* testing
* experiencia de usuario

Siguiendo prácticas comunes en aplicaciones **React Native de producción**.
