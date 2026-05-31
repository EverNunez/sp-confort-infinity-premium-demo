# SP Confort Infinity S.A. — Landing Premium + Catálogo por WhatsApp

Landing page corporativa moderna con catálogo visual y compra/consulta por
WhatsApp. **No es un ecommerce con carrito**: el visitante explora productos
y, al elegir uno, abre WhatsApp con un mensaje automático para que un
vendedor cierre la venta.

Construida con **Next.js + TypeScript + Tailwind CSS + Framer Motion + Lucide React**.

---

## 🚀 Cómo correr el proyecto

Requisitos: Node.js 18.18+ (probado en Node 24).

```bash
npm install
npm run dev
```

Abrí http://localhost:3000

Otros comandos:

```bash
npm run build   # build de producción
npm run start   # sirve el build de producción
```

---

## ✏️ Dónde cambiar cada cosa

### 1. Número de WhatsApp
Archivo: **`src/lib/site.ts`**

```ts
whatsappNumber: "595976160007",   // número internacional (sin + ni espacios)
whatsappDisplay: "0976 160 007",  // cómo se muestra en pantalla
```

Todos los botones de WhatsApp usan este número de forma centralizada.
El mensaje automático de cada producto se genera en la función
`productWhatsappLink()` del mismo archivo:

> Hola, quiero consultar por el producto: **[NOMBRE]**. ¿Me pueden pasar más información?

El enlace usa el formato `https://wa.me/595976160007?text=...`

### 2. Productos del catálogo
Archivo: **`src/data/products.ts`**

- `CATEGORIES`: lista de categorías (filtros).
- `PRODUCTS`: lista de productos. Cada uno tiene:
  `name`, `category`, `shortDescription`, `details`, `benefits`,
  `price` (opcional → si se omite muestra "Consultar precio") e `image`.

Para **agregar un producto**, copiá un bloque `p({ ... })` y editá los campos.

### 3. Imágenes
Carpeta: **`public/products/`**

Colocá las fotos con el nombre indicado en el campo `image` del producto
(ej: `public/products/fani-bold.jpg`). Mientras no exista la foto, se muestra
un **placeholder elegante automático** según la categoría (la web nunca se
ve rota). Ver `public/products/README.md` para la lista de nombres.

Recomendado: proporción 4:3, ~1200×900 px, fondo claro.

### 4. Ubicación / mapa
Archivo: **`src/lib/site.ts`**

```ts
city: "Asunción, Paraguay",
mapsLink: "https://www.google.com/maps/...",   // botón "Abrir en Google Maps"
mapsEmbed: "https://www.google.com/maps?q=...&output=embed", // iframe del mapa
mapsEmbedEnabled: false, // false = tarjeta elegante · true = iframe real
```

Por defecto (`mapsEmbedEnabled: false`) se muestra una **tarjeta de ubicación
elegante** con botón "Abrir en Google Maps". Así el preview nunca queda
bloqueado por la carga externa del mapa. Cuando publiques en un navegador
real y quieras el mapa embebido, poné `mapsEmbedEnabled: true` y ajustá
`mapsEmbed` con la dirección de tu local.

### 5. Horario, Instagram y datos de contacto
También en **`src/lib/site.ts`** (`hours`, `instagramUrl`, etc.).

---

## 🧱 Estructura del proyecto

```
src/
├─ app/
│  ├─ layout.tsx        # fuentes premium (Playfair + Inter) y metadata
│  ├─ page.tsx          # arma todas las secciones
│  └─ globals.css       # estilos base, botones y utilidades
├─ components/
│  ├─ Header.tsx        # navbar fijo + menú hamburguesa (mobile)
│  ├─ Hero.tsx          # inicio con parallax y animaciones
│  ├─ About.tsx         # Quiénes Somos + tarjetas de valores
│  ├─ Location.tsx      # Dónde nos encontramos + mapa embebido
│  ├─ Products.tsx      # catálogo con filtros por categoría
│  ├─ ProductCard.tsx   # tarjeta de producto
│  ├─ ProductModal.tsx  # modal premium de detalles
│  ├─ ProductImage.tsx  # imagen con fallback elegante
│  ├─ Contact.tsx       # contacto final + CTA WhatsApp
│  ├─ Footer.tsx        # pie con links rápidos
│  ├─ FloatingWhatsApp.tsx # botón flotante de WhatsApp
│  ├─ Reveal.tsx        # animación de aparición al hacer scroll
│  └─ Logo.tsx          # logo circular en SVG
├─ data/
│  └─ products.ts       # CATÁLOGO (editá aquí)
└─ lib/
   └─ site.ts           # CONFIG central: WhatsApp, ubicación, horario
```

---

## 🎨 Diseño

Paleta: blanco, gris claro, negro suave, beige y detalles cobre/dorado
sutiles. Tipografías Playfair Display (serif elegante) + Inter (sans).
Animaciones suaves con Framer Motion (fade in, reveal al scroll, hover de
cards, entrada escalonada de productos, navbar con efecto al hacer scroll,
modal con transición). 100% responsive (mobile, tablet, desktop).

---

## 📌 Notas

- Las fuentes se cargan con `next/font` (Google Fonts). La primera build
  necesita conexión a internet para descargarlas.
- El logo es una reconstrucción en SVG; si tenés el logo oficial en
  `public/`, podés reemplazar `src/components/Logo.tsx` por un `<Image>`.
