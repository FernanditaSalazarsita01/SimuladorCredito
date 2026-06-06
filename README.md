# Simulador de Crédito Personal Financiero

Proyecto desarrollado para la práctica integral de Desarrollo Web Integral.

## Descripción

Este sistema permite simular un crédito personal mediante un esquema de amortización constante, donde el pago a capital es fijo, el interés se calcula sobre el saldo insoluto y el IVA se aplica únicamente sobre los intereses generados.

## Archivos del proyecto

- `index.html`: estructura principal de la interfaz.
- `styles.css`: diseño visual responsivo con estilo institucional bancario.
- `script.js`: lógica financiera para cálculo de amortización, intereses, IVA y saldo insoluto.

## Reglas de negocio implementadas

- Captura de monto solicitado.
- Captura de tasa anual ordinaria.
- Selección de plazo en meses.
- Cálculo de pago a capital fijo.
- Cálculo de interés mensual sobre saldo insoluto.
- Cálculo de IVA sobre intereses.
- Generación de tabla de amortización.
- Resumen financiero del crédito.

## Comandos Git sugeridos

```bash
mkdir simulador-credito-personal
cd simulador-credito-personal
git init
git status
```

Primer hito:

```bash
git add index.html
git commit -m "feat: estructura de interfaz HTML para captura de parametros crediticios"
```

Segundo hito:

```bash
git add styles.css
git commit -m "style: maquetacion responsiva y diseño visual institucional estilo bancario"
```

Tercer hito:

```bash
git add script.js
git commit -m "feat: algoritmo financiero de amortizacion constante, saldos insolutos e IVA"
```

Subida a GitHub:

```bash
git remote add origin https://github.com/USUARIO_ESTUDIANTE/simulador-credito-personal.git
git branch -M main
git push -u origin main
```

## Despliegue sugerido

Puede desplegarse en GitHub Pages, Vercel, Netlify o Render.

Para GitHub Pages:

1. Subir el repositorio a GitHub.
2. Entrar a Settings.
3. Seleccionar Pages.
4. Elegir la rama `main` y la raíz del proyecto.
5. Guardar y esperar la URL pública.

## Entregables

1. Link del repositorio de GitHub.
2. Link del desarrollo publicado en producción.
