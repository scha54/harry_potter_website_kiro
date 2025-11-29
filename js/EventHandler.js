/**
 * EventHandler Component
 * Responsible for managing all user interactions
 */

export class EventHandler {
  /**
   * Creates a new EventHandler instance
   * @param {PopupManager} popupManager - The popup manager instance
   * @param {Object} options - Configuration options
   * @param {Function} options.getCharacterById - Function to retrieve character data by ID
   */
  constructor(popupManager, options = {}) {
    if (!popupManager) {
      throw new Error('EventHandler requires a PopupManager instance');
    }
    
    this.popupManager = popupManager;
    this.getCharacterById = options.getCharacterById || (() => null);
    this.triggeringElement = null;
  }

  /**
   * Attaches click and keyboard listeners to character cards
   * Uses event delegation for better performance
   * @param {HTMLElement} container - The container element holding all cards
   */
  attachCardListeners(container) {
    if (!container || !(container instanceof HTMLElement)) {
      console.warn('attachCardListeners requires a valid container element');
      return;
    }

    try {
      // Use event delegation - attach single listener to container
      container.addEventListener('click', (event) => {
        try {
          const card = event.target.closest('.character-card');
          if (card) {
            this.handleCardActivation(card);
          }
        } catch (error) {
          console.error('Error handling card click:', error);
        }
      });

      // Handle keyboard activation (Enter and Space keys)
      container.addEventListener('keydown', (event) => {
        try {
          const card = event.target.closest('.character-card');
          if (card && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault(); // Prevent page scroll on Space
            this.handleCardActivation(card);
          }
        } catch (error) {
          console.error('Error handling keyboard activation:', error);
        }
      });

      // Handle touch events for mobile devices
      container.addEventListener('touchend', (event) => {
        try {
          const card = event.target.closest('.character-card');
          if (card) {
            // Prevent the click event from also firing
            event.preventDefault();
            this.handleCardActivation(card);
          }
        } catch (error) {
          console.error('Error handling touch event:', error);
        }
      });
    } catch (error) {
      console.error('Error attaching card listeners:', error);
    }
  }

  /**
   * Handles card activation (click, keyboard, or touch)
   * @param {HTMLElement} card - The card element that was activated
   */
  handleCardActivation(card) {
    try {
      const characterId = card.dataset.characterId;
      if (!characterId) {
        console.warn('Card missing character ID');
        return;
      }

      const character = this.getCharacterById(characterId);
      if (!character) {
        console.warn(`Character not found: ${characterId}`);
        return;
      }

      // Store the triggering element for focus restoration
      this.triggeringElement = card;

      // Open the popup with character data
      this.popupManager.open(character);
    } catch (error) {
      console.error('Error activating card:', error);
    }
  }

  /**
   * Attaches listeners to popup elements (close button, overlay)
   */
  attachPopupListeners() {
    try {
      const popup = document.getElementById('character-popup');
      if (!popup) {
        console.warn('Popup element not found');
        return;
      }

      // Close button listener
      const closeButton = popup.querySelector('.popup__close');
      if (closeButton) {
        closeButton.addEventListener('click', () => {
          try {
            this.handlePopupClose();
          } catch (error) {
            console.error('Error handling close button click:', error);
          }
        });
      } else {
        console.warn('Close button not found in popup');
      }

      // Overlay click listener
      const overlay = popup.querySelector('.popup__overlay');
      if (overlay) {
        overlay.addEventListener('click', () => {
          try {
            this.handlePopupClose();
          } catch (error) {
            console.error('Error handling overlay click:', error);
          }
        });
      } else {
        console.warn('Overlay not found in popup');
      }
    } catch (error) {
      console.error('Error attaching popup listeners:', error);
    }
  }

  /**
   * Attaches keyboard listeners for popup interactions
   */
  attachKeyboardListeners() {
    try {
      // Listen for Escape key to close popup
      document.addEventListener('keydown', (event) => {
        try {
          if (event.key === 'Escape' && this.popupManager.isOpen()) {
            this.handlePopupClose();
          }
        } catch (error) {
          console.error('Error handling Escape key:', error);
        }
      });
    } catch (error) {
      console.error('Error attaching keyboard listeners:', error);
    }
  }

  /**
   * Handles popup close and focus restoration
   */
  handlePopupClose() {
    try {
      this.popupManager.close();

      // Restore focus to the triggering element
      if (this.triggeringElement && typeof this.triggeringElement.focus === 'function') {
        // Use setTimeout to ensure popup is fully closed before restoring focus
        setTimeout(() => {
          try {
            this.triggeringElement.focus();
          } catch (error) {
            console.warn('Error restoring focus:', error);
            // Fallback to body if focus restoration fails
            document.body.focus();
          }
        }, 0);
      }
    } catch (error) {
      console.error('Error closing popup:', error);
    }
  }

  /**
   * Returns the currently stored triggering element
   * @returns {HTMLElement|null} The triggering element
   */
  getTriggeringElement() {
    return this.triggeringElement;
  }
}
