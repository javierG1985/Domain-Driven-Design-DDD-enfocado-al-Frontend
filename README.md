# 🚀 Enterprise Angular Layout - Feature-Based Architecture

Este proyecto es una aplicación web moderna desarrollada en **Angular** que implementa una arquitectura orientada a características (**Feature-Based Architecture**), combinada con los principios de separación de responsabilidades de **Clean Architecture** y **Domain-Driven Design (DDD)** aplicados al Frontend.

El objetivo principal es lograr un desacoplamiento absoluto de los componentes, garantizar un alto rendimiento mediante carga perezosa (*Lazy Loading*) estructural y facilitar la escalabilidad del sistema a nivel corporativo.

---

## 🏗️ Estructura del Proyecto y Capas Arquitectónicas

La aplicación organiza su código según el propósito de negocio de cada archivo, dividiéndose en tres grandes pilares globales dentro del directorio `src/app/`:

```text
src/app/
├── core/                             # 1. EL CORAZÓN DE LA APLICACIÓN
│   ├── interceptors/                 # Interceptores HTTP globales (Manejo de errores, auth)
│   └── layout/                       # Estructura e interfaz global y única del sitio
│       ├── header/                   # Barra superior
│       ├── sidebar/                  # Menú de navegación lateral con routerLinkActive
│       ├── footer/                   # Pie de página
│       └── main-layout/              # Componente contenedor estructural (Une el Layout)
│
├── shared/                           # 2. COMPONENTES Y UTILIDADES COMPARTIDAS
│   └── components/
│       └── loading-spinner/          # Componente atómico de carga, 100% reutilizable
│
├── features/                         # 3. CARACTERÍSTICAS DEL NEGOCIO (DOMINIOS)
│   └── users/                        # Característica autónoma: Gestión de Usuarios
│       ├── components/               # Dumb Components (Presentación - user-card)
│       ├── pages/                    # Smart Components (Contenedores de ruta - user-list)
│       ├── services/                 # Servicios y tipados exclusivos del dominio de usuarios
│       └── users.routes.ts           # Enrutador hijo aislado para esta feature
│
├── app.config.ts                     # Configuración global del framework (Providers, HTTP)
├── app.routes.ts                     # Enrutador maestro (Orquesta el Lazy Loading de Features)
└── main.ts                           # Punto de entrada y arranque de la aplicación