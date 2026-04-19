# ng-crm

A lightweight CRM frontend built with **Angular 21** showcasing modern Angular architecture patterns — signals, lazy routing, scoped styles, and a clean service layer.

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Angular 21 |
| Language | TypeScript 5.9 |
| State | Angular Signals |
| HTTP | HttpClient + RxJS `shareReplay` |
| Styling | Component-scoped CSS |
| Build | Angular CLI / esbuild |
| Tests | Vitest |

---

## Architecture Highlights

**Lazy-loaded routes** — each page is a standalone component loaded on demand, keeping the initial bundle small.

```
src/app/
├── models/          # Typed interfaces (Product, ...)
├── services/        # HTTP + caching layer (ProductService)
├── pages/
│   ├── page1/       # Products page
│   └── page2/
└── app.routes.ts    # Lazy route definitions
```

**Service-layer caching** — `shareReplay(1)` ensures the API is called once across the entire app lifetime, regardless of how many components subscribe.

```ts
private products$ = this.http
  .get<Product[]>('https://fakestoreapi.com/products')
  .pipe(shareReplay(1));
```

**Signals over RxJS in components** — components hold state in `signal<T>()` for simple, synchronous reactivity without subscription management.

```ts
products = signal<Product[]>([]);

ngOnInit() {
  this.productService.getProducts()
    .subscribe(data => this.products.set(data));
}
```

**Scoped CSS** — every component has its own `.css` file. Angular's view encapsulation prevents style leakage without any CSS-in-JS overhead.

---

## Getting Started

```bash
git clone https://github.com/your-username/ng-crm.git
cd ng-crm
npm install
ng serve
```

Open [http://localhost:4200](http://localhost:4200).

---

## Scripts

```bash
ng serve       # Dev server with HMR
ng build       # Production build (output: dist/)
ng test        # Unit tests via Vitest
```

---

## Design Decisions

- **No NgModules** — fully standalone components throughout, aligning with Angular's modern best practices
- **`inject()` over constructor injection** — cleaner, works in more contexts (guards, factory functions)
- **Models in `/models`** — interfaces are decoupled from components so they can be shared across the app without circular dependencies
