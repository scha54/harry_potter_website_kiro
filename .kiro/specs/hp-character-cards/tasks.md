# Implementation Plan

- [x] 1. Set up project structure and base HTML





  - Create directory structure (css/, js/, images/, tests/)
  - Create index.html with semantic HTML5 structure
  - Add meta tags for responsive design and accessibility
  - Create container elements for character cards and popup
  - _Requirements: 7.2_

- [x] 2. Create character data structure




  - Create js/data.js with Character interface/structure
  - Define array of 8 main Harry Potter characters with all required fields
  - Include character names, houses, roles, descriptions, and traits
  - Use placeholder image paths that follow consistent naming convention
  - _Requirements: 8.1, 8.4_


- [x] 2.1 Implement data validation function

  - Write validation function to check required fields (id, name, house, image)
  - Return validation result with specific error messages
  - _Requirements: 8.3_

- [x] 2.2 Write property test for data validation




  - **Property 11: Data validation**
  - **Validates: Requirements 8.3**

- [x] 3. Implement CSS foundation





  - Create css/reset.css for consistent cross-browser baseline
  - Create css/variables.css with CSS custom properties for colors, spacing, and breakpoints
  - Define house colors (Gryffindor, Slytherin, Ravenclaw, Hufflepuff)
  - _Requirements: 7.3_

- [x] 4. Implement responsive grid layout





  - Create css/layout.css with CSS Grid for character cards
  - Define responsive breakpoints (mobile: 1 column, tablet: 2-3 columns, desktop: 4 columns)
  - Ensure grid adapts smoothly across screen sizes
  - _Requirements: 1.4, 5.1, 5.2, 5.3_

- [x] 5. Implement CardRenderer component





  - Create js/CardRenderer.js class
  - Implement constructor that accepts container element
  - Implement renderCards() method to iterate through character data
  - Implement createCardElement() method to build card DOM structure
  - Include character name, image, and house in each card
  - Add appropriate ARIA attributes (role, label) to cards
  - _Requirements: 1.1, 1.2, 4.3_

- [x] 5.1 Write property test for card rendering completeness



  - **Property 1: Card rendering completeness**
  - **Validates: Requirements 1.2**

- [x] 5.2 Write property test for graceful degradation


  - **Property 12: Graceful degradation**
  - **Validates: Requirements 7.5, 8.5**

- [x] 6. Style character cards





  - Create css/components.css for card styling
  - Style cards with images, text, and house-specific colors
  - Add hover effects for visual feedback
  - Ensure minimum touch target size (44x44px)
  - Add focus indicators for keyboard navigation
  - _Requirements: 1.3, 4.2_

- [x] 7. Implement PopupManager component




  - Create js/PopupManager.js class
  - Implement open() method to display popup with character data
  - Implement close() method to hide popup
  - Implement isOpen() method to check popup state
  - Implement renderContent() method to populate popup with character information
  - Ensure only one popup can be open at a time
  - _Requirements: 2.1, 2.2, 2.5_

- [x] 7.1 Write property test for popup content completeness



  - **Property 2: Popup content completeness**
  - **Validates: Requirements 2.2**

- [x] 7.2 Write property test for single popup invariant



  - **Property 3: Single popup invariant**
  - **Validates: Requirements 2.5**

- [x] 8. Style popup modal





  - Create popup overlay with semi-transparent background
  - Style popup content container with character information layout
  - Add close button in popup header
  - Make popup responsive (full-screen on mobile, centered on desktop)
  - _Requirements: 2.3, 3.1, 5.4_

- [x] 8.1 Write property test for modal background blocking



  - **Property 4: Modal background blocking**
  - **Validates: Requirements 2.3**

- [x] 9. Implement popup animations





  - Create css/animations.css for smooth transitions
  - Add fade-in animation for popup open
  - Add fade-out animation for popup close
  - Use CSS transforms and opacity for performance
  - Support prefers-reduced-motion for accessibility
  - _Requirements: 2.4, 3.5, 6.3_

- [x] 10. Implement EventHandler component





  - Create js/EventHandler.js class
  - Implement attachCardListeners() to handle card clicks
  - Implement attachPopupListeners() for close button, overlay clicks
  - Implement attachKeyboardListeners() for Escape key handling
  - Use event delegation for card clicks
  - _Requirements: 2.1, 3.2, 3.3, 3.4_

- [x] 10.1 Write property test for popup close mechanisms



  - **Property 5: Popup close mechanisms**
  - **Validates: Requirements 3.2, 3.3, 3.4**

- [x] 10.2 Write property test for event handler equivalence



  - **Property 10: Event handler equivalence**
  - **Validates: Requirements 5.5**

- [x] 11. Implement AccessibilityManager component





  - Create js/AccessibilityManager.js class
  - Implement trapFocus() to confine keyboard navigation within popup
  - Implement releaseFocus() to restore focus to triggering element
  - Implement announceToScreenReader() using ARIA live regions
  - Store reference to triggering element when popup opens
  - _Requirements: 4.4, 4.5_

- [x] 11.1 Write property test for keyboard accessibility



  - **Property 6: Keyboard accessibility**
  - **Validates: Requirements 4.1**

- [x] 11.2 Write property test for ARIA attributes presence



  - **Property 7: ARIA attributes presence**
  - **Validates: Requirements 4.3**


- [x] 11.3 Write property test for focus trap


  - **Property 8: Focus trap in popup**
  - **Validates: Requirements 4.4**


- [x] 11.4 Write property test for focus restoration


  - **Property 9: Focus restoration**
  - **Validates: Requirements 4.5**

- [x] 12. Implement error handling





  - Add try-catch blocks in rendering methods
  - Handle missing images with fallback placeholder
  - Handle missing optional fields with default text
  - Log warnings for invalid character data
  - Prevent popup state conflicts with debouncing
  - _Requirements: 7.5, 8.5_

- [x] 13. Implement performance optimizations





  - Add loading="lazy" attribute to character images
  - Optimize image references for web delivery
  - Use event delegation to minimize event listeners
  - Batch DOM updates in rendering methods
  - _Requirements: 6.1, 6.2_

- [x] 14. Create main application entry point





  - Create js/main.js to initialize application
  - Instantiate CardRenderer, PopupManager, EventHandler, and AccessibilityManager
  - Wire components together
  - Call renderCards() with character data on page load
  - Add error handling for initialization
  - _Requirements: 1.1_

- [x] 15. Add character images





  - Source or create placeholder images for 8 main characters
  - Optimize images for web (compress, resize appropriately)
  - Save images in images/characters/ directory with consistent naming
  - Ensure images are accessible with alt text
  - _Requirements: 1.2, 6.1_

- [x] 16. Set up testing infrastructure





  - Install Vitest as testing framework
  - Install fast-check for property-based testing
  - Configure test scripts in package.json
  - Create test directory structure (unit/, properties/)
  - Set up test utilities and helpers
  - _Requirements: Testing Strategy_

- [x] 17. Final integration and polish




  - Test complete user flow (load → click card → view popup → close)
  - Verify all accessibility features work together
  - Test keyboard-only navigation
  - Verify responsive behavior at all breakpoints
  - Check browser compatibility
  - _Requirements: All_

- [x] 18. Checkpoint - Ensure all tests pass


  - Ensure all tests pass, ask the user if questions arise.
