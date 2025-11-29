# Design Document

## Overview

The Harry Potter Character Cards webpage is a single-page web application that displays interactive character cards in a responsive grid layout. When users interact with a card, a modal popup displays detailed character information. The application emphasizes accessibility, performance, and maintainability through semantic HTML, modern CSS (Grid/Flexbox), and vanilla JavaScript with a modular architecture.

The application will be built as a static webpage with no backend dependencies, making it easy to deploy and maintain. Character data will be stored in a JavaScript data structure, allowing for easy updates without code changes.

## Architecture

### High-Level Architecture

The application follows a component-based architecture with clear separation of concerns:

```
┌─────────────────────────────────────────┐
│         Presentation Layer              │
│  (HTML Structure + CSS Styling)         │
└─────────────────────────────────────────┘
                  ↕
┌─────────────────────────────────────────┐
│         Application Layer               │
│  - CardRenderer                         │
│  - PopupManager                         │
│  - EventHandler                         │
│  - AccessibilityManager                 │
└─────────────────────────────────────────┘
                  ↕
┌─────────────────────────────────────────┐
│           Data Layer                    │
│  (Character Data Structure)             │
└─────────────────────────────────────────┘
```

### Technology Stack

- **HTML5**: Semantic markup for structure
- **CSS3**: Grid, Flexbox, CSS Custom Properties, and animations
- **Vanilla JavaScript (ES6+)**: No framework dependencies for simplicity and performance
- **No build tools required**: Direct browser execution for easy deployment

## Components and Interfaces

### 1. Character Data Structure

```javascript
interface Character {
  id: string;
  name: string;
  house: string;
  role: string;
  image: string;
  description: string;
  traits: string[];
}
```

The character data will be stored as an array of Character objects in a separate `data.js` file.

### 2. CardRenderer Component

**Responsibility**: Renders character cards to the DOM

**Interface**:
```javascript
class CardRenderer {
  constructor(containerElement)
  renderCards(characters: Character[]): void
  createCardElement(character: Character): HTMLElement
}
```

**Key Methods**:
- `renderCards()`: Iterates through character data and creates card elements
- `createCardElement()`: Creates a single card DOM element with proper structure and attributes

### 3. PopupManager Component

**Responsibility**: Manages popup lifecycle (open, close, content rendering)

**Interface**:
```javascript
class PopupManager {
  constructor()
  open(character: Character): void
  close(): void
  isOpen(): boolean
  renderContent(character: Character): void
}
```

**Key Methods**:
- `open()`: Opens popup with character data, manages focus trap
- `close()`: Closes popup, restores focus to trigger element
- `renderContent()`: Populates popup with character information

### 4. EventHandler Component

**Responsibility**: Manages all user interactions

**Interface**:
```javascript
class EventHandler {
  constructor(popupManager: PopupManager)
  attachCardListeners(cardElements: HTMLElement[]): void
  attachPopupListeners(): void
  attachKeyboardListeners(): void
}
```

**Key Methods**:
- `attachCardListeners()`: Adds click/keyboard handlers to cards
- `attachPopupListeners()`: Adds close button, overlay, and escape key handlers
- `attachKeyboardListeners()`: Manages keyboard navigation and focus management

### 5. AccessibilityManager Component

**Responsibility**: Ensures WCAG 2.1 AA compliance

**Interface**:
```javascript
class AccessibilityManager {
  trapFocus(element: HTMLElement): void
  releaseFocus(): void
  announceToScreenReader(message: string): void
}
```

**Key Methods**:
- `trapFocus()`: Confines keyboard navigation within popup
- `releaseFocus()`: Returns focus to previous element
- `announceToScreenReader()`: Uses ARIA live regions for dynamic announcements

## Data Models

### Character Data

Each character object contains:

```javascript
{
  id: "harry-potter",
  name: "Harry Potter",
  house: "Gryffindor",
  role: "The Boy Who Lived",
  image: "images/harry-potter.jpg",
  description: "Harry James Potter is the main protagonist of the series...",
  traits: ["Brave", "Loyal", "Determined", "Selfless"]
}
```

### Initial Character Set

The application will include these 8 main characters:
1. Harry Potter (Gryffindor)
2. Hermione Granger (Gryffindor)
3. Ron Weasley (Gryffindor)
4. Albus Dumbledore (Gryffindor)
5. Severus Snape (Slytherin)
6. Lord Voldemort (Slytherin)
7. Draco Malfoy (Slytherin)
8. Luna Lovegood (Ravenclaw)

## Cor
rectness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

Based on the requirements analysis, the following correctness properties must hold:

**Property 1: Card rendering completeness**
*For any* character object with required fields (name, image, house), rendering that character as a card should produce a DOM element containing all three pieces of information.
**Validates: Requirements 1.2**

**Property 2: Popup content completeness**
*For any* character object with all required fields (name, house, role, description, traits), opening a popup for that character should display all five pieces of information in the popup content.
**Validates: Requirements 2.2**

**Property 3: Single popup invariant**
*For any* sequence of popup open operations, the system should maintain the invariant that at most one popup is open at any given time.
**Validates: Requirements 2.5**

**Property 4: Modal background blocking**
*For any* popup in the open state, background interactive elements should have aria-hidden="true" or be otherwise marked as non-interactive.
**Validates: Requirements 2.3**

**Property 5: Popup close mechanisms**
*For any* open popup, each of the three close mechanisms (close button click, Escape key, overlay click) should successfully close the popup and update the popup state to closed.
**Validates: Requirements 3.2, 3.3, 3.4**

**Property 6: Keyboard accessibility**
*For any* interactive element (card or popup control), that element should be keyboard accessible with proper tabindex and focusable attributes.
**Validates: Requirements 4.1**

**Property 7: ARIA attributes presence**
*For any* interactive element (card, popup, close button), that element should have appropriate ARIA attributes (role, label, or describedby).
**Validates: Requirements 4.3**

**Property 8: Focus trap in popup**
*For any* open popup, pressing Tab repeatedly should cycle focus only among elements within the popup, never escaping to background elements.
**Validates: Requirements 4.4**

**Property 9: Focus restoration**
*For any* card that triggers a popup, closing that popup should return keyboard focus to the triggering card element.
**Validates: Requirements 4.5**

**Property 10: Event handler equivalence**
*For any* character card, triggering either a click event or a touch event should produce the same result (opening the popup for that character).
**Validates: Requirements 5.5**

**Property 11: Data validation**
*For any* character object accessed by the system, the validation function should verify that required fields (id, name, house, image) are present and non-empty.
**Validates: Requirements 8.3**

**Property 12: Graceful degradation**
*For any* character object with missing optional fields (traits array empty, description missing), rendering the card and popup should complete without throwing errors.
**Validates: Requirements 7.5, 8.5**

## Error Handling

### Missing or Invalid Data

- **Missing required fields**: Validation function logs warning and skips character
- **Missing optional fields**: Render with placeholder text ("No description available")
- **Invalid image paths**: Use fallback placeholder image
- **Empty traits array**: Display "Traits not available" message

### User Interaction Errors

- **Rapid clicking**: Debounce popup open/close to prevent state conflicts
- **Multiple simultaneous opens**: Queue operations and process sequentially
- **Focus management failures**: Fallback to document.body focus if target element unavailable

### Browser Compatibility

- **No CSS Grid support**: Fallback to Flexbox layout
- **No IntersectionObserver**: Disable lazy loading, load all images immediately
- **No ES6 support**: Provide transpiled ES5 version for older browsers

## Testing Strategy

### Unit Testing

The application will use **Vitest** as the testing framework for its speed, modern API, and excellent ES modules support.

Unit tests will cover:

- **Character data validation**: Test that validation correctly identifies valid/invalid character objects
- **DOM element creation**: Test that card and popup elements are created with correct structure
- **Event handler attachment**: Test that event listeners are properly attached to elements
- **Focus management utilities**: Test focus trap and restoration functions
- **Error handling**: Test graceful degradation with missing data

Example unit tests:
- Validate character with all required fields returns true
- Validate character missing name returns false
- Create card element includes character name in text content
- Close button click triggers popup close function

### Property-Based Testing

The application will use **fast-check** for property-based testing, which is the standard PBT library for JavaScript/TypeScript.

Each property-based test will run a minimum of 100 iterations with randomly generated inputs.

Property-based tests will cover:

- **Property 1-12**: Each correctness property listed above will have a corresponding PBT test
- Tests will generate random character objects with varying field combinations
- Tests will simulate user interactions (clicks, keyboard events) with random sequences
- Tests will verify invariants hold across all generated inputs

Example property test structure:
```javascript
// Feature: hp-character-cards, Property 1: Card rendering completeness
test('card rendering includes all required fields', () => {
  fc.assert(
    fc.property(characterGenerator(), (character) => {
      const card = createCardElement(character);
      return card.textContent.includes(character.name) &&
             card.querySelector('img').src.includes(character.image) &&
             card.textContent.includes(character.house);
    }),
    { numRuns: 100 }
  );
});
```

### Integration Testing

Integration tests will verify:
- Complete user flows (page load → card click → popup open → popup close)
- Interaction between CardRenderer, PopupManager, and EventHandler
- Accessibility features working together (focus trap + ARIA + keyboard nav)

### Manual Testing Checklist

- Visual regression testing across browsers (Chrome, Firefox, Safari, Edge)
- Responsive design testing on actual devices
- Screen reader testing (NVDA, JAWS, VoiceOver)
- Performance testing with throttled network
- Keyboard-only navigation testing

## Implementation Notes

### CSS Architecture

Use BEM (Block Element Modifier) naming convention:
- `.character-card`
- `.character-card__image`
- `.character-card--gryffindor`
- `.popup`
- `.popup__content`
- `.popup--open`

### Responsive Breakpoints

- Mobile: < 768px (1 column)
- Tablet: 768px - 1024px (2-3 columns)
- Desktop: > 1024px (4 columns)

### Performance Optimizations

- Use CSS `will-change` for animated elements
- Implement `loading="lazy"` for images
- Use `content-visibility: auto` for off-screen cards
- Minimize reflows by batching DOM updates
- Use event delegation for card click handlers

### Accessibility Enhancements

- Minimum touch target size: 44x44px
- Color contrast ratio: 4.5:1 for text
- Focus indicators: 2px solid outline with high contrast
- Skip link for keyboard users
- Reduced motion support via `prefers-reduced-motion` media query

### Browser Support

- Modern browsers (last 2 versions)
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### File Structure

```
hp-character-cards/
├── index.html
├── css/
│   ├── reset.css
│   ├── variables.css
│   ├── layout.css
│   ├── components.css
│   └── animations.css
├── js/
│   ├── data.js
│   ├── CardRenderer.js
│   ├── PopupManager.js
│   ├── EventHandler.js
│   ├── AccessibilityManager.js
│   └── main.js
├── images/
│   └── characters/
│       ├── harry-potter.jpg
│       ├── hermione-granger.jpg
│       └── ...
└── tests/
    ├── unit/
    │   ├── CardRenderer.test.js
    │   ├── PopupManager.test.js
    │   └── ...
    └── properties/
        ├── rendering.property.test.js
        ├── popup.property.test.js
        └── accessibility.property.test.js
```
