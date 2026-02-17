# Formulario Web Component - Native Federation

Este proyecto exporta el `FormularioComponent` como un Web Component usando Angular Elements y Native Federation.

## ¿Qué se ha configurado?

### 1. Web Component Bootstrap

- **Archivo**: `src/formulario-bootstrap.ts`
- **Propósito**: Configura el FormularioComponent como Web Component independiente
- **Tag personalizado**: `<formulario-widget>`

### 2. Configuración de Native Federation

- **Archivo**: `federation.config.js`
- **Exposición**: `./FormularioComponent` apunta a `./src/formulario-bootstrap.ts`
- **Permite**: Consumir el componente desde otras aplicaciones

### 3. Componente mejorado

- **Propiedades de entrada**: `title`, `subtitle`, `isMobile`, `showRightButton`
- **Eventos de salida**: `expandClicked`, `closeClicked`, `backClicked`
- **Compatibilidad**: Funciona tanto como componente Angular como Web Component

## Cómo usar

### 1. Desarrollo Local

```bash
# Iniciar el servidor de desarrollo
npm start
```

### 2. Build para Producción

```bash
# Construir la aplicación
npm run build
```

### 3. Consumir el Web Component

#### Opción A: En una aplicación HTML estática

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Mi App</title>
  </head>
  <body>
    <!-- Usar el Web Component -->
    <formulario-widget title="Mi Formulario" subtitle="Descripción personalizada" is-mobile="false"> </formulario-widget>

    <!-- Cargar el módulo -->
    <script type="module">
      import("http://localhost:4200/remoteEntry.js");
    </script>
  </body>
</html>
```

#### Opción B: En otra aplicación Angular con Native Federation

```typescript
// En el host application
import { loadRemoteModule } from "@angular-architects/native-federation";

// Cargar dinámicamente
const component = await loadRemoteModule({
  remoteName: "mfe2",
  exposedModule: "./FormularioComponent",
});
```

#### Opción C: En cualquier framework (React, Vue, etc.)

```javascript
// Cargar el Web Component
import("http://localhost:4200/remoteEntry.js").then(() => {
  // El componente está disponible como <formulario-widget>
  const formulario = document.createElement("formulario-widget");
  formulario.setAttribute("title", "Mi Formulario");
  formulario.setAttribute("subtitle", "Desde React/Vue");

  // Event listeners
  formulario.addEventListener("expandClicked", (event) => {
    console.log("Expand clicked:", event.detail);
  });

  document.body.appendChild(formulario);
});
```

## Propiedades del Web Component

| Propiedad           | Tipo    | Valor por defecto | Descripción                     |
| ------------------- | ------- | ----------------- | ------------------------------- |
| `title`             | string  | 'Title'           | Título principal del formulario |
| `subtitle`          | string  | 'Subtitle'        | Subtítulo del formulario        |
| `is-mobile`         | boolean | false             | Activar vista móvil             |
| `show-right-button` | boolean | true              | Mostrar botón derecho           |

## Eventos del Web Component

| Evento          | Descripción                          | Payload       |
| --------------- | ------------------------------------ | ------------- |
| `expandClicked` | Se dispara al hacer clic en expandir | Event details |
| `closeClicked`  | Se dispara al hacer clic en cerrar   | Event details |
| `backClicked`   | Se dispara al hacer clic en volver   | Event details |

## Ejemplo de uso con eventos

```javascript
const formulario = document.querySelector("formulario-widget");

formulario.addEventListener("expandClicked", (event) => {
  console.log("Usuario hizo clic en expandir:", event.detail);
});

formulario.addEventListener("closeClicked", (event) => {
  console.log("Usuario hizo clic en cerrar:", event.detail);
});

formulario.addEventListener("backClicked", (event) => {
  console.log("Usuario hizo clic en volver:", event.detail);
});
```

## URLs importantes

- **Desarrollo**: `http://localhost:4200`
- **RemoteEntry**: `http://localhost:4200/remoteEntry.js`
- **Ejemplo**: Abrir `example-webcomponent.html` en el navegador después de iniciar el servidor

## Notas importantes

1. **Zone.js**: El Web Component maneja Zone.js automáticamente para compatibilidad
2. **Estilos**: Los estilos están encapsulados en el Web Component
3. **Dependencias**: Todas las dependencias del Design System están incluidas
4. **Rendimiento**: El componente se carga de forma lazy cuando se necesita

## Troubleshooting

### Error: "formulario-widget is not defined"

- Asegúrate de que el `remoteEntry.js` se haya cargado completamente
- Verifica que el servidor esté corriendo en el puerto correcto

### Estilos no se ven

- Los estilos están encapsulados, asegúrate de que el Design System esté cargado
- Verifica que no haya conflictos de CSS

### Eventos no funcionan

- Usa `addEventListener` en lugar de atributos HTML para eventos
- Verifica que el evento tenga el nombre correcto (camelCase en el código, kebab-case en HTML)
