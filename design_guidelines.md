# Design Guidelines: Flower E-Commerce Platform

## Design Approach

**Reference-Based Approach**: Drawing inspiration from premium flower delivery services (Bloom & Wild, The Bouqs) and modern e-commerce platforms (Shopify, Etsy) to create an emotionally engaging, conversion-optimized experience.

**Core Principle**: Elegant, nature-inspired aesthetic that showcases flower beauty while maintaining clean, intuitive shopping flows.

---

## Typography

**Font Families** (Google Fonts):
- **Headings**: "Playfair Display" (serif, elegant) - weights 400, 600, 700
- **Body**: "Inter" (sans-serif, clean) - weights 400, 500, 600
- **Accents**: "Playfair Display Italic" for special callouts

**Hierarchy**:
- Hero Headlines: 4xl-6xl, Playfair Display Bold
- Section Headers: 3xl-4xl, Playfair Display Semibold
- Product Titles: xl-2xl, Playfair Display
- Body Text: base-lg, Inter Regular
- UI Elements: sm-base, Inter Medium
- Price Tags: lg-xl, Inter Semibold

---

## Layout System

**Spacing Units**: Tailwind units of **4, 6, 8, 12, 16, 20, 24** (e.g., p-4, gap-8, my-12)

**Containers**:
- Page wrapper: max-w-7xl mx-auto px-6
- Product grid: max-w-6xl
- Admin panels: max-w-5xl
- Forms: max-w-md

**Grid Systems**:
- Product catalog: grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4
- Featured collections: grid-cols-1 lg:grid-cols-2
- Admin table: full-width responsive tables

---

## Component Library

### Navigation
**Header**: Sticky top navigation with logo (left), search bar (center), icons for cart/account/Telegram status (right). Height h-16 with subtle bottom border.

### Hero Section
Full-width hero (80vh) with large, professional flower photography. Centered content with headline, subtitle, and primary CTA. Use backdrop-blur on text overlay for readability.

### Product Cards
- Card design: Rounded corners (rounded-xl), subtle shadow (shadow-md hover:shadow-xl)
- Image: Aspect ratio 3:4, object-cover
- Content padding: p-6
- Layout: Image top, title, price, quick add button
- Hover state: Lift effect (transform scale-105 transition)

### Shopping Cart
Slide-in panel from right side, overlay with backdrop. Cart items list with thumbnail, title, quantity controls, price. Sticky footer with subtotal and checkout button.

### Admin Panel
**Sidebar Layout**: Left sidebar (w-64) with navigation, main content area (flex-1)
- Dashboard cards with stats (grid-cols-1 md:grid-cols-3)
- Product management table with inline edit/delete actions
- Add product form with image upload dropzone
- Modern form styling: Input fields with labels floating on focus

### Forms
- Input fields: Rounded (rounded-lg), border (border-2), padding (px-4 py-3)
- Focus state: Ring effect (ring-2 ring-offset-2)
- Email validation: Real-time feedback with green checkmark or red error
- Telegram connect: Button with Telegram icon, status indicator when connected
- Submit buttons: Full width on mobile, auto width on desktop

### Authentication
Modal-based login/register with tabs. Telegram login option prominently displayed alongside email/password. Email validation indicator visible during input.

### Category Navigation
Horizontal scrollable pills on mobile, full menu on desktop. Icons from Heroicons alongside category names.

### Footer
Multi-column layout (grid-cols-1 md:grid-cols-4): About, Categories, Customer Service, Newsletter signup with email validation. Social icons and Telegram channel link.

---

## Images

**Required Images**:
1. **Hero**: Large, stunning bouquet arrangement (professional photography, bright natural lighting) - full-width, 80vh
2. **Product Images**: Individual flower arrangements and bouquets - 3:4 ratio, high-quality, white/neutral backgrounds
3. **Category Thumbnails**: Representative images for roses, tulips, mixed bouquets, etc.
4. **About Section**: Florist at work or flower farm imagery (optional secondary section)

**Image Treatment**: All images should be bright, fresh, with natural colors. Product images require consistent white/cream backgrounds for catalog unity.

---

## Page Structure

### Public Store (5-6 Sections):
1. **Hero** (80vh): Striking floral imagery, main headline, CTA
2. **Featured Categories** (2-column grid): Quick navigation to popular flower types
3. **Best Sellers** (4-column product grid): Top products with add-to-cart
4. **Seasonal Collection**: Highlighted section with large imagery and product cards
5. **Testimonials**: 3-column cards with customer reviews
6. **Footer**: Comprehensive with newsletter and Telegram subscription

### Product Detail Page:
Large image gallery (left 60%), product info (right 40%), description below, related products at bottom.

### Admin Dashboard:
Sidebar + main content area. Dashboard overview with order stats, recent orders table, quick actions. Separate pages for product management, orders, customers.

---

## Interactions

**Minimal Animations**:
- Button hover: Subtle scale (scale-105)
- Card hover: Shadow elevation
- Cart slide-in: Smooth translate-x
- Form validation: Fade-in error/success messages
- No auto-playing carousels or scroll-triggered animations

**Telegram Integration UI**:
- Connect button in account settings
- Status badge in header when connected
- Success modal upon connection
- Order notifications sent indicator

This design creates a premium, trustworthy flower shopping experience that balances beauty with functionality.