# Project Scope & Technical Analysis

## 1. Project Overview
**Foody Web** adalah aplikasi Frontend restoran modern yang dibangun di atas ekosistem React. Aplikasi ini dirancang sebagai **Server-Authoritative Client**, di mana logika bisnis utama (validasi cart, harga, stok) berada di server, sementara client fokus pada state presentasi dan sinkronisasi data real-time.

## 2. Technical Stack (Deep Dive)

### Core Framework (Verified)
- **Next.js 16.1.3 (App Router)**: Menggunakan struktur routing berbasis folder di `src/app`.
- **React 19.2.3**: Menggunakan fitur terbaru React (Hooks, Server Components).
- **TypeScript v5**: Fully typed codebase. `src/types/entity.ts` berisi definisi interface utama (`User`, `Restaurant`, `Cart`).

### State Management Strategy (Hybrid)
Project ini menggunakan pemisahan state yang ketat:
1.  **Server State (TanStack Query v5)**:
    -   Lokasi: `src/services/queries/`
    -   Fungsi: Mengelola data `async` dari API (Caching, Refetching, Loading states).
    -   **Hooks Teridentifikasi**:
        -   `useGetRecommended`, `useSearchRestaurants`, `useGetRestaurantsInfinite` (Restaurant Lists)
        -   `useGetProfile` (Sync Profile Data)
        -   `useCart` (Cart Data dari Server)
2.  **Client/UI State (Redux Toolkit v2)**:
    -   Lokasi: `src/features/`
    -   Store Config: `src/features/store.ts`
    -   **Slices Teridentifikasi**:
        -   `authSlice`: Menyimpan Session Token & User Object, logika Logout/Initialize.
        -   `restaurantSlice`: Menyimpan **Filter State** (`filters`), `displayLimit` (pagination logic), dan `detailMenuCategory`.
        -   `cartSlice`: Menangani aksi Cart (Add/Update/Remove/Checkout) via `createAsyncThunk`. **Catatan Penting**: Menggunakan pola *Async Thunk + Refetch*, bukan pure optimistic update. Setiap kali aksi berhasil, `dispatch(fetchCart())` dipanggil untuk sinkronisasi ulang data terbaru dari server.

### UI Architecture
-   **Component Library**: Shadcn UI (berbasis Radix UI) di `src/components/ui`.
-   **Styling**: Tailwind CSS v4.
-   **Structure**:
    -   `components/layout`: `Header.tsx`, `Footer.tsx`.
    -   `components/providers`: `AuthProvider.tsx` (Session logic), `ReduxProvider`, `QueryProvider`.
    -   `components/shared`: `Logo.tsx`, `ShowMore.tsx`.

## 3. Detailed Data Flow

### A. Authentication & Session Persistence
1.  **Login/Register**: API call ke `/api/auth/*`.
2.  **Token Storage**: Disimpan di `localStorage` (Browser) dan Redux State (`auth.token`).
3.  **Initialization**: `AuthProvider.tsx` membaca token dari localStorage saat mount -> dispatch `initializeAuth` -> memicu `useGetProfile` untuk refresh data user terbaru -> update Redux `user`.
4.  **Protection**: Axios Interceptor (`src/services/api/axios.ts`) otomatis menyisipkan Header `Authorization: Bearer <token>` jika token tersedia.

### B. Restaurant Discovery (Filtering Logic)
1.  User mengubah filter di UI (Harga, Lokasi, Kategori).
2.  Redux `restaurantSlice` mencatat perubahan di `state.filters`.
3.  Component Restaurant List me-listen perubahan selector `selectRestaurantFilters`.
4.  React Query `useGetRestaurantsInfinite` mendeteksi perubahan parameter filter dan otomatis melakukan refetching ke API.

### C. Cart & Checkout (Server-Side Logic)
1.  **Add to Cart**:
    -   User klik "Add" -> Dispatch `addToCartApi` (Thunk).
    -   API `POST /api/cart` diproses.
    -   **On Success**: Thunk men-dispatch `fetchCart()` untuk mengambil state keranjang terbaru (total harga, items) yang dihitung ulang oleh server. Validasi stok dan harga sepenuhnya otoritas server.
2.  **Checkout**:
    -   Mengirim Payload ke `POST /api/order/checkout`.
    -   Jika sukses, Cart dikosongkan (refetch) dan user mendapat `transactionId`.

## 4. Site Map & Detailed Page Features

### 1. Homepage (`/`)
Landing page utama aplikasi yang fokus pada discovery.
- **Components**: `Hero`, `CategoryBar`, `RecommendedSection`.
- **Fitur**:
  - Banner promosi utama.
  - Quick Filter kategori makanan.
  - Menampilkan daftar restoran rekomendasi.
  - Navigasi utama (Header/Footer).

### 2. Authentication (`/login`)
Halaman terpadu untuk login dan registrasi menggunakan Tab UI.
- **Route**: `src/app/(auth)/login/page.tsx` (Meng-handle Login & Register via Tabs).
- **Fitur**:
  - **Sign In**: Form Login (Email, Password).
  - **Sign Up**: Form Registrasi (Name, Email, Phone, Password).
  - Toggling mode via Tab atau URL query param (`?tab=register`).

### 3. Restaurant Discovery (`/restaurants`)
Halaman pencarian dan eksplorasi restoran.
- **Components**: `FilterSidebar`, `RestaurantList`.
- **Fitur**:
  - **Sidebar Filter**: Filter berdasarkan Lokasi, Range Jarak (km), Harga Min/Max, Rating Minimal, dan Kategori.
  - **Infinite Save**: Integrasi Redux Filter + React Query Infinite Scroll.
  - **Restaurant Cards**: Menampilkan info singkat resto (Rating, Jarak, Harga).

### 4. Restaurant Detail (`/restaurants/[id]`)
Halaman detail satu restoran.
- **Components**: `RestoHero`, `MenuSection`, `ReviewSection`.
- **Fitur**:
  - **Info Resto**: Header dengan foto, rating, dan info lokasi.
  - **Menu List**: Daftar makanan/minuman yang bisa di-add to cart.
  - **Reviews**: Daftar ulasan user lain.
  - **Submission**: Bisa melihat ulasan yang berkaitan dengan resto ini.

### 5. Cart Management (`/cart`)
Halaman keranjang belanja sebelum checkout.
- **Fitur**:
  - **Grouped by Resto**: Item dikelompokkan berdasarkan restoran.
  - **Quantity Control**: Tambah/Kurang jumlah item (Server Sync).
  - **Remove Item**: Hapus item dari keranjang.
  - **Empty State**: Tampilan visual saat keranjang kosong dengan CTA ke halaman resto.

### 6. Checkout (`/checkout`)
Halaman finalisasi pesanan.
- **Validasi**: Redirect ke cart jika session checkout invalid.
- **Fitur**:
  - **Delivery Address**: Input/Edit alamat pengiriman (terintegrasi dengan data user).
  - **Payment Method**: Pilihan metode pembayaran.
  - **Order Summary**: Rincian biaya (Subtotal, Delivery Fee, Service Fee, Grand Total).
  - **Place Order**: Submit transaksi ke API.

### 7. User Profile (`/profile`)
Halaman profil pengguna.
- **Fitur**:
  - **View Info**: Menampilkan Nama, Email, No HP.
  - **Update Profile**: Tombol/Modal untuk mengedit Avatar dan data diri.

### 8. Order History (`/order-history`)
*Note: Layout path `src/app/(profile)/order-history/page.tsx`*
Halaman riwayat pesanan pengguna.
- **Fitur**:
  - **Status Filter**: Tab untuk filter status pesanan (All, Preparing, Delivered, etc.).
  - **Order Cards**: Kartu pesanan detail dengan status realtime.
  - **Review Integration**: Indikator apakah pesanan sudah direview.

## 5. API Integration Map (`src/services/api/endpoints.ts`)
Aplikasi terhubung ke `https://restaurant-be-400174736012.asia-southeast2.run.app` dengan mapping endpoints yang terpusat. Tidak ada hardcoded URL di komponen, semua via `endpoints.ts`.
