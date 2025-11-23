# LUXE Furniture - Modern Angular Website

A stunning, responsive furniture e-commerce website built with Angular, featuring a modern design with light/dark theme support and smooth animations.

## Features

✨ **Modern Design**
- Stunning gradients and glassmorphism effects
- Smooth animations and transitions
- Premium UI/UX with attention to detail

🎨 **Theme Support**
- Light and Dark mode toggle
- Persists user preference in localStorage
- Smooth theme transitions

📱 **Fully Responsive**
- Mobile-first design approach
- Optimized for all screen sizes
- Responsive navigation with mobile menu

🛍️ **E-Commerce Features**
- Product catalog with filtering
- Product cards with hover effects
- Shopping cart interface
- Newsletter subscription

## Tech Stack

- **Framework**: Angular 17
- **Styling**: SCSS with CSS Variables
- **Fonts**: Google Fonts (Inter, Playfair Display)
- **Animations**: CSS Animations & Angular Animations

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── navbar/          # Navigation with theme toggle
│   │   ├── hero/            # Hero section with animations
│   │   ├── product-card/    # Reusable product card
│   │   ├── product-list/    # Product grid with filtering
│   │   └── footer/          # Footer with newsletter
│   ├── services/
│   │   ├── theme.service.ts    # Theme management
│   │   └── product.service.ts  # Product data
│   └── models/
│       └── product.model.ts    # Product interface
├── assets/
│   ├── hero-furniture.jpg   # Hero image
│   └── products/            # Product images
└── styles.scss              # Global styles & theme variables
```

## Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```
   or
   ```bash
   ng serve
   ```

3. **Open Browser**
   Navigate to `http://localhost:4200`

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run unit tests
- `npm run watch` - Build and watch for changes

## Key Components

### Navbar
- Sticky navigation with scroll effects
- Theme toggle button (light/dark mode)
- Responsive mobile menu
- Shopping cart icon

### Hero Section
- Full-screen hero with gradient backgrounds
- Animated text and floating elements
- Call-to-action buttons
- Stats display

### Product Catalog
- Category filtering (All, Living Room, Dining, Bedroom, Office, Storage)
- Grid layout with responsive columns
- Animated product cards
- Hover effects with overlay

### Product Cards
- Image with zoom effect on hover
- Favorite/wishlist toggle
- Add to cart button
- Product rating display
- Price with gradient text

### Footer
- Company information with social links
- Quick navigation links
- Category links
- Newsletter subscription form

## Theme System

The website uses CSS custom properties for theming:

**Light Theme** (default)
- Clean, bright backgrounds
- Dark text for readability
- Subtle shadows

**Dark Theme**
- Deep, dark backgrounds
- Light text
- Enhanced contrast

Toggle between themes using the button in the navbar. The preference is saved in localStorage.

## Customization

### Colors
Edit the CSS variables in `src/styles.scss`:

```scss
:root {
  --primary: #2c3e50;
  --accent: #e67e22;
  --gradient-1: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  // ... more variables
}
```

### Products
Modify the products array in `src/app/services/product.service.ts` to add/remove products.

### Fonts
Change fonts in `src/index.html` (Google Fonts) and update font-family in `src/styles.scss`.

## Performance Features

- Lazy loading images
- Optimized animations with GPU acceleration
- CSS containment for better rendering
- Modular architecture for code splitting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] Product detail pages
- [ ] Shopping cart functionality
- [ ] User authentication
- [ ] Checkout process
- [ ] Backend integration
- [ ] Product search
- [ ] Wishlist feature
- [ ] Order history

## Credits

- Design & Development: AI Assistant
- Generated Images: AI Image Generation
- Fonts: Google Fonts
- Icons: Custom SVG icons

## License

MIT License - Feel free to use this project for learning or commercial purposes.

---

**Enjoy building with LUXE Furniture!** 🪑✨
