# HP Character Cards - Test Suite

This directory contains the test suite for the Harry Potter Character Cards application.

## Test Structure

```
tests/
├── unit/              # Unit tests for specific functions and components
├── properties/        # Property-based tests using fast-check
├── test-utils.js      # Shared test utilities and generators
└── README.md          # This file
```

## Testing Frameworks

- **Vitest**: Modern, fast test runner with ES modules support
- **fast-check**: Property-based testing library for JavaScript
- **jsdom**: DOM implementation for Node.js testing environment

## Running Tests

```bash
# Run all tests once
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with UI
npm run test:ui
```

## Test Types

### Unit Tests (`unit/`)

Unit tests verify specific examples, edge cases, and error conditions for individual functions and components. They test concrete scenarios with known inputs and expected outputs.

**Example:**
- Test that a specific character object passes validation
- Test that a card element has the correct structure
- Test that clicking a close button triggers the close function

### Property-Based Tests (`properties/`)

Property-based tests verify universal properties that should hold across all inputs. Each test runs 100 iterations with randomly generated data to find edge cases and ensure correctness.

**Example:**
- For ANY valid character, rendering should include name, image, and house
- For ANY open popup, all three close mechanisms should work
- For ANY character with missing optional fields, rendering should not throw errors

## Test Utilities (`test-utils.js`)

Shared utilities include:

- **Generators**: fast-check generators for character data, houses, strings, etc.
- **DOM Helpers**: Functions to create/cleanup test containers and mock elements
- **Event Helpers**: Functions to simulate clicks, keyboard events, and touch events
- **Assertion Helpers**: Common assertion patterns
- **Test Config**: Constants like NUM_RUNS (100), required fields, etc.

## Writing New Tests

### Property-Based Test Template

```javascript
/**
 * Feature: hp-character-cards, Property X: [Property Name]
 * Validates: Requirements X.Y
 */
test('Property X: [description]', () => {
  fc.assert(
    fc.property(generators.validCharacter(), (character) => {
      // Test logic here
      return true; // or use expect()
    }),
    { numRuns: testConfig.NUM_RUNS }
  );
});
```

### Unit Test Template

```javascript
test('[description of specific scenario]', () => {
  // Arrange
  const character = { /* specific test data */ };
  
  // Act
  const result = someFunction(character);
  
  // Assert
  expect(result).toBe(expectedValue);
});
```

## Test Coverage

Each correctness property from the design document has a corresponding property-based test:

1. ✅ Property 1: Card rendering completeness (Requirements 1.2)
2. ✅ Property 2: Popup content completeness (Requirements 2.2)
3. ✅ Property 3: Single popup invariant (Requirements 2.5)
4. ✅ Property 4: Modal background blocking (Requirements 2.3)
5. ✅ Property 5: Popup close mechanisms (Requirements 3.2, 3.3, 3.4)
6. ✅ Property 6: Keyboard accessibility (Requirements 4.1)
7. ✅ Property 7: ARIA attributes presence (Requirements 4.3)
8. ✅ Property 8: Focus trap in popup (Requirements 4.4)
9. ✅ Property 9: Focus restoration (Requirements 4.5)
10. ✅ Property 10: Event handler equivalence (Requirements 5.5)
11. ✅ Property 11: Data validation (Requirements 8.3)
12. ✅ Property 12: Graceful degradation (Requirements 7.5, 8.5)

## Best Practices

1. **Use shared generators**: Import from `test-utils.js` instead of duplicating
2. **Clean up DOM**: Always remove test elements after tests
3. **Isolate tests**: Each test should be independent
4. **Descriptive names**: Test names should clearly describe what is being tested
5. **Comment property tests**: Include feature name, property number, and requirements
6. **Run 100 iterations**: All property tests should use `{ numRuns: 100 }`

## Debugging Tests

```bash
# Run a specific test file
npm test tests/properties/data-validation.property.test.js

# Run tests matching a pattern
npm test -- --grep "Property 1"

# Run with verbose output
npm test -- --reporter=verbose
```

## Continuous Integration

Tests should pass before merging code. All property-based tests must complete 100 iterations successfully.
