# Motorcycle Shop Website

A fully functional motorcycle selling website with a black, white, and blue color scheme featuring motorcycles from the Philippines.

## Features

- **Homepage**: Lists motorcycles with prices in PHP
- **Sorting**: By price, brand, and engine size
- **Filtering**: By brand and price range
- **Shopping Cart**: Add/remove items with quantity management
- **Checkout Page**: Complete order form with validation
- **About Page**: Company information and team details
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Loading Effects**: Smooth animations and transitions

## Quick Setup Options

### Option 1: Python HTTP Server (Easiest)
```bash
# Extract the files
tar -xzf motorcycle-shop-package.tar.gz
cd motorcycle-shop

# Start server (Python 3)
python -m http.server 8000

# Or Python 2
python -m SimpleHTTPServer 8000

# Visit: http://localhost:8000
```

### Option 2: Node.js HTTP Server
```bash
# Install http-server globally
npm install -g http-server

# Extract and navigate
tar -xzf motorcycle-shop-package.tar.gz
cd motorcycle-shop

# Start server
http-server -p 8000

# Visit: http://localhost:8000
```

### Option 3: XAMPP/WAMP/MAMP
```bash
# Extract files to your web server directory
# XAMPP: htdocs/motorcycle-shop/
# WAMP: www/motorcycle-shop/
# MAMP: htdocs/motorcycle-shop/

# Visit: http://localhost/motorcycle-shop/
```

### Option 4: Live Server (VS Code)
1. Install "Live Server" extension in VS Code
2. Extract files to a folder
3. Open folder in VS Code
4. Right-click on `index.html` → "Open with Live Server"

## File Structure
```
motorcycle-shop/
├── index.html          # Homepage
├── about.html          # About page
├── checkout.html       # Checkout page
├── styles.css          # Custom CSS styles
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Custom animations and responsive design
- **Tailwind CSS**: Utility-first CSS framework (CDN)
- **JavaScript**: Vanilla JS for functionality
- **Font Awesome**: Icons (CDN)

## Sample Data

The website includes sample motorcycle data from popular Philippine brands:
- Honda (CB150R, PCX 160, Click 125i, etc.)
- Yamaha (YZF-R15, NMAX 155, Mio Gear, etc.)
- Suzuki (GSX-R150, Address 110, etc.)
- Kawasaki (Ninja 400, Rouser NS160, etc.)

## Customization

### Adding New Motorcycles
Edit `script.js` and modify the `motorcycles` array:
```javascript
const motorcycles = [
    {
        id: 1,
        name: "Your Motorcycle",
        brand: "Brand Name",
        price: 150000,
        engine: "150cc",
        image: "path/to/image.jpg",
        specs: {
            type: "Sport",
            fuel: "Gasoline",
            transmission: "Manual"
        }
    }
    // Add more motorcycles...
];
```

### Changing Colors
The color scheme uses:
- **Primary**: Blue (#2563eb)
- **Secondary**: Black (#000000)
- **Accent**: White (#ffffff)
- **Gray tones**: For text and backgrounds

Modify colors in `styles.css` or update Tailwind classes in HTML files.

### Adding Payment Integration
To add real payment processing:
1. Choose a payment provider (Stripe, PayPal, etc.)
2. Add their SDK to `checkout.html`
3. Modify the checkout form in `script.js`
4. Add server-side processing (PHP, Node.js, etc.)

## Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## Live Demo

Current live version: http://4.227.201.12/motorcycle-shop/

## Support

For issues or questions, check the code comments in each file for detailed explanations of functionality.

## License

Free to use and modify for personal and commercial projects.
