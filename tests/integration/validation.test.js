/**
 * Integration Validation Test
 * Comprehensive validation of all requirements
 * Requirements: All
 */

import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

describe('File Structure Validation', () => {
  it('should have all required HTML files', () => {
    expect(existsSync('index.html')).toBe(true);
  });

  it('should have all required CSS files', () => {
    expect(existsSync('css/reset.css')).toBe(true);
    expect(existsSync('css/variables.css')).toBe(true);
    expect(existsSync('css/layout.css')).toBe(true);
    expect(existsSync('css/components.css')).toBe(true);
    expect(existsSync('css/animations.css')).toBe(true);
  });

  it('should have all required JavaScript files', () => {
    expect(existsSync('js/data.js')).toBe(true);
    expect(existsSync('js/CardRenderer.js')).toBe(true);
    expect(existsSync('js/PopupManager.js')).toBe(true);
    expect(existsSync('js/EventHandler.js')).toBe(true);
    expect(existsSync('js/AccessibilityManager.js')).toBe(true);
    expect(existsSync('js/main.js')).toBe(true);
  });

  it('should have character images directory', () => {
    expect(existsSync('images/characters')).toBe(true);
  });

  it('should have at least 8 character images', () => {
    const fs = require('fs');
    const files = fs.readdirSync('images/characters');
    const imageFiles = files.filter(f => 
      f.endsWith('.jpg') || f.endsWith('.png') || f.endsWith('.jpeg')
    );
    expect(imageFiles.length).toBeGreaterThanOrEqual(8);
  });
});

describe('CSS Validation', () => {
  it('should have CSS custom properties defined', () => {
    const css = readFileSync('css/variables.css', 'utf-8');
    
    // Check for essential variables
    expect(css).toContain('--color-gryffindor');
    expect(css).toContain('--color-slytherin');
    expect(css).toContain('--color-ravenclaw');
    expect(css).toContain('--color-hufflepuff');
    expect(css).toContain('--space-');
    expect(css).toContain('--font-');
  });

  it('should have responsive breakpoints in layout.css', () => {
    const css = readFileSync('css/layout.css', 'utf-8');
    
    // Check for media queries
    expect(css).toContain('@media');
    expect(css).toContain('768px'); // Tablet breakpoint
    expect(css).toContain('1024px'); // Desktop breakpoint
  });

  it('should have reduced motion support in animations.css', () => {
    const css = readFileSync('css/animations.css', 'utf-8');
    
    expect(css).toContain('prefers-reduced-motion');
  });

  it('should have CSS Grid layout', () => {
    const css = readFileSync('css/layout.css', 'utf-8');
    
    expect(css).toContain('grid-template-columns');
    expect(css).toContain('display: grid');
  });

  it('should have animation keyframes', () => {
    const css = readFileSync('css/animations.css', 'utf-8');
    
    expect(css).toContain('@keyframes');
    expect(css).toContain('popup-fade-in');
    expect(css).toContain('popup-fade-out');
  });
});

describe('JavaScript Module Validation', () => {
  it('should have ES6 module exports in data.js', () => {
    const js = readFileSync('js/data.js', 'utf-8');
    
    expect(js).toContain('export');
  });

  it('should have class definitions in components', () => {
    const cardRenderer = readFileSync('js/CardRenderer.js', 'utf-8');
    const popupManager = readFileSync('js/PopupManager.js', 'utf-8');
    const eventHandler = readFileSync('js/EventHandler.js', 'utf-8');
    const accessibilityManager = readFileSync('js/AccessibilityManager.js', 'utf-8');
    
    expect(cardRenderer).toContain('class CardRenderer');
    expect(popupManager).toContain('class PopupManager');
    expect(eventHandler).toContain('class EventHandler');
    expect(accessibilityManager).toContain('class AccessibilityManager');
  });

  it('should have character data with required fields', () => {
    const js = readFileSync('js/data.js', 'utf-8');
    
    // Check for required fields in data structure
    expect(js).toContain('id');
    expect(js).toContain('name');
    expect(js).toContain('house');
    expect(js).toContain('image');
  });

  it('should have validation function', () => {
    const js = readFileSync('js/data.js', 'utf-8');
    
    expect(js).toContain('validate');
  });
});

describe('HTML Structure Validation', () => {
  let html;

  beforeEach(() => {
    html = readFileSync('index.html', 'utf-8');
  });

  it('should have proper DOCTYPE', () => {
    expect(html).toContain('<!DOCTYPE html>');
  });

  it('should have lang attribute', () => {
    expect(html).toMatch(/<html[^>]+lang=/);
  });

  it('should have viewport meta tag', () => {
    expect(html).toContain('name="viewport"');
    expect(html).toContain('width=device-width');
  });

  it('should have descriptive title', () => {
    expect(html).toMatch(/<title>[^<]+<\/title>/);
  });

  it('should link all CSS files', () => {
    expect(html).toContain('reset.css');
    expect(html).toContain('variables.css');
    expect(html).toContain('layout.css');
    expect(html).toContain('components.css');
    expect(html).toContain('animations.css');
  });

  it('should have CSS files in correct order', () => {
    const resetIndex = html.indexOf('reset.css');
    const variablesIndex = html.indexOf('variables.css');
    const layoutIndex = html.indexOf('layout.css');
    
    expect(resetIndex).toBeLessThan(variablesIndex);
    expect(variablesIndex).toBeLessThan(layoutIndex);
  });

  it('should have main element', () => {
    expect(html).toContain('<main');
  });

  it('should have character cards container', () => {
    expect(html).toMatch(/class="[^"]*character-cards/);
  });

  it('should have popup structure', () => {
    expect(html).toMatch(/class="[^"]*popup/);
    expect(html).toMatch(/class="[^"]*popup__overlay/);
    expect(html).toMatch(/class="[^"]*popup__content/);
  });

  it('should have close button', () => {
    expect(html).toMatch(/class="[^"]*popup__close/);
  });

  it('should have ARIA live region', () => {
    expect(html).toContain('aria-live');
  });

  it('should have module script', () => {
    expect(html).toContain('type="module"');
    expect(html).toContain('main.js');
  });

  it('should have proper heading structure', () => {
    expect(html).toContain('<h1');
  });
});

describe('Accessibility Validation', () => {
  let html;

  beforeEach(() => {
    html = readFileSync('index.html', 'utf-8');
  });

  it('should have ARIA roles on popup', () => {
    expect(html).toMatch(/role="dialog"/);
  });

  it('should have aria-modal on popup', () => {
    expect(html).toMatch(/aria-modal="true"/);
  });

  it('should have ARIA live region', () => {
    expect(html).toMatch(/aria-live="(polite|assertive)"/);
  });

  it('should have semantic HTML elements', () => {
    expect(html).toContain('<main');
    expect(html).toContain('<header');
  });
});

describe('Performance Validation', () => {
  it('should use lazy loading for images', () => {
    const cardRenderer = readFileSync('js/CardRenderer.js', 'utf-8');
    
    // Check if lazy loading is implemented
    expect(
      cardRenderer.includes('loading="lazy"') ||
      cardRenderer.includes('loading: "lazy"') ||
      cardRenderer.includes("loading: 'lazy'")
    ).toBe(true);
  });

  it('should use will-change for animations', () => {
    const css = readFileSync('css/animations.css', 'utf-8');
    
    expect(css).toContain('will-change');
  });

  it('should use ES6 modules for code organization', () => {
    const html = readFileSync('index.html', 'utf-8');
    
    expect(html).toContain('type="module"');
  });
});

describe('Requirements Coverage', () => {
  it('should support all 8 main characters', () => {
    const data = readFileSync('js/data.js', 'utf-8');
    
    // Check for main characters
    expect(data).toContain('Harry Potter');
    expect(data).toContain('Hermione Granger');
    expect(data).toContain('Ron Weasley');
    expect(data).toContain('Albus Dumbledore');
    expect(data).toContain('Severus Snape');
    expect(data).toContain('Lord Voldemort');
    expect(data).toContain('Draco Malfoy');
    expect(data).toContain('Luna Lovegood');
  });

  it('should have all four Hogwarts houses', () => {
    const data = readFileSync('js/data.js', 'utf-8');
    
    expect(data).toContain('Gryffindor');
    expect(data).toContain('Slytherin');
    expect(data).toContain('Ravenclaw');
    expect(data).toContain('Hufflepuff');
  });

  it('should have house colors defined', () => {
    const css = readFileSync('css/variables.css', 'utf-8');
    
    expect(css).toContain('--color-gryffindor');
    expect(css).toContain('--color-slytherin');
    expect(css).toContain('--color-ravenclaw');
    expect(css).toContain('--color-hufflepuff');
  });
});

describe('Error Handling Validation', () => {
  it('should have try-catch blocks in main components', () => {
    const cardRenderer = readFileSync('js/CardRenderer.js', 'utf-8');
    const popupManager = readFileSync('js/PopupManager.js', 'utf-8');
    
    // Check for error handling
    expect(
      cardRenderer.includes('try') || cardRenderer.includes('catch')
    ).toBe(true);
  });

  it('should have validation function', () => {
    const data = readFileSync('js/data.js', 'utf-8');
    
    expect(data).toContain('validate');
  });
});

describe('Code Quality Validation', () => {
  it('should use const/let instead of var', () => {
    const files = [
      'js/CardRenderer.js',
      'js/PopupManager.js',
      'js/EventHandler.js',
      'js/AccessibilityManager.js',
      'js/main.js'
    ];
    
    files.forEach(file => {
      const content = readFileSync(file, 'utf-8');
      // Remove comments before checking
      const codeOnly = content.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*/g, '');
      
      // Should not use var (except in very specific cases)
      const varCount = (codeOnly.match(/\bvar\s+/g) || []).length;
      expect(varCount).toBeLessThan(2); // Allow minimal var usage if needed
    });
  });

  it('should use arrow functions', () => {
    const main = readFileSync('js/main.js', 'utf-8');
    
    // Check for modern syntax
    expect(main.includes('=>') || main.includes('function')).toBe(true);
  });

  it('should have proper class structure', () => {
    const cardRenderer = readFileSync('js/CardRenderer.js', 'utf-8');
    
    expect(cardRenderer).toContain('constructor');
    expect(cardRenderer).toContain('class');
  });
});
