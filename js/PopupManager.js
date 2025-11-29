/**
 * PopupManager Component
 * Responsible for managing popup lifecycle (open, close, content rendering)
 */

export class PopupManager {
  /**
   * Creates a new PopupManager instance
   */
  constructor() {
    this.popup = document.getElementById('character-popup');
    this.overlay = this.popup?.querySelector('.popup__overlay');
    this.content = this.popup?.querySelector('.popup__content');
    this.currentCharacter = null;
    this._isOpen = false;
    this._isTransitioning = false;
    this._debounceTimeout = null;

    if (!this.popup) {
      throw new Error('PopupManager requires a popup element with id "character-popup"');
    }
  }

  /**
   * Opens the popup with character data
   * @param {Object} character - The character object to display
   */
  open(character) {
    if (!character) {
      console.warn('Cannot open popup without character data');
      return;
    }

    // Prevent rapid open/close operations (debouncing)
    if (this._isTransitioning) {
      console.warn('Popup is transitioning, ignoring open request');
      return;
    }

    // Clear any pending debounce timeout
    if (this._debounceTimeout) {
      clearTimeout(this._debounceTimeout);
      this._debounceTimeout = null;
    }

    try {
      // Ensure only one popup is open at a time
      if (this._isOpen) {
        this.close();
        // Wait for close animation before opening new popup
        this._debounceTimeout = setTimeout(() => {
          this._openPopup(character);
        }, 300);
      } else {
        this._openPopup(character);
      }
    } catch (error) {
      console.error('Error opening popup:', error);
      this._isTransitioning = false;
    }
  }

  /**
   * Internal method to open the popup
   * @param {Object} character - The character object to display
   * @private
   */
  _openPopup(character) {
    try {
      this._isTransitioning = true;
      this.currentCharacter = character;
      this.renderContent(character);
      
      // Show the popup
      this.popup.removeAttribute('hidden');
      this.popup.classList.add('popup--open');
      this._isOpen = true;

      // Prevent body scroll when popup is open
      document.body.style.overflow = 'hidden';

      // Reset transitioning flag after animation
      setTimeout(() => {
        this._isTransitioning = false;
      }, 300);
    } catch (error) {
      console.error('Error in _openPopup:', error);
      this._isTransitioning = false;
      this._isOpen = false;
    }
  }

  /**
   * Closes the popup
   */
  close() {
    if (!this._isOpen) {
      return;
    }

    // Prevent rapid close operations (debouncing)
    if (this._isTransitioning) {
      console.warn('Popup is transitioning, ignoring close request');
      return;
    }

    try {
      this._isTransitioning = true;

      // Mark as closed immediately to prevent multiple close calls
      this._isOpen = false;
      this.currentCharacter = null;

      // Add closing animation class
      this.popup.classList.remove('popup--open');
      this.popup.classList.add('popup--closing');

      // Check if user prefers reduced motion
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const animationDuration = prefersReducedMotion ? 0 : 250; // matches CSS animation duration
      
      setTimeout(() => {
        try {
          // Hide the popup after animation completes
          this.popup.classList.remove('popup--closing');
          this.popup.setAttribute('hidden', '');

          // Restore body scroll
          document.body.style.overflow = '';
          
          this._isTransitioning = false;
        } catch (error) {
          console.error('Error completing popup close:', error);
          this._isTransitioning = false;
        }
      }, animationDuration);
    } catch (error) {
      console.error('Error closing popup:', error);
      this._isTransitioning = false;
      this._isOpen = false;
    }
  }

  /**
   * Checks if the popup is currently open
   * @returns {boolean} True if popup is open, false otherwise
   */
  isOpen() {
    return this._isOpen;
  }

  /**
   * Renders character content in the popup
   * @param {Object} character - The character object to render
   */
  renderContent(character) {
    try {
      // Batch DOM updates by collecting all changes before applying them
      // This minimizes reflows and improves performance
      
      // Update title
      const title = this.popup.querySelector('#popup-title');
      if (title) {
        title.textContent = character.name || 'Unknown Character';
      }

      // Update image with error handling and lazy loading
      const image = this.popup.querySelector('.popup__image');
      if (image) {
        // Add loading attribute for performance
        image.loading = 'lazy';
        image.src = character.image || 'images/characters/placeholder.jpg';
        image.alt = character.name || 'Character image';
        
        // Handle image load errors with fallback
        image.onerror = () => {
          console.warn(`Failed to load popup image for ${character.name}, using placeholder`);
          image.src = 'images/characters/placeholder.jpg';
          // If placeholder also fails, use a data URI
          image.onerror = () => {
            image.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="400"%3E%3Crect fill="%23ddd" width="400" height="400"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23999"%3ENo Image%3C/text%3E%3C/svg%3E';
            image.onerror = null; // Prevent infinite loop
          };
        };
      }

      // Update house
      const houseValue = this.popup.querySelector('.popup__house-value');
      if (houseValue) {
        houseValue.textContent = character.house || 'Unknown';
      }

      // Update role (optional field)
      const roleValue = this.popup.querySelector('.popup__role-value');
      if (roleValue) {
        roleValue.textContent = character.role || 'No role available';
      }

      // Update description (optional field)
      const descriptionText = this.popup.querySelector('.popup__description-text');
      if (descriptionText) {
        descriptionText.textContent = character.description || 'No description available';
      }

      // Update traits (optional field) - batch DOM updates using DocumentFragment
      const traitsList = this.popup.querySelector('.popup__traits-list');
      if (traitsList) {
        // Clear existing traits
        traitsList.innerHTML = '';
        
        // Use DocumentFragment to batch trait list updates
        const fragment = document.createDocumentFragment();
        
        if (character.traits && Array.isArray(character.traits) && character.traits.length > 0) {
          character.traits.forEach(trait => {
            try {
              const li = document.createElement('li');
              li.textContent = trait || 'Unknown trait';
              fragment.appendChild(li);
            } catch (error) {
              console.warn('Error rendering trait:', error);
            }
          });
        } else {
          const li = document.createElement('li');
          li.textContent = 'Traits not available';
          fragment.appendChild(li);
        }
        
        // Single DOM update for all traits
        traitsList.appendChild(fragment);
      }
    } catch (error) {
      console.error('Error rendering popup content:', error);
      // Display error message in popup
      const title = this.popup.querySelector('#popup-title');
      if (title) {
        title.textContent = 'Error Loading Character';
      }
    }
  }
}
