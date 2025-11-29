/**
 * Property-based tests for popup functionality
 * Feature: hp-character-cards
 */

import { describe, test, expect, beforeEach, afterEach } from 'vitest';
import * as fc from 'fast-check';
import { PopupManager } from '../../js/PopupManager.js';
import { EventHandler } from '../../js/EventHandler.js';

describe('Popup Properties', () => {
  let popupManager;
  let eventHandler;

  beforeEach(() => {
    // Create popup HTML structure for testing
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
    popupManager = new PopupManager();
    eventHandler = new EventHandler(popupManager);
    eventHandler.attachPopupListeners();
    eventHandler.attachKeyboardListeners();
  });

  afterEach(() => {
    document.body.innerHTML = '';
  });

  /**
   * Generator for valid character objects with all fields
   */
  const completeCharacterGenerator = () => fc.record({
    id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    name: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    house: fc.constantFrom('Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff'),
    role: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    image: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    description: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    traits: fc.array(fc.string({ minLength: 1 }), { minLength: 1 })
  });

  /**
   * Property 2: Popup content completeness
   * Validates: Requirements 2.2
   */
  test('Property 2: popup displays all required character information (name, house, role, description, traits)', () => {
    fc.assert(
      fc.property(completeCharacterGenerator(), (character) => {
        // Open popup with character data
        popupManager.open(character);

        const popup = document.getElementById('character-popup');

        // Check name is displayed
        const title = popup.querySelector('#popup-title');
        expect(title.textContent).toBe(character.name);
        const namePresent = title.textContent === character.name;

        // Check house is displayed
        const houseValue = popup.querySelector('.popup__house-value');
        expect(houseValue.textContent).toBe(character.house);
        const housePresent = houseValue.textContent === character.house;

        // Check role is displayed
        const roleValue = popup.querySelector('.popup__role-value');
        expect(roleValue.textContent).toBe(character.role);
        const rolePresent = roleValue.textContent === character.role;

        // Check description is displayed
        const descriptionText = popup.querySelector('.popup__description-text');
        expect(descriptionText.textContent).toBe(character.description);
        const descriptionPresent = descriptionText.textContent === character.description;

        // Check traits are displayed
        const traitsList = popup.querySelector('.popup__traits-list');
        const traitsItems = Array.from(traitsList.querySelectorAll('li'));
        const traitsText = traitsItems.map(li => li.textContent);
        
        expect(traitsItems.length).toBe(character.traits.length);
        character.traits.forEach(trait => {
          expect(traitsText).toContain(trait);
        });
        
        const traitsPresent = traitsItems.length === character.traits.length &&
                             character.traits.every(trait => traitsText.includes(trait));

        // Clean up
        popupManager.close();

        return namePresent && housePresent && rolePresent && descriptionPresent && traitsPresent;
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 3: Single popup invariant
   * Validates: Requirements 2.5
   */
  test('Property 3: only one popup can be open at a time', () => {
    fc.assert(
      fc.property(
        fc.array(completeCharacterGenerator(), { minLength: 2, maxLength: 5 }),
        (characters) => {
          // Open multiple popups in sequence
          characters.forEach(character => {
            popupManager.open(character);
            
            // After each open, verify only one popup is open
            expect(popupManager.isOpen()).toBe(true);
            
            // Verify the popup shows the most recent character
            const title = document.querySelector('#popup-title');
            expect(title.textContent).toBe(character.name);
          });

          // At the end, only one popup should be open
          const isOnlyOneOpen = popupManager.isOpen() === true;
          
          // The popup should show the last character
          const title = document.querySelector('#popup-title');
          const lastCharacter = characters[characters.length - 1];
          const showsLastCharacter = title.textContent === lastCharacter.name;

          // Clean up
          popupManager.close();
          expect(popupManager.isOpen()).toBe(false);

          return isOnlyOneOpen && showsLastCharacter;
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Property 4: Modal background blocking
   * Validates: Requirements 2.3
   */
  test('Property 4: popup prevents interaction with background content when open', () => {
    fc.assert(
      fc.property(completeCharacterGenerator(), (character) => {
        // Create some background interactive elements
        const backgroundButton = document.createElement('button');
        backgroundButton.id = 'background-button';
        backgroundButton.textContent = 'Background Button';
        document.body.appendChild(backgroundButton);

        const backgroundLink = document.createElement('a');
        backgroundLink.id = 'background-link';
        backgroundLink.href = '#';
        backgroundLink.textContent = 'Background Link';
        document.body.appendChild(backgroundLink);

        // Open popup
        popupManager.open(character);

        const popup = document.getElementById('character-popup');
        
        // Verify popup is open
        expect(popupManager.isOpen()).toBe(true);
        expect(popup.hasAttribute('hidden')).toBe(false);

        // Check that body scroll is prevented (indicates background blocking)
        const bodyScrollBlocked = document.body.style.overflow === 'hidden';

        // Check that popup has proper modal attributes
        const hasModalRole = popup.getAttribute('role') === 'dialog';
        const hasAriaModal = popup.getAttribute('aria-modal') === 'true';

        // Check that overlay exists and is visible
        const overlay = popup.querySelector('.popup__overlay');
        const overlayExists = overlay !== null;
        
        // Verify overlay has aria-hidden (indicating it's decorative/blocking)
        const overlayHasAriaHidden = overlay.getAttribute('aria-hidden') === 'true';

        // Clean up
        popupManager.close();
        document.body.removeChild(backgroundButton);
        document.body.removeChild(backgroundLink);

        // Verify body scroll is restored after close
        const bodyScrollRestored = document.body.style.overflow === '';

        return bodyScrollBlocked && 
               hasModalRole && 
               hasAriaModal && 
               overlayExists && 
               overlayHasAriaHidden &&
               bodyScrollRestored;
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 5: Popup close mechanisms
   * Validates: Requirements 3.2, 3.3, 3.4
   */
  test('Property 5: all three close mechanisms (close button, Escape key, overlay click) successfully close the popup', () => {
    fc.assert(
      fc.property(
        completeCharacterGenerator(),
        fc.constantFrom('closeButton', 'escapeKey', 'overlayClick'),
        (character, closeMechanism) => {
          // Open popup
          popupManager.open(character);
          expect(popupManager.isOpen()).toBe(true);

          const popup = document.getElementById('character-popup');
          
          // Test the specified close mechanism
          if (closeMechanism === 'closeButton') {
            // Simulate close button click
            const closeButton = popup.querySelector('.popup__close');
            expect(closeButton).not.toBeNull();
            closeButton.click();
          } else if (closeMechanism === 'escapeKey') {
            // Simulate Escape key press
            const escapeEvent = new KeyboardEvent('keydown', {
              key: 'Escape',
              bubbles: true,
              cancelable: true
            });
            document.dispatchEvent(escapeEvent);
          } else if (closeMechanism === 'overlayClick') {
            // Simulate overlay click
            const overlay = popup.querySelector('.popup__overlay');
            expect(overlay).not.toBeNull();
            overlay.click();
          }

          // Verify popup is closed (state should be updated immediately)
          const isClosedImmediately = !popupManager.isOpen();
          expect(isClosedImmediately).toBe(true);

          return isClosedImmediately;
        }
      ),
      { numRuns: 100 }
    );
  });
});
