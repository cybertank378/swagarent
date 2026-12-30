# Design System & UI Architecture (`DESIGN.md`) — SwagaRent

Dokumen ini mendefinisikan arsitektur antarmuka dan struktur direktori target untuk proyek **SwagaRent**, yang menggabungkan *Clean / Hexagonal Architecture* pada sisi bisnis (`src/modules/`, `src/core/`) dengan *Atomic Design* pada sisi antarmuka (`src/sections/`, `src/shared-ui/`).

---

## 1. Struktur Direktori Target

```text
├── prisma/
│   ├── migrations/
│   │   ├── 20260506193350_init/
│   │   │   └── migration.sql
│   │   ├── 20260507151642_add_security_entity/
│   │   │   └── migration.sql
│   │   └── migration_lock.toml
│   ├── seed/
│   │   ├── data/
│   │   │   └── vehicle.json               # Master data kendaraan
│   │   ├── lib/
│   │   │   ├── faker.ts
│   │   │   ├── logger.ts
│   │   │   ├── password.ts
│   │   │   ├── prisma.ts
│   │   │   └── readCsv.ts
│   │   ├── logs/
│   │   └── seeders/
│   │       ├── reset.seed.ts
│   │       └── vehicle.seed.ts
│   ├── schema.prisma
│   └── seed.ts
├── src/
│   ├── app/
│   │   ├── (protected)/                   # Route yang membutuhkan autentikasi
│   │   │   ├── dashboard/
│   │   │   │   ├── <module>/              # vehicle, users, bookings, dll.
│   │   │   │   │   ├── [id]/
│   │   │   │   │   │   ├── edit/page.tsx
│   │   │   │   │   │   └── page.tsx
│   │   │   │   │   ├── create/page.tsx
│   │   │   │   │   └── page.tsx
│   │   │   │   ├── components/            # Komponen dashboard per role
│   │   │   │   │   ├── AdminDashboard.tsx
│   │   │   │   │   └── CustomerDashboard.tsx
│   │   │   │   └── page.tsx
│   │   │   └── layout.tsx                 # Menggunakan AppLayout dari src/shared-ui/layout/
│   │   ├── (public)/                      # Route publik & auth flow
│   │   │   ├── contact/page.tsx
│   │   │   ├── destination/page.tsx
│   │   │   ├── vehicle/
│   │   │   │   ├── [slug]/page.tsx
│   │   │   │   └── page.tsx
│   │   │   ├── login/page.tsx
│   │   │   ├── register/page.tsx
│   │   │   ├── verify-email/page.tsx
│   │   │   ├── forgot-password/page.tsx
│   │   │   ├── reset-password/page.tsx
│   │   │   ├── change-password/page.tsx
│   │   │   └── layout.tsx
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── current-user/route.ts
│   │   │   │   ├── forgot-password/route.ts
│   │   │   │   ├── login/route.ts
│   │   │   │   ├── logout/route.ts
│   │   │   │   ├── refresh-token/route.ts
│   │   │   │   ├── register/route.ts
│   │   │   │   ├── reset-password/route.ts
│   │   │   │   ├── revoke-session/route.ts
│   │   │   │   ├── verify-email/route.ts
│   │   │   │   └── _factory.ts
│   │   │   ├── files/
│   │   │   │   └── [documentId]/route.ts  # Private file streaming + RBAC
│   │   │   ├── public/
│   │   │   │   ├── dashboard/route.ts
│   │   │   │   ├── vehicles/route.ts
│   │   │   │   └── _factory.ts
│   │   │   └── vehicle/
│   │   │       ├── [id]/
│   │   │       │   ├── restore/route.ts
│   │   │       │   └── route.ts
│   │   │       ├── excluded/route.ts
│   │   │       ├── faq/route.ts
│   │   │       ├── featured/route.ts
│   │   │       ├── gallery/route.ts
│   │   │       ├── slug/[slug]/route.ts
│   │   │       ├── status/route.ts
│   │   │       ├── term/route.ts
│   │   │       ├── upload-banner/route.ts
│   │   │       ├── upload-gallery/route.ts
│   │   │       ├── summary/route.ts
│   │   │       ├── _factory.ts
│   │   │       └── route.ts
│   │   ├── favicon.ico
│   │   ├── layout.tsx
│   │   ├── manifest.ts
│   │   ├── opengraph-image.tsx
│   │   ├── robots.ts
│   │   ├── sitemap.ts
│   │   ├── twitter-image.tsx
│   │   └── page.tsx                       # Landing Page SwagaRent
│   ├── core/                              # Fondasi Clean / Hexagonal Architecture
│   ├── libs/                              # Integrasi pihak ketiga & utilitas global
│   ├── modules/                           # Feature Modules (auth, vehicle)
│   ├── sections/                          # Feature UI (Atomic Design)
│   ├── security/                          # RBAC, Policy Engine, & Audit
│   ├── shared/                            # Shared client utilities, storage & API client
│   ├── shared-ui/                         # Design System / Reusable UI Primitives & Layouts
│   ├── styles/
│   │   ├── carousel.css
│   │   └── globals.css
│   └── proxy.ts
```

---

## 2. Arsitektur UI & Pembagian Layer

### A. Design System / UI Primitives (`src/shared-ui/`)

Seluruh komponen desain dasar yang agnostik terhadap domain bisnis ditempatkan di sini:

* **`src/shared-ui/components/`** — Elemen dasar lintas fitur (`BackToTop.tsx`, `Button.tsx`, `Card.tsx`, `Checkbox.tsx`, `Container.tsx`, `CustomToast.tsx`, `Icons.tsx`, `MobileMenu.tsx`, `SkeletonCard.tsx`, `TextAreaField.tsx`, `TextField.tsx`, `WhatsAppFloatingButton.tsx`).
* **`src/shared-ui/components/Form/`** — Komponen pembentuk formulir (`FormControl.tsx`, `FormError.tsx`, `FormHelperText.tsx`, `FormLabel.tsx`).
* **`src/shared-ui/components/Grid/`** — Utilitas tata letak grid otomatis (`AutoFormGrid`, dll.).
* **`src/shared-ui/layout/`** — Kerangka layout aplikasi:
  * **`front/`** — `Header.tsx`, `Footer.tsx`, dan `Layout.tsx` untuk halaman publik di `src/app/(public)/`.
  * **`sidebar/RecursiveSidebarItem.tsx`** — Item navigasi sidebar dinamis berbasis RBAC (`src/security/sidebar/getSidebarMenu.ts`).
  * **`AppLayout.tsx`**, **`AppSidebar.tsx`**, **`AppTopbar.tsx`** — Shell utama dashboard untuk `src/app/(protected)/`.

### B. Feature UI — Atomic Design (`src/sections/<domain>/`)

Setiap domain fitur wajib mengikuti penamaan folder Atomic Design yang seragam: `atoms/`, `molecules/`, `organisms/`, dan `pages/`.

| Domain | `atoms/` | `molecules/` | `organisms/` | `pages/` |
| :--- | :--- | :--- | :--- | :--- |
| **`landing/`** | `Carousel`, `Heading`, `Input`, `VehicleCard`, `VehicleCardGrid`, `VehicleSearchBar` | `AdvantagesSection`, `BookingSection`, `BrandSection`, `ContactSection`, `DestinationSections`, `HeroSection`, `NewsletterSection`, `ServicesSection`, `TestimonialsSection`, `VehicleSection` | `Landing.tsx` | `LandingPage.tsx` |
| **`vehicle/`** | `Button`, `Card`, `Info`, `InputBox`, `Title` | `Excluded`, `FAQ`, `ImageBanner`, `InfoGroup`, `Overview`, `Terms`, `VehicleSearchForm` | `VehicleBanner`, `VehicleDetailContent`, `VehicleList` | `VehicleDetailPage.tsx`, `VehiclePage.tsx` |
| **`destination/`** | `Button` | — | `DestinationBanner`, `DestinationList` | `DestinationPages.tsx` |
| **`contact/`** | `Icons`, `InputField`, `Label` | `ContactCard`, `ContactForm` | `ContactSection`, `HeaderBanner`, `Location` | `ContactPage.tsx` |

> **Aturan Integrasi Data:** Komponen di `src/sections/` tidak memanggil `fetch` atau `axios` secara langsung. Gunakan *presentation hooks* dari `src/modules/<module>/presentation/hooks/` (seperti `useVehicleApi.ts`, `useAuthApi.ts`) yang berjalan di atas HTTP client `src/shared/lib/api/`.

### C. Shared Client Utilities (`src/shared/`)

* **`src/shared/constants/routes.ts`** — Konstanta routing terpusat.
* **`src/shared/helpers/renderSelectOptions.tsx`** — Helper rendering opsi select/dropdown.
* **`src/shared/storage/`** — Abstraksi layanan upload/delete file (`LocalStorageService`, `UploadFileUseCase`, `DeleteFileUseCase`).
* **`src/shared/lib/api/`** — HTTP client terpusat (`api.types`, `apiAbort`, `apiCsrf`, `apiQueue`, `apiRefresh`, `apiRequest`, `createApiExecutor`, `unwrapApiResponse`).

---

## 3. Pemetaan Route & Layout (`src/app/`)

| Area Route | Layout | Keterangan |
| :--- | :--- | :--- |
| **`src/app/page.tsx`** | `src/app/layout.tsx` | Landing Page SwagaRent. |
| **`src/app/(public)/`** | `src/app/(public)/layout.tsx` | Halaman publik (`/vehicle`, `/destination`, `/contact`) dan alur autentikasi (`/login`, `/register`, dll.). |
| **`src/app/(protected)/dashboard/`** | `src/app/(protected)/layout.tsx` | Dashboard terproteksi menggunakan `AppLayout`, `AppSidebar`, dan `AppTopbar`. |

---

## 4. Konvensi Styling & Optimasi Aset

* **Stylesheet Global:** `src/styles/globals.css` dan `src/styles/carousel.css`.
* **Optimasi Aset Statis (`public/assets/images/`):** Konversi gambar berukuran besar ke format `.webp` untuk meningkatkan performa *Largest Contentful Paint (LCP)*:
  * `background/bg-car-hero2.jpg` (\~5.76 MB)
  * `headers/paket-wisata.png` (\~3.09 MB)
  * `background/bg-services.png` (\~2.67 MB)
  * `cars/mobile2.png` (\~1.08 MB)
  * Logo brand di `public/assets/logo/` sebagian besar sudah `.webp` (tersisa `logo.png` dan `logo-footer.png`).

---

## 5. Checklist Migrasi dari Struktur Lama

* \[ \] Pindahkan `prisma/data/` dan `prisma/seeders/` ke `prisma/seed/data/` dan `prisma/seed/seeders/`.
* \[ \] Pindahkan `src/shared/component/*` ke `src/shared-ui/components/*`.
* \[ \] Pindahkan `src/shared/ui/layout/front/*` ke `src/shared-ui/layout/front/*`.
* \[ \] Seragamkan `src/sections/*/atomic/` → `atoms/` dan `src/sections/contact/organism/` → `organisms/`.
* \[ \] Seragamkan folder modul di `src/modules/<module>/` ke bentuk jamak (`usecases/`, `builders/`, `entities/`, `mappers/`).
* \[ \] Tambahkan layer baru: `src/app/(protected)/`, `src/security/`, `src/shared/lib/api/`, dan `src/proxy.ts`.