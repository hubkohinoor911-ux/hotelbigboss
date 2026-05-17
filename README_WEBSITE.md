# Hotel Big Boss - Luxury Accommodation Website

A modern, responsive hotel booking website for Hotel Big Boss, a luxury accommodation in Samastipur, Bihar.

## 📋 Features

### Core Features
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Hotel Information** - Complete property details, amenities, and location information
- **Room Showcase** - Display of 3 room types with pricing and amenities
  - Deluxe Room (144 sq.ft)
  - Executive Room (288 sq.ft)
  - Premium Room (360 sq.ft)
- **Booking System** - Simple and intuitive booking form
- **Guest Reviews** - Display of 46+ guest ratings with review summaries
- **Location Map** - Transportation details and nearby attractions
- **Amenities Display** - 8 major amenities with icons
- **Property Rules** - Clear display of house rules and policies

### Interactive Features
- Smooth navigation with active section highlighting
- Search and filter functionality for booking dates
- Form validation for booking submissions
- Smooth scroll animations
- Hover effects on cards and buttons
- Mobile-friendly hamburger menu ready

## 📁 File Structure

```
hotelbigboss/
├── index.html       # Main HTML file with all content
├── styles.css       # Complete CSS styling
├── script.js        # JavaScript for interactivity
└── README.md        # This file
```

## 🚀 Getting Started

### Option 1: Open in Browser Directly
Simply open `index.html` in your web browser:
```bash
open index.html
# or
firefox index.html
# or
chrome index.html
```

### Option 2: Using Python Server (Recommended)
```bash
# Python 3
python -m http.server 8000

# Then open: http://localhost:8000
```

### Option 3: Using Node.js
```bash
# Install http-server globally (if not already installed)
npm install -g http-server

# Run from project directory
http-server

# Then open: http://localhost:8080
```

## 🎨 Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #d4a574;      /* Gold/Brown */
    --secondary-color: #1a1a1a;    /* Dark Black */
    --accent-color: #f4b183;       /* Light Brown */
    --text-color: #333;             /* Dark Gray */
    --light-bg: #f9f7f4;           /* Cream */
}
```

### Content
- **Hotel Name**: Edit in `index.html` navbar and footer
- **Room Details**: Modify room cards in the rooms section
- **Amenities**: Update amenity items with different icons
- **Reviews**: Add/remove review cards as needed
- **Contact Info**: Update in footer section

### Pricing
Update prices in the room cards within the pricing sections.

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🔧 JavaScript Functions

```javascript
// Main functions available:
scrollToBooking()           // Scroll to booking section
updateSearch()              // Handle search form submission
filterReviews(type)         // Filter reviews by rating
calculateTotal()            // Calculate stay duration
formatCurrency(amount)      // Format Indian Rupees
loadMoreReviews()           // Load additional reviews
```

## 📊 Content Sections

1. **Navigation** - Sticky navbar with links
2. **Hero Section** - Welcome banner
3. **Booking Section** - Search form for dates and guests
4. **About** - Property overview with ratings
5. **Rooms** - Room types with pricing and amenities
6. **Amenities** - 8 key facilities
7. **Location** - Address and transportation info
8. **Reviews** - Guest ratings and testimonials
9. **Rules** - Property policies
10. **Booking Modal** - Complete booking form
11. **Footer** - Links and contact info

## 🎯 Key Information Included

- **Rating**: 3.9/5 (Very Good) - 46 ratings
- **Location**: Samastipur, Bihar - 2.2 km from railway station
- **Address**: AT BHOLA TALKIES GUMTI, TAJPUR ROAD
- **Room Types**: 3 categories with varying sizes
- **Pricing**: Transparent pricing with taxes and fees
- **Amenities**: Restaurant, Butler Service, WiFi, Power Backup, etc.
- **Policies**: Check-in/out times, guest restrictions, payment options

## 🔐 Features Ready for Enhancement

The website is designed with future enhancements in mind:
- Backend integration for real booking system
- Database for guest management
- Payment gateway integration
- Admin panel for content management
- Email notifications
- SMS alerts
- Photo gallery with lightbox
- Video tour integration

## 🌐 Browser Compatibility

- Chrome/Chromium - Full support
- Firefox - Full support
- Safari - Full support
- Edge - Full support
- IE 11 - Partial support (some CSS3 features)

## 📝 SEO Optimization

The website includes:
- Semantic HTML structure
- Meta tags for descriptions
- Proper heading hierarchy
- Alt text ready for images
- Mobile viewport configuration

## 📞 Contact & Support

For modifications or features:
- Edit HTML content directly in `index.html`
- Modify styling in `styles.css`
- Update functionality in `script.js`
- Customize colors using CSS variables

## 📄 License

This website template is ready for commercial use.

## 🎉 Notes

- All pricing is in Indian Rupees (₹)
- Website is fully responsive and mobile-friendly
- Smooth animations enhance user experience
- Color scheme follows modern luxury hotel design
- Easy to maintain and update

---

**Hotel Big Boss**  
Luxury Accommodation in Samastipur  
Book your stay today!
