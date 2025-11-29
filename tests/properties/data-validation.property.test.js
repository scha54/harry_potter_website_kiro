/**
 * Property-based tests for character data validation
 * Feature: hp-character-cards, Property 11: Data validation
 * Validates: Requirements 8.3
 */

import { describe, test, expect } from 'vitest';
import * as fc from 'fast-check';
import { validateCharacter } from '../../js/data.js';

describe('Property 11: Data validation', () => {
  /**
   * Generator for valid character objects with all required fields
   */
  const validCharacterGenerator = () => fc.record({
    id: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    name: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    house: fc.constantFrom('Gryffindor', 'Slytherin', 'Ravenclaw', 'Hufflepuff'),
    image: fc.string({ minLength: 1 }).filter(s => s.trim().length > 0),
    // Optional fields
    role: fc.option(fc.string(), { nil: undefined }),
    description: fc.option(fc.string(), { nil: undefined }),
    traits: fc.option(fc.array(fc.string()), { nil: undefined })
  });

  /**
   * Generator for invalid character objects missing required fields
   */
  const invalidCharacterGenerator = () => fc.oneof(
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
    }),
    // Non-object values
    fc.oneof(
      fc.constant(null),
      fc.constant(undefined),
      fc.string(),
      fc.integer(),
      fc.array(fc.anything())
    )
  );

  test('valid characters with all required fields should pass validation', () => {
    fc.assert(
      fc.property(validCharacterGenerator(), (character) => {
        const result = validateCharacter(character);
        expect(result.valid).toBe(true);
        expect(result.errors).toHaveLength(0);
        return result.valid === true;
      }),
      { numRuns: 100 }
    );
  });

  test('invalid characters missing required fields should fail validation', () => {
    fc.assert(
      fc.property(invalidCharacterGenerator(), (character) => {
        const result = validateCharacter(character);
        expect(result.valid).toBe(false);
        expect(result.errors.length).toBeGreaterThan(0);
        return result.valid === false;
      }),
      { numRuns: 100 }
    );
  });

  test('validation should identify specific missing fields in error messages', () => {
    fc.assert(
      fc.property(
        fc.constantFrom('id', 'name', 'house', 'image'),
        (missingField) => {
          // Create a character missing the specified field
          const character = {
            id: 'test-id',
            name: 'Test Name',
            house: 'Gryffindor',
            image: 'test.jpg'
          };
          delete character[missingField];

          const result = validateCharacter(character);
          expect(result.valid).toBe(false);
          expect(result.errors.some(err => err.includes(missingField))).toBe(true);
          return result.errors.some(err => err.includes(missingField));
        }
      ),
      { numRuns: 100 }
    );
  });
});
