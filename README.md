# PC Logic - Computer & Security Solutions Website

## Project Overview

This is a Single Page Application (SPA) website developed for **PC Logic**, a computer and security solutions business based in the Philippines. The project was created as part of a website development initiative to establish their online presence and provide customers with an easy way to browse their products and learn about their services.

## Chosen Business

**PC Logic** is the trade name of **RET888 Technology Corp.**, a System and Security Solutions based company operating in the Philippines. They specialize in:

- Computer Products and their components and parts
- Security Solutions (CCTV systems, Access control systems)
- Maintenance and Support services
- Catering to clients all over the country

### Business Information:
- **Email:** pclogicbalibago@gmail.com
- **Phone:** 0917 749 8881
- **Facebook Page:** [https://www.facebook.com/pclogic.ph/](https://www.facebook.com/pclogic.ph/)

## Justification for choosing this business

PC Logic currently does not have a dedicated website. Their online presence is limited to their Facebook page, which restricts their ability to:

1. **Showcase Products Effectively** - Facebook is not optimized for browsing product catalogs with filtering and search capabilities
2. **Professional Brand Image** - A dedicated website establishes credibility and professionalism in the B2B and B2C markets
3. **Search Engine Visibility** - Without a website, potential customers cannot find them through Google searches
4. **Detailed Product Information** - Facebook posts are limited in how much technical detail can be presented
5. **Customer Experience** - A website provides better navigation, organization, and user experience compared to scrolling through social media posts
6. **24/7 Accessibility** - A website serves as an always-available product catalog and information resource

This website aims to solve these problems by providing a modern, responsive, and user-friendly platform for PC Logic to showcase their products and services.

---

## Technologies Used

- **React 19.2.3** - Latest version of React for building the user interface
- **React Router DOM 7.11.0** - Client-side routing for SPA functionality
- **React Bootstrap 2.10.10** - Bootstrap components for React
- **Bootswatch** - Bootstrap theme for consistent styling
- **Create React App** - Project setup and build configuration
- **Font Awesome** - Icon library for UI elements

---

## Project Routes

The application consists of the following routes:

### 1. **Home Page** (`/`)
The landing page that welcomes visitors to PC Logic.

**Features:**
- Hero banner with store front image and call-to-action
- Welcome message introducing PC Logic
- "About Us" button linking to company information
- Featured Products section displaying 4 highlighted products
- "View All Products" button for easy navigation to the full catalog
- Responsive design for mobile, tablet, and desktop viewing

---

### 2. **About Page** (`/about`)
Detailed information about PC Logic and their services.

**Features:**
- Company logo display
- Comprehensive company description
- Business specializations and services offered
- Contact information (email and phone)
- Direct link to Facebook page
- Professional card layout with responsive design

---

### 3. **Product Listing Page** (`/products`)
A comprehensive product catalog with advanced filtering and sorting capabilities.

**Features:**
- Search functionality (search by product name or category)
- Category filter (All, Storage, Peripherals, Components, etc.)
- Sort options:
  - Price: Low to High
  - Price: High to Low
  - Rating: High to Low
  - Reviews: High to Low
- Clear filters button
- Product count display
- Responsive grid layout (adjusts columns based on screen size)
- Product cards showing:
  - Product image
  - Product name
  - Star rating and review count
  - Price in Philippine Pesos (₱)
  - Out of stock badge (when applicable)
  - Clickable links to product details

---

### 4. **Product Detail Page** (`/product/:id`)
Individual product page with complete information and purchase options.

**Features:**
- Back button for easy navigation
- Large product image
- Product name and brand badge
- Category badge
- Star rating with review count
- Detailed product description
- Price in Philippine Pesos (₱)
- Stock availability indicator
- Quantity selector (if in stock)
- Add to Cart button with success notification
- Responsive layout (image on left, details on right for desktop; stacked on mobile)

---

## Reusable Components

The application follows React best practices by using reusable components:

### **Header Component** (`/components/Header.jsx`)
- Navigation bar with PC Logic branding
- Links to Home and Product Listing pages
- Responsive mobile menu (hamburger icon)
- Consistent across all pages

### **Footer Component** (`/components/Footer.jsx`)
- Company information
- Quick links (Home, Products, About)
- Social media links
- Copyright information
- Responsive layout

### **Product Component** (`/components/Product.jsx`)
- Reusable product card
- Displays product image, name, rating, and price
- Out of stock badge when applicable
- Clickable to navigate to product details
- Used in both Home and Product Listing pages

### **Rating Component** (`/components/Rating.jsx`)
- Star rating display
- Half-star support for decimal ratings
- Review count display
- Used in Product cards and Product Detail page

---

## Dummy Data

The application uses a `products.js` file containing dummy product data with proper naming conventions:

- Product IDs
- Product names
- Images
- Descriptions
- Brand information
- Category classification
- Prices (in Philippine Pesos)
- Stock quantities
- Ratings (1-5 stars)
- Number of reviews

All data follows consistent camelCase naming conventions for JavaScript objects.

---

## Features Implemented

✅ **Mobile Responsive Design** - Works seamlessly on phones, tablets, and desktops
✅ **Single Page Application (SPA)** - No page reloads, smooth navigation
✅ **Informative Landing Page** - Clear presentation of company information
✅ **Component Reusability** - Modular components used throughout the app
✅ **No Console Errors** - Clean code with no runtime errors or warnings (except vendor CSS)
✅ **Custom Dummy Data** - Realistic product information formatted properly

---

## Installation and Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Steps to Run Locally

1. **Clone the repository**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   
   A `.env` file is included in the project root with the following configuration:
   ```
   GENERATE_SOURCEMAP=false
   ```
   This disables source map generation to suppress vendor CSS warnings during development.

4. **Start the development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   - The application will automatically open at [http://localhost:3000](http://localhost:3000)

5. **Build for production**
   ```bash
   npm run build
   ```

---

## Project Structure

```
frontend/
├── public/
│   ├── images/          # Product images and assets
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Footer.jsx   # Footer component
│   │   ├── Header.jsx   # Navigation header
│   │   ├── Product.jsx  # Product card component
│   │   └── Rating.jsx   # Star rating component
│   ├── screens/
│   │   ├── About.jsx         # About page
│   │   ├── Home.jsx          # Landing page
│   │   ├── ProductDetail.jsx # Individual product page
│   │   └── ProductView.jsx   # Product listing page
│   ├── App.js           # Main app with routing
│   ├── products.js      # Dummy product data
│   ├── index.js         # App entry point
│   └── bootstrap.min.css     # Bootstrap styling
└── package.json
```

---

## Future Enhancements

Potential features for future development:
- Shopping cart functionality
- User authentication and accounts
- Order management system
- Payment integration
- Admin panel for product management
- Customer reviews and ratings
- Wishlist feature
- Live chat support

---

## Client Reference

**PC Logic** can be found on Facebook:
- [https://www.facebook.com/pclogic.ph/](https://www.facebook.com/pclogic.ph/)

This is currently their primary online presence where they post products and interact with customers.

---

## Contact

For questions about this project, please refer to the assignment submission or contact through the appropriate academic channels.

---

## License

This project was created for educational purposes as part of a web development course assignment.

---

**Developed with ❤️ for PC Logic - Your Trusted Computer & Security Solutions Partner**
