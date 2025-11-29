/**
 * Property-based tests for event handler functionality
 * Feature: hp-character-cards
 */

import { describe, test, expect, beforeEach, afterEach } from 'vitest';
import * as fc from 'fast-check';
import { EventHandler } from '../../js/EventHandler.js';
import { PopupManager } from '../../js/PopupManager.js';
import { CardRenderer } from '../../js/CardRenderer.js';

describe('Event Handler Properties', () => {
  let popupManager;
  let eventHandler;
  let container;
  let characterData;

  beforeEach(() => {
    // Create popup HTML structure
    const popupHTML = `
      <div class="popup" id="character-popup" role="dialog" aria-modal="true" aria-labelledby="popup-title" hidden>
        <div class="popup__overlay" aria-hidden="true"></div>
        <div class="popup__content">
          <header class="popup__header">
            <h2 id="popup-title" class="popup__title"></h2>
            <button class="popup__close" aria-label="Close popup" type="button">
              <span aria-hidden="true">&times;</span>
            </button>
          </header>
          <div class="popup__body">
            <img class="popup__image" src="" alt="" />
            <div class="popup__info">
              <div class="popup__house">
                <strong>House:</strong>
                <span class="popup__house-value"></span>
              </div>
              <div class="popup__role">
                <strong>Role:</strong>
                <span class="popup__role-value"></span>
              </div>
              <div class="popup__description">
                <strong>Description:</strong>
                <p class="popup__description-text"></p>
              </div>
              <div class="popup__traits">
                <strong>Notable Traits:</strong>
                <ul class="popup__traits-list"></ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    
    document.body.innerHTML = popupHTML;

    // Create container for cards
    container = document.createElement('div');
    container.className = 'character-cards-container';
    document.body.appendChild(container);

    // Initialize managers
    popupManager = new PopupManager();
    
    // Store character data for lookup
    characterData = new Map();
  });

  afterEach(() => {
    document.body.innerHTML = '';
    characterData.clear();
  });

  /**
   * Generator for valid character objects
   */
  const validCharacterGenerator = () => fc.record({
    id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    name: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    house: fc.constantFrom('Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff'),
    role: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    image: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    description: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    traits: fc.array(fc.string({ minLength: 1 }), { minLength: 1 })
  });

  /**
   * Property 10: Event handler equivalence
   * Validates: Requirements 5.5
   */
  test('Property 10: click and touch events produce the same result (opening popup)', () => {
    fc.assert(
      fc.property(validCharacterGenerator(), (character) => {
        // Store character for lookup
        characterData.set(character.id, character);

        // Create event handler with character lookup function
        eventHandler = new EventHandler(popupManager, {
          getCharacterById: (id) => characterData.get(id)
        });

        // Create a card element
        const cardRenderer = new CardRenderer(container);
        const card = cardRenderer.createCardElement(character);
        container.appendChild(card);

        // Attach listeners
        eventHandler.attachCardListeners(container);

        // Test 1: Click event
        popupManager.close(); // Ensure popup is closed
        expect(popupManager.isOpen()).toBe(false);
        
        card.click();
        const openedByClick = popupManager.isOpen();
        const titleAfterClick = document.querySelector('#popup-title')?.textContent;
        
        popupManager.close(); // Close for next test
        expect(popupManager.isOpen()).toBe(false);

        // Test 2: Touch event
        const touchEvent = new TouchEvent('touchend', {
          bubbles: true,
          cancelable: true,
          touches: [],
          targetTouches: [],
          changedTouches: []
        });
        card.dispatchEvent(touchEvent);
        
        const openedByTouch = popupManager.isOpen();
        const titleAfterTouch = document.querySelector('#popup-title')?.textContent;

        // Both mechanisms should open the popup
        expect(openedByClick).toBe(true);
        expect(openedByTouch).toBe(true);

        // Both should show the same character
        expect(titleAfterClick).toBe(character.name);
        expect(titleAfterTouch).toBe(character.name);

        // Clean up
        popupManager.close();
        container.innerHTML = '';

        return openedByClick && 
               openedByTouch && 
               titleAfterClick === character.name && 
               titleAfterTouch === character.name;
      }),
      { numRuns: 100 }
    );
  });
});
