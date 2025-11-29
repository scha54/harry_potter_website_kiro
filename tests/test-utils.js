/**
 * Test utilities and helpers for HP Character Cards tests
 * Provides common generators, setup functions, and test helpers
 */

import * as fc from 'fast-check';

/**
 * Common fast-check generators for character data
 */
export const generators = {
  /**
   * Generator for valid character objects with all required fields
   */
  validCharacter: () => fc.record({
    id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    name: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    house: fc.constantFrom('Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff'),
    image: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    role: fc.option(fc.string(), { nil: undefined }),
    description: fc.option(fc.string(), { nil: undefined }),
    traits: fc.option(fc.array(fc.string()), { nil: undefined })
  }),

  /**
   * Generator for characters with missing optional fields
   */
  characterWithMissingOptionals: () => fc.record({
    id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    name: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    house: fc.constantFrom('Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff'),
    image: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    role: fc.constant(undefined),
    description: fc.constant(undefined),
    traits: fc.oneof(
      fc.constant(undefined),
      fc.constant([]),
      fc.constant(null)
    )
  }),

  /**
   * Generator for invalid character objects missing required fields
   */
  invalidCharacter: () => fc.oneof(
    // Missing id
    fc.record({
      name: fc.string({ minLength: 1 }),
      house: fc.string({ minLength: 1 }),
      image: fc.string({ minLength: 1 })
    }),
    // Missing name
    fc.record({
      id: fc.string({ minLength: 1 }),
      house: fc.string({ minLength: 1 }),
      image: fc.string({ minLength: 1 })
    }),
    // Missing house
    fc.record({
      id: fc.string({ minLength: 1 }),
      name: fc.string({ minLength: 1 }),
      image: fc.string({ minLength: 1 })
    }),
    // Missing image
    fc.record({
      id: fc.string({ minLength: 1 }),
      name: fc.string({ minLength: 1 }),
      house: fc.string({ minLength: 1 })
    }),
    // Empty string values
    fc.record({
      id: fc.constant(''),
      name: fc.string({ minLength: 1 }),
      house: fc.string({ minLength: 1 }),
      image: fc.string({ minLength: 1 })
    }),
    // Whitespace-only values
    fc.record({
      id: fc.constant('   '),
      name: fc.string({ minLength: 1 }),
      house: fc.string({ minLength: 1 }),
      image: fc.string({ minLength: 1 })
    })
  }),

  /**
   * Generator for house names
   */
  house: () => fc.constantFrom('Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff'),

  /**
   * Generator for non-empty strings
   */
  nonEmptyString: () => fc.string({ minLength: 1 }).filter(s => s.trim().length > 0)
};

/**
 * DOM test helpers
 */
export const domHelpers = {
  /**
   * Create a clean container element for testing
   * @returns {HTMLElement} A fresh div element
   */
  createContainer: () => {
    const container = document.createElement('div');
    container.id = 'test-container';
    document.body.appendChild(container);
    return container;
  },

  /**
   * Clean up a container element after testing
   * @param {HTMLElement} container - The container to remove
   */
  cleanupContainer: (container) => {
    if (container && container.parentNode) {
      container.parentNode.removeChild(container);
    }
  },

  /**
   * Create a mock popup element structure
   * @returns {HTMLElement} A popup element with standard structure
   */
  createMockPopup: () => {
    const popup = document.createElement('div');
    popup.className = 'popup';
    popup.innerHTML = `
      <div class="popup__overlay"></div>
      <div class="popup__content">
        <button class="popup__close" aria-label="Close popup">×</button>
        <div class="popup__body"></div>
      </div>
    `;
    document.body.appendChild(popup);
    return popup;
  },

  /**
   * Check if an element has proper ARIA attributes
   * @param {HTMLElement} element - The element to check
   * @returns {boolean} True if element has ARIA attributes
   */
  hasAriaAttributes: (element) => {
    return element.hasAttribute('role') ||
           element.hasAttribute('aria-label') ||
           element.hasAttribute('aria-labelledby') ||
           element.hasAttribute('aria-describedby');
  },

  /**
   * Check if an element is keyboard accessible
   * @param {HTMLElement} element - The element to check
   * @returns {boolean} True if element is keyboard accessible
   */
  isKeyboardAccessible: (element) => {
    const tabindex = element.getAttribute('tabindex');
    const isInteractive = ['BUTTON', 'A', 'INPUT', 'SELECT', 'TEXTAREA'].includes(element.tagName);
    return isInteractive || (tabindex !== null && parseInt(tabindex) >= 0);
  }
};

/**
 * Event simulation helpers
 */
export const eventHelpers = {
  /**
   * Simulate a click event on an element
   * @param {HTMLElement} element - The element to click
   */
  click: (element) => {
    const event = new MouseEvent('click', {
      bubbles: true,
      cancelable: true,
      view: window
    });
    element.dispatchEvent(event);
  },

  /**
   * Simulate a keyboard event
   * @param {HTMLElement} element - The target element
   * @param {string} key - The key to press (e.g., 'Escape', 'Tab')
   * @param {string} type - Event type ('keydown', 'keyup', 'keypress')
   */
  keyboard: (element, key, type = 'keydown') => {
    const event = new KeyboardEvent(type, {
      key,
      bubbles: true,
      cancelable: true
    });
    element.dispatchEvent(event);
  },

  /**
   * Simulate a touch event
   * @param {HTMLElement} element - The element to touch
   */
  touch: (element) => {
    const event = new TouchEvent('touchstart', {
      bubbles: true,
      cancelable: true,
      touches: [{ clientX: 0, clientY: 0 }]
    });
    element.dispatchEvent(event);
  }
};

/**
 * Assertion helpers
 */
export const assertHelpers = {
  /**
   * Assert that a function does not throw an error
   * @param {Function} fn - The function to test
   * @returns {boolean} True if no error was thrown
   */
  doesNotThrow: (fn) => {
    try {
      fn();
      return true;
    } catch (error) {
      return false;
    }
  },

  /**
   * Assert that an element contains specific text
   * @param {HTMLElement} element - The element to check
   * @param {string} text - The text to find
   * @returns {boolean} True if text is found
   */
  containsText: (element, text) => {
    return element.textContent.includes(text);
  },

  /**
   * Assert that an element has a specific class
   * @param {HTMLElement} element - The element to check
   * @param {string} className - The class name to find
   * @returns {boolean} True if class is present
   */
  hasClass: (element, className) => {
    return element.classList.contains(className);
  }
};

/**
 * Test configuration constants
 */
export const testConfig = {
  // Number of iterations for property-based tests (as per design doc)
  NUM_RUNS: 100,
  
  // Timeout for async operations
  ASYNC_TIMEOUT: 5000,
  
  // Common test data
  HOUSES: ['Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff'],
  
  REQUIRED_FIELDS: ['id', 'name', 'house', 'image'],
  
  OPTIONAL_FIELDS: ['role', 'description', 'traits']
};
