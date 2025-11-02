# TuSegundazo.com - Aplicación de Venta de Vehículos

Una aplicación Angular para mostrar vehículos de segunda mano en venta.

## Requisitos del Proyecto Completados

Este proyecto incluye todos los componentes requeridos:

### 1. Módulo de Vehículos (10%)
Un módulo dedicado para la funcionalidad relacionada con vehículos ubicado en [src/app/vehiculos/vehiculos.module.ts](src/app/vehiculos/vehiculos.module.ts)

### 2. Clase Vehiculo (20%)
Una clase completa con todos los atributos necesarios para gestionar datos de vehículos:
- id
- marca
- linea
- referencia
- modelo (año)
- kilometraje
- color
- imagen (URL de imagen)

Ubicación: [src/app/vehiculos/vehiculo.ts](src/app/vehiculos/vehiculo.ts)

### 3. Servicio HTTP (20%)
Un servicio que utiliza HttpClient para obtener datos de vehículos desde:
```
https://gist.githubusercontent.com/josejbocanegra/17bb8c76405e43655d551a90800c8a81/raw/d41b4acc3457e51e7533fad6d5e9925ee9676457/202212_MISW4104_Grupo1.json
```

Ubicación: [src/app/vehiculos/vehiculo.service.ts](src/app/vehiculos/vehiculo.service.ts)

### 4. Componente de Lista de Vehículos (20%)
Un componente que muestra los vehículos en una tabla Bootstrap mostrando:
- # (Número secuencial)
- Marca
- Línea
- Modelo (Año del modelo)

Ubicación: [src/app/vehiculos/listar-vehiculo/](src/app/vehiculos/listar-vehiculo/)

### 5. Estilos Bootstrap (20%)
La aplicación utiliza Bootstrap 5 para los estilos con un diseño responsivo que coincide con el mockup proporcionado.

## Características

- Diseño responsivo utilizando Bootstrap 5
- Interfaz de usuario limpia y profesional que coincide con las especificaciones de diseño
- Integración de servicio HTTP para obtener datos de vehículos
- Arquitectura basada en componentes siguiendo las mejores prácticas de Angular
- Banner de encabezado con marca de la empresa
- Tabla de listado de vehículos con estilos Bootstrap
- Pie de página con información de contacto
- Conteo dinámico de vehículos por marca
- Fuente Inter aplicada en toda la aplicación

## Instalación

1. Asegúrate de tener Node.js y npm instalados
2. Navega al directorio del proyecto:
   ```bash
   cd tusegundazo-app
   ```

3. Instala las dependencias (si es necesario):
   ```bash
   npm install
   ```

## Ejecutar la Aplicación

Para iniciar el servidor de desarrollo:

```bash
npm start
```

La aplicación estará disponible en `http://localhost:4200`

## Estructura del Proyecto

```
src/app/
├── vehiculos/                          # Módulo de vehículos
│   ├── vehiculos.module.ts            # Definición del módulo
│   ├── vehiculo.ts                    # Clase Vehiculo
│   ├── vehiculo.service.ts            # Servicio HTTP
│   └── listar-vehiculo/               # Componente de lista
│       ├── listar-vehiculo.component.ts
│       ├── listar-vehiculo.component.html
│       └── listar-vehiculo.component.css
├── app.component.ts                   # Componente principal de la app
├── app.component.html                 # Template principal de la app
├── app.component.css                  # Estilos principales de la app
└── app.config.ts                      # Configuración de la app
```

## Comandos de Desarrollo

- `npm start` - Iniciar el servidor de desarrollo
- `ng build` - Construir el proyecto
- `npm test` - Ejecutar pruebas unitarias

## Pruebas

El proyecto incluye pruebas unitarias completas con una cobertura del ~90%:
- **Statements**: 90.32%
- **Branches**: 100%
- **Functions**: 81.81%
- **Lines**: 89.65%

Las pruebas incluyen:
- Pruebas de componentes con datos generados usando Faker.js
- Pruebas de servicio HTTP con HttpTestingController
- Pruebas de cálculo de conteo de marcas
- Pruebas de renderizado del DOM

## Tecnologías Utilizadas

- Angular 18.2.9
- Bootstrap 5
- TypeScript
- RxJS
- HttpClient
- Faker.js (para pruebas)
- Jasmine/Karma (framework de pruebas)

## Diseño

El diseño de la aplicación coincide con las especificaciones:
- Banner de encabezado con marca de la empresa e imagen del banner
- Esquema de color con encabezado de tabla #333A40
- Tabla de listado de vehículos con estilos Bootstrap
- Pie de página con información de contacto
- Diseño responsivo
- Fuente Inter en toda la aplicación

## Autor

Fernando Augusto Lozano Ruiz 
f.lozanor@unmiandes.edu.co
