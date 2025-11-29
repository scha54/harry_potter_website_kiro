# Test Infrastructure Setup Guide

## Installation

To set up the testing infrastructure, run:

```bash
npm install
```

This will install:
- **vitest** (v1.0.0+): Test runner
- **fast-check** (v3.15.0+): Property-based testing library
- **jsdom** (v23.0.0+): DOM environment for Node.js

## Configuration Files

### package.json
- ✅ Configured with test scripts
- ✅ Dependencies listed in devDependencies
- ✅ Module type set to "module" for ES6 imports

### vitest.config.js
- ✅ Environment set to 'jsdom' for DOM testing
- ✅ Globals enabled for test functions

## Directory Structure

```
tests/
├── unit/              ✅ Created (empty, ready for unit tests)
├── properties/        ✅ Created (contains property-based tests)
│   ├── accessibility.property.test.js
│   ├── card-rendering.property.test.js
│   ├── data-validation.property.test.js
│   ├── event-handler.property.test.js
│   └── popup.property.test.js
├── test-utils.js      ✅ Created (shared utilities and generators)
├── README.md          ✅ Created (documentation)
└── SETUP.md           ✅ This file
```

## Test Utilities

The `test-utils.js` file provides:

### Generators
- `generators.validCharacter()` - Valid character with all required fields
- `generators.characterWithMissingOptionals()` - Character missing optional fields
- `generators.invalidCharacter()` - Invalid character missing required fields
- `generators.house()` - Random Hogwarts house
- `generators.nonEmptyString()` - Non-empty string generator

### DOM Helpers
- `domHelpers.createContainer()` - Create test container
- `domHelpers.cleanupContainer()` - Remove test container
- `domHelpers.createMockPopup()` - Create mock popup structure
- `domHelpers.hasAriaAttributes()` - Check ARIA attributes
- `domHelpers.isKeyboardAccessible()` - Check keyboard accessibility

### Event Helpers
- `eventHelpers.click()` - Simulate click event
- `eventHelpers.keyboard()` - Simulate keyboard event
- `eventHelpers.touch()` - Simulate touch event

### Assertion Helpers
- `assertHelpers.doesNotThrow()` - Assert no error thrown
- `assertHelpers.containsText()` - Assert element contains text
- `assertHelpers.hasClass()` - Assert element has class

### Configuration
- `testConfig.NUM_RUNS` - 100 (iterations for property tests)
- `testConfig.HOUSES` - Array of house names
- `testConfig.REQUIRED_FIELDS` - Required character fields
- `testConfig.OPTIONAL_FIELDS` - Optional character fields

## Verification

After installation, verify the setup:

```bash
# Run all tests
npm test

# Run in watch mode
npm run test:watch

# Run with UI
npm run test:ui
```

All tests should pass with 100 iterations per property-based test.

## Next Steps

1. ✅ Install dependencies: `npm install`
2. ✅ Run tests to verify: `npm test`
3. ✅ Add unit tests in `tests/unit/` as needed
4. ✅ Use shared utilities from `test-utils.js`

## Troubleshooting

### Module not found errors
- Ensure `"type": "module"` is in package.json
- Check that all imports use `.js` extensions

### DOM not available
- Verify `vitest.config.js` has `environment: 'jsdom'`
- Ensure jsdom is installed

### Property tests failing
- Check that generators produce valid data
- Verify NUM_RUNS is set to 100
- Review test logic against design document properties

## Task Completion Checklist

- ✅ Vitest installed and configured
- ✅ fast-check installed and configured
- ✅ jsdom installed and configured
- ✅ Test scripts configured in package.json
- ✅ Test directory structure created (unit/, properties/)
- ✅ Test utilities and helpers created (test-utils.js)
- ✅ Documentation created (README.md, SETUP.md)
- ✅ All existing property tests use proper structure
- ✅ Configuration follows design document requirements
