# Currency Converter

Calculadora de conversión entre monedas en tiempo real.

## Requisitos

- Node.js 18+
- npm

## Instalación

```bash
npm install
```

## Scripts disponibles

| Comando                 | Descripción                                               |
| ----------------------- | --------------------------------------------------------- |
| `npm run dev`           | Inicia el servidor de desarrollo en http://localhost:5173 |
| `npm run build`         | Genera el build de producción                             |
| `npm run preview`       | Sirve el build de producción localmente                   |
| `npm test`              | Corre los tests unitarios                                 |
| `npm run test:watch`    | Corre los tests en modo watch                             |
| `npm run test:coverage` | Corre los tests con reporte de cobertura                  |

## API

Se usa [vatcomply.com](https://www.vatcomply.com/documentation) como fuente de datos. No requiere autenticación.

| Endpoint                                       | Descripción                                                               |
| ---------------------------------------------- | ------------------------------------------------------------------------- |
| `GET https://api.vatcomply.com/currencies`     | Devuelve el listado de todas las monedas disponibles con nombre y símbolo |
| `GET https://api.vatcomply.com/rates?base=USD` | Devuelve las tasas de cambio para una moneda base dada                    |

## Estructura del proyecto

```
src/
├── components/
│   ├── CurrencyConverter/
│   │   ├── CurrencyConverter.tsx   # Componente principal, maneja todo el estado
│   │   ├── ConversionHeader.tsx    # Barra de título superior
│   │   ├── ConversionHero.tsx      # Banner con el título dinámico
│   │   ├── ConversionForm.tsx      # Formulario con los inputs
│   │   ├── ConversionResult.tsx    # Resultado de la conversión
│   │   ├── CurrencySelect.tsx      # Select de monedas reutilizable
│   │   └── SwapButton.tsx          # Botón para intercambiar monedas
│   └── __tests__/
│       └── CurrencyConverter.test.tsx
├── hooks/
│   └── useExchangeRate.ts          # Fetching y estado de los rates
├── utils/
│   ├── currencyUtils.ts            # Cálculo de conversión y filtrado de monedas
│   ├── formatDate.ts               # Formateo de fechas
│   └── __tests__/
│       ├── currencyUtils.test.ts
│       └── formatDate.test.ts
├── styles/
│   └── CurrencyConverter.scss
└── types/
    └── currency.ts                 # Interfaces TypeScript
```

## Decisiones técnicas

### Vite + React

Elegí Vite porque es una forma simple y rápida de levantar un proyecto en React. Para este desafío no necesitaba SSR ni configuraciones más complejas, así que me pareció la opción más adecuada y cómoda para trabajar ya que tiene una estructura de carpetas mas simple.

### Fetch directo desde el cliente

La API de Vatcomply no requiere autenticación y permite realizar requests directamente desde el navegador, agregar un servidor intermedio hubiera sido complejidad sin ningún beneficio real para este caso.

### Debounce de 300ms en el input

En vez de llamar la API en cada keystroke, espero 300ms desde que el usuario deja de escribir para recalcular. Reduce requests innecesarios y mejora la experiencia en conexiones lentas.

### Race conditions en el hook

El `useExchangeRate` usa un flag `cancelled` dentro del `useEffect` para ignorar respuestas de requests anteriores. Si el usuario cambia las monedas rápido y llega una respuesta vieja después de una nueva, el resultado no se pisa.

### Separación en componentes pequeños

`CurrencyConverter` centraliza el estado y la lógica principal, mientras que los componentes hijos se encargan de la presentación. `CurrencySelect` se extrajo porque la misma estructura se utilizaba tanto para la moneda de origen como para la de destino.

### `defaultClassName` como prop

El prefijo BEM `"currency-converter"` se define una sola vez en el componente principal y se reutiliza en los componentes hijos mediante props. Esto evita repetir strings y facilita futuros cambios.

### Funciones utilitarias

Las funciones que no dependen de React (`calculateConversion`, `filterCurrencies`, `formatLastUpdated`) viven en `utils/` para mantener la lógica separada de los componentes y facilitar su reutilización y testing.

### SCSS con BEM

Utilicé SCSS con la convención BEM para mantener una estructura clara y predecible de estilos. Dado el tamaño del proyecto, no consideré necesario incorporar CSS Modules.

### Testing

Utilicé Jest junto con React Testing Library para cubrir tanto la lógica de negocio como el comportamiento de los componentes. Las funciones utilitarias se validan mediante tests unitarios y los componentes desde la perspectiva del usuario.

### Manejo de estado

Todo el estado se encuentra dentro de `CurrencyConverter` y se distribuye a los componentes hijos mediante props. Para la complejidad actual del proyecto, no fue necesario incorporar soluciones de estado global.

## Herramientas

Este proyecto fue desarrollado con asistencia de ClaudeCode como herramienta de pair programming para acelerar decisiones técnicas y estructura del código.
