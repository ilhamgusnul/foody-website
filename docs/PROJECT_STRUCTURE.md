# Project Structure Map

Dokumen ini memetakan struktur folder `src/` untuk menjaga konsistensi selama pengembangan.

## Root Directory

```
src/
├── app/                      # Next.js App Router (Routing & Layouts)
│   ├── globals.css           # Tailwind & Global Styles
│   ├── layout.tsx            # Root Layout (Providers wrapper)
│   └── page.tsx              # Homepage
│
├── components/               # UI Components (Reusable & Atomic Components)
│   ├── ui/                   # Shadcn UI Components (Button, Card, etc.)
│   └── shared/               # Custom Reusable Components (Navbar, Footer, ProductCard)
│
├── hooks/                    # Generic Custom Hooks (Non-API)
│   ├── useDebounce.ts        # Example: Debounce logic
│   └── useLocalStorage.ts    # Example: Local Storage logic
│
├── features/                 # Business Logic & Client State (Redux)
│   ├── auth/                 # Auth Feature
│   │   └── authSlice.ts      # Redux Slice for Token/User
│   ├── cart/                 # Cart Feature
│   │   └── cartSlice.ts      # Redux Slice for Cart Logic
│   └── filters/              # Filter Feature
│       └── filterSlice.ts    # Redux Slice for Search/Filter
│
├── services/                 # Data Fetching & Server State (React Query + Axios)
│   ├── api/                  # Axios Configuration
│   │   ├── axios.ts          # Axios Instance & Interceptors
│   │   └── endpoints.ts      # API URL Constants
│   └── queries/              # React Query Custom Hooks
│       ├── auth.ts           # useLogin, useRegister, useProfile
│       ├── restaurants.ts    # useRestaurants, useRestaurantDetail
│       ├── cart.ts           # useCart, useAddToCart (Server Sync)
│       └── orders.ts         # useCheckout, useOrderHistory
│
├── lib/                      # Utilities & Helpers
│   ├── utils.ts              # CN (Class Merge) & Formatters
│   └── constants.ts          # Global Constants
│
├── types/                    # TypeScript Definitions
│   ├── api.ts                # API Response Types
│   └── entity.ts             # User, Restaurant, Menu Types
│
└── config/                   # Configuration
    └── env.ts                # Environment Variables wrapper
```

## Rules of Thumb

1.  **UI vs Logic**: Komponen di `components/` tidak boleh ada logic bisnis yang kompleks atau connect ke Redux/API langsung.
2.  **State Separation**:
    - Gunakan **Redux (`features/`)** untuk UI state (Is Modal Open, Filter Value, Cart Optimistic).
    - Gunakan **React Query (`services/queries/`)** untuk Server Data (Resto List, Order History).
3.  **App Router**: Folder `app/` hanya berisi Routing dan Page Wrapper.
