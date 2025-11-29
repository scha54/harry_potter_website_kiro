/**
 * Main Application Entry Point
 * Initializes and wires together all components
 */

import { characters } from './data.js';
import { CardRenderer } from './CardRenderer.js';
import { PopupManager } from './PopupManager.js';
import { EventHandler } from './EventHandler.js';
import { AccessibilityManager } from './AccessibilityManager.js';

/**
 * Initializes the application
 */
function initializeApp() {
  try {
    // Get the container element for character cards
    const container = document.querySelector('.character-cards-container');
    if (!container) {
      throw new Error('Character cards container not found in DOM');
    }

    // Get the popup element
    const popup = document.getElementById('character-popup');
    if (!popup) {
      throw new Error('Popup element not found in DOM');
    }

    // Instantiate components
    const cardRenderer = new CardRenderer(container);
    const popupManager = new PopupManager();
    const accessibilityManager = new AccessibilityManager();

    // Helper function to get character by ID
    const getCharacterById = (id) => {
      return characters.find(char => char.id === id) || null;
    };

    // Instantiate EventHandler with popup manager and character lookup function
    const eventHandler = new EventHandler(popupManager, { getCharacterById });

    // Render character cards
    cardRenderer.renderCards(characters);

    // Wire up event handlers
    eventHandler.attachCardListeners(container);
    eventHandler.attachPopupListeners();
    eventHandler.attachKeyboardListeners();

    // Wire up accessibility features with popup lifecycle
    // Listen for popup open/close to manage focus trap
    const originalOpen = popupManager.open.bind(popupManager);
    const originalClose = popupManager.close.bind(popupManager);

    popupManager.open = function(character) {
      originalOpen(character);
      
      // Trap focus in popup after it opens
      setTimeout(() => {
        accessibilityManager.trapFocus(popup);
        accessibilityManager.announceToScreenReader(`${character.name} details opened`);
      }, 100);
    };

    popupManager.close = function() {
      // Release focus trap before closing
      accessibilityManager.releaseFocus();
      accessibilityManager.announceToScreenReader('Character details closed');
      originalClose();
    };

    console.log('Application initialized successfully');
  } catch (error) {
    console.error('Failed to initialize application:', error);
    
    // Display user-friendly error message
    const container = document.querySelector('.character-cards-container');
    if (container) {
      container.innerHTML = `
        <div class="error-message" role="alert">
          <h2>Unable to load application</h2>
          <p>Please refresh the page or contact support if the problem persists.</p>
          <p class="error-details">${error.message}</p>
        </div>
      `;
    }
  }
}

// Initialize the application when DOM is fully loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  // DOM is already loaded
  initializeApp();
}
