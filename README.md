# Harry Potter Character Cards

An interactive webpage displaying Harry Potter character cards with detailed information popups. Built with vanilla JavaScript, modern CSS, and comprehensive accessibility features.

## ✨ Features

- **Interactive Character Cards**: 8 main Harry Potter characters with hover effects
- **Detailed Popups**: Click any card to view character details (house, role, description, traits)
- **Fully Responsive**: Adapts to mobile (1 column), tablet (2-3 columns), and desktop (4 columns)
- **Keyboard Accessible**: Complete keyboard navigation with focus management
- **Screen Reader Support**: WCAG 2.1 AA compliant with ARIA labels and roles
- **Smooth Animations**: GPU-accelerated animations with reduced-motion support
- **Performance Optimized**: Lazy loading, efficient rendering, and fast load times
- **Property-Based Testing**: Comprehensive test coverage with correctness guarantees

## 🚀 Quick Start

### View the Application

Simply open `index.html` in a modern web browser (Chrome 90+, Firefox 88+, Safari 14+, Edge 90+).

Or use a local server:
```bash
npx serve .
```

Then visit `http://localhost:3000`

## 🧪 Testing

### Prerequisites

- Node.js (v18 or higher)
- npm (comes with Node.js)

### Install Dependencies

```bash
npm install
```

### Run Tests

Run all tests once:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Run tests with UI:
```bash
npm run test:ui
```

### Test Coverage

- **Property-Based Tests**: 5 test files covering all correctness properties
- **Integration Tests**: 3 test files validating complete user flows
- **Manual Testing**: Comprehensive checklist in `tests/MANUAL_TESTING_CHECKLIST.md`

## 📁 Project Structure

```
hp-character-cards/
├── index.html                      # Main HTML file
├── css/                            # Stylesheets
│   ├── reset.css                   # CSS reset
│   ├── variables.css               # CSS custom properties
│   ├── layout.css                  # Responsive grid layout
│   ├── components.css              # Component styles
│   └── animations.css              # Animations with reduced-motion
├── js/                             # JavaScript modules
│   ├── data.js                     # Character data and validation
│   ├── CardRenderer.js             # Card rendering component
│   ├── PopupManager.js             # Popup lifecycle management
│   ├── EventHandler.js             # Event handling and coordination
│   ├── AccessibilityManager.js     # Focus management and ARIA
│   └── main.js                     # Application entry point
├── images/                         # Character images
│   └── characters/                 # 8 character images
├── tests/                          # Test files
│   ├── properties/                 # Property-based tests
│   ├── integration/                # Integration tests
│   ├── test-utils.js               # Test utilities
│   ├── README.md                   # Test documentation
│   ├── SETUP.md                    # Test setup guide
│   ├── MANUAL_TESTING_CHECKLIST.md # Manual testing guide
│   ├── BROWSER_COMPATIBILITY.md    # Browser support info
│   └── INTEGRATION_SUMMARY.md      # Integration summary
├── package.json                    # Dependencies and scripts
├── vitest.config.js                # Test configuration
├── verify-integration.js           # Integration verification script
├── DEPLOYMENT_READINESS.md         # Deployment checklist
└── README.md                       # This file
```

## 🎯 User Guide

### Viewing Characters

1. **Browse Cards**: Scroll through the character cards displayed in a responsive grid
2. **Hover Effect**: Hover over a card to see visual feedback
3. **Open Details**: Click a card to open a popup with full character information
4. **Close Popup**: Close the popup by:
   - Clicking the X button
   - Pressing the Escape key
   - Clicking outside the popup

### Keyboard Navigation

- **Tab**: Move focus between cards
- **Enter/Space**: Open popup for focused card
- **Escape**: Close open popup
- **Tab (in popup)**: Cycle through popup elements
- **Shift+Tab**: Move focus backwards

### Mobile Usage

- **Tap**: Tap any card to view details
- **Swipe**: Scroll through cards
- **Tap Outside**: Close popup by tapping the overlay

## ♿ Accessibility

This application follows WCAG 2.1 AA guidelines:

- **Keyboard Navigation**: All features accessible via keyboard
- **Screen Reader Support**: Proper ARIA labels, roles, and live regions
- **Focus Management**: Focus trap in popup, restoration on close
- **Visual Indicators**: Clear focus outlines and hover states
- **Reduced Motion**: Respects `prefers-reduced-motion` setting
- **Semantic HTML**: Proper heading structure and landmarks
- **Color Contrast**: Meets 4.5:1 contrast ratio requirements

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

See `tests/BROWSER_COMPATIBILITY.md` for detailed compatibility information.

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (1 column)
- **Tablet**: 768px - 1024px (2-3 columns)
- **Desktop**: > 1024px (4 columns)

## 🔧 Development

### Adding New Characters

Edit `js/data.js` and add a new character object:

```javascript
{
  id: "character-name",
  name: "Character Name",
  house: "Gryffindor", // or Slytherin, Ravenclaw, Hufflepuff
  role: "Character Role",
  image: "images/characters/character-name.jpg",
  description: "Character description...",
  traits: ["Trait 1", "Trait 2", "Trait 3"]
}
```

Add the character's image to `images/characters/`.

### Modifying Styles

- **Colors**: Edit `css/variables.css`
- **Layout**: Edit `css/layout.css`
- **Components**: Edit `css/components.css`
- **Animations**: Edit `css/animations.css`

### Running Integration Verification

```bash
node verify-integration.js
```

This checks that all required files exist and contain expected content.

## 📚 Documentation

- **Test Documentation**: `tests/README.md`
- **Test Setup**: `tests/SETUP.md`
- **Manual Testing**: `tests/MANUAL_TESTING_CHECKLIST.md`
- **Browser Compatibility**: `tests/BROWSER_COMPATIBILITY.md`
- **Integration Summary**: `tests/INTEGRATION_SUMMARY.md`
- **Deployment Guide**: `DEPLOYMENT_READINESS.md`
- **Error Handling**: `ERROR_HANDLING_SUMMARY.md`

## 🚢 Deployment

See `DEPLOYMENT_READINESS.md` for a complete deployment checklist and instructions.

### Quick Deploy Options

**Netlify**: Drag and drop the project folder
**Vercel**: Connect GitHub repo for automatic deployments
**GitHub Pages**: Push to `gh-pages` branch
**Static Hosting**: Upload all files to any web server

## 🧪 Testing Philosophy

This project uses property-based testing to ensure correctness:

- **Properties**: Universal rules that should hold for all inputs
- **Examples**: Specific test cases for edge cases
- **Integration**: End-to-end user flow validation

Each correctness property from the design document has a corresponding property-based test.

## 📄 License

This project is for educational purposes.

## 🙏 Acknowledgments

- Harry Potter characters and universe created by J.K. Rowling
- Character images sourced from [appropriate source]
- Built with modern web standards and best practices

## 📞 Support

For issues or questions:
- Review the documentation in the `tests/` directory
- Check `ERROR_HANDLING_SUMMARY.md` for common issues
- Refer to `tests/MANUAL_TESTING_CHECKLIST.md` for verification steps

---

**Status**: ✅ Integration Complete - Ready for Testing

**Version**: 1.0.0
