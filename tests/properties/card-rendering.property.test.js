/**
 * Property-based tests for card rendering
 * Feature: hp-character-cards
 */

import { describe, test, expect, beforeEach } from 'vitest';
import * as fc from 'fast-check';
import { CardRenderer } from '../../js/CardRenderer.js';

describe('Card Rendering Properties', () => {
  let container;

  beforeEach(() => {
    // Create a fresh container for each test
    container = document.createElement('div');
    container.id = 'container';
    document.body.appendChild(container);
  });

  /**
   * Generator for valid character objects with required fields
   */
  const validCharacterGenerator = () => fc.record({
    id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    name: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    house: fc.constantFrom('Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff'),
    image: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    role: fc.option(fc.string(), { nil: undefined }),
    description: fc.option(fc.string(), { nil: undefined }),
    traits: fc.option(fc.array(fc.string()), { nil: undefined })
  });

  /**
   * Property 1: Card rendering completeness
   * Validates: Requirements 1.2
   */
  test('Property 1: card rendering includes all required fields (name, image, house)', () => {
    fc.assert(
      fc.property(validCharacterGenerator(), (character) => {
        const renderer = new CardRenderer(container);
        const cardElement = renderer.createCardElement(character);

        // Check that card contains character name
        const nameInCard = cardElement.textContent.includes(character.name);
        expect(nameInCard).toBe(true);

        // Check that card contains character house
        const houseInCard = cardElement.textContent.includes(character.house);
        expect(houseInCard).toBe(true);

        // Check that card has an image with correct src
        const imageElement = cardElement.querySelector('img');
        expect(imageElement).not.toBeNull();
        expect(imageElement.src).toContain(character.image);
        expect(imageElement.alt).toBe(character.name);

        return nameInCard && houseInCard && imageElement !== null;
      }),
      { numRuns: 100 }
    );
  });

  /**
   * Property 12: Graceful degradation
   * Validates: Requirements 7.5, 8.5
   */
  test('Property 12: rendering handles missing optional fields without errors', () => {
    /**
     * Generator for characters with missing optional fields
     */
    const characterWithMissingOptionals = () => fc.record({
      id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
      name: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
      house: fc.constantFrom('Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff'),
      image: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
      // Explicitly test with missing optional fields
      role: fc.constant(undefined),
      description: fc.constant(undefined),
      traits: fc.oneof(
        fc.constant(undefined),
        fc.constant([]),
        fc.constant(null)
      )
    });

    fc.assert(
      fc.property(characterWithMissingOptionals(), (character) => {
        const renderer = new CardRenderer(container);
        
        // Should not throw an error
        let cardElement;
        let errorThrown = false;
        
        try {
          cardElement = renderer.createCardElement(character);
        } catch (error) {
          errorThrown = true;
        }

        expect(errorThrown).toBe(false);
        expect(cardElement).toBeDefined();
        
        // Card should still contain required fields
        expect(cardElement.textContent).toContain(character.name);
        expect(cardElement.textContent).toContain(character.house);
        
        const imageElement = cardElement.querySelector('img');
        expect(imageElement).not.toBeNull();

        return !errorThrown && cardElement !== undefined;
      }),
      { numRuns: 100 }
    );
  });
});
