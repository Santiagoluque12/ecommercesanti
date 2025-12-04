# 🛒 Full AP -- E-Commerce de Periféricos y Componentes PC

Full AP es una aplicación web de e-commerce construida con **React**,
diseñada para ofrecer una experiencia rápida, moderna y fácil de usar.\
Permite navegar productos, ver detalles, agregarlos al carrito y
gestionar compras.\
El catálogo está enfocado en **periféricos y componentes de PC**.

------------------------------------------------------------------------

## 🚀 Tecnologías utilizadas

-   **React** -- https://react.dev\
-   **React Router** -- https://reactrouter.com\
-   **React-Bootstrap** -- https://react-bootstrap.github.io\
-   **Firebase**
    -   Documentación general: https://firebase.google.com/docs\
    -   Firestore: https://firebase.google.com/docs/firestore\
    -   Storage: https://firebase.google.com/docs/storage\
    -   Auth: https://firebase.google.com/docs/auth

------------------------------------------------------------------------

## 📁 Estructura del proyecto

    /src
     ├── components
     │   ├── NavBar.jsx
     │   ├── ItemList.jsx
     │   ├── ItemDetail.jsx
     │   ├── Card.jsx
     │   ├── CardDetail.jsx
     │   ├── CardContainer.jsx
     │   ├── Item.jsx
     │   └── CheckOutContainer.jsx
     ├── context
     │   ├── CartProvider.jsx
     │   └── CartContext.jsx
     ├── firebase
     │   ├── config.js
     │   └── bd.js
     ├── App.jsx
     └── main.jsx

------------------------------------------------------------------------

## 🧩 Funcionalidades principales

### ✔️ Mostrar productos

Productos obtenidos desde **Firebase Firestore** y listados con
posibilidad de filtrar por categorías.

### ✔️ Detalle de producto

Vista completa del producto con descripción, precio, imagen y stock
disponible.

### ✔️ Agregar productos al carrito

-   Manejado por **CartContext**\
-   Actualización en tiempo real del total\
-   Persistencia básica durante la sesión

### ✔️ Carrito funcional

-   Ver items agregados\
-   Eliminar items\
-   Vaciar carrito\
-   Finalizar compra (mock o Firestore)

------------------------------------------------------------------------

## 🛠 Instalación y ejecución

### 1. Clonar el repositorio

``` bash
git clone https://github.com/tuusuario/full-ap.git
cd full-ap
```

### 2. Instalar dependencias

``` bash
npm install
```

### 3. Configurar Firebase

Crear archivo `/src/firebase/config.js`:

``` javascript
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "TU_API_KEY",
  authDomain: "TU_AUTH_DOMAIN",
  projectId: "TU_PROJECT_ID",
  storageBucket: "TU_BUCKET",
  messagingSenderId: "TU_ID",
  appId: "TU_APP_ID"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
```

### 4. Iniciar la aplicación

``` bash
npm run dev
```

------------------------------------------------------------------------

## 🧮 Dependencias principales

``` json
{
  "dependencies": {
    "react": "^18.x",
    "react-dom": "^18.x",
    "react-router-dom": "^6.x",
    "react-bootstrap": "^2.x",
    "firebase": "^10.x"
  }
}
```

------------------------------------------------------------------------

## 📄 Licencia

Proyecto de uso libre. Modificá lo que necesites 💙

------------------------------------------------------------------------

## 👨‍💻 Autor

**Full AP -- E-Commerce**\
Creado por Santiago Luque
