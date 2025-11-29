/**
 * CardRenderer Component
 * Responsible for rendering character cards to the DOM
 */

import { validateCharacter } from './data.js';

export class CardRenderer {
  /**
   * Creates a new CardRenderer instance
   * @param {HTMLElement} containerElement - The container element where cards will be rendered
   */
  constructor(containerElement) {
    if (!containerElement || !(containerElement instanceof HTMLElement)) {
      throw new Error('CardRenderer requires a valid HTML element as container');
    }
    this.container = containerElement;
  }

  /**
   * Renders all character cards to the container
   * @param {Array} characters - Array of character objects to render
   */
  renderCards(characters) {
    if (!Array.isArray(characters)) {
      console.warn('renderCards expects an array of characters');
      return;
    }

    try {
      // Clear existing content
      this.container.innerHTML = '';

      // Batch DOM updates using DocumentFragment for better performance
      const fragment = document.createDocumentFragment();

      // Render each valid character
      characters.forEach(character => {
        try {
          const validation = validateCharacter(character);
          
          if (!validation.valid) {
            console.warn(`Skipping invalid character:`, validation.errors);
            return;
          }

          const cardElement = this.createCardElement(character);
          // Append to fragment instead of directly to DOM
          fragment.appendChild(cardElement);
        } catch (error) {
          console.warn(`Error rendering character card:`, error.message, character);
          // Continue rendering other cards even if one fails
        }
      });

      // Single DOM update - append all cards at once
      this.container.appendChild(fragment);
    } catch (error) {
      console.error('Critical error in renderCards:', error);
      // Display user-friendly error message
      this.container.innerHTML = '<p class="error-message">Unable to load character cards. Please refresh the page.</p>';
    }
  }

  /**
   * Creates a single card DOM element for a character
   * @param {Object} character - The character object
   * @returns {HTMLElement} The card element
   */
  createCardElement(character) {
    try {
      // Create card container
      const card = document.createElement('article');
      card.className = `character-card character-card--${character.house.toLowerCase()}`;
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', `View details for ${character.name} from ${character.house}`);
      card.dataset.characterId = character.id;

      // Create image element with error handling
      const image = document.createElement('img');
      image.className = 'character-card__image';
      image.src = character.image || 'images/characters/placeholder.jpg';
      image.alt = character.name || 'Character';
      image.loading = 'lazy';
      
      // Handle image load errors with fallback
      image.addEventListener('error', () => {
        console.warn(`Failed to load image for ${character.name}, using placeholder`);
        image.src = 'images/characters/placeholder.jpg';
        // If placeholder also fails, use a data URI
        image.addEventListener('error', () => {
          image.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="200"%3E%3Crect fill="%23ddd" width="200" height="200"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23999"%3ENo Image%3C/text%3E%3C/svg%3E';
        }, { once: true });
      }, { once: true });

      // Create content container
      const content = document.createElement('div');
      content.className = 'character-card__content';

      // Create name element
      const name = document.createElement('h3');
      name.className = 'character-card__name';
      name.textContent = character.name || 'Unknown Character';

      // Create house element
      const house = document.createElement('p');
      house.className = 'character-card__house';
      house.textContent = character.house || 'Unknown House';

      // Assemble card structure
      content.appendChild(name);
      content.appendChild(house);
      card.appendChild(image);
      card.appendChild(content);

      return card;
    } catch (error) {
      console.error('Error creating card element:', error);
      // Return a minimal error card
      const errorCard = document.createElement('article');
      errorCard.className = 'character-card character-card--error';
      errorCard.innerHTML = '<p>Error loading character</p>';
      return errorCard;
    }
  }
}
