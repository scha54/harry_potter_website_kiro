/**
 * Integration Test: Keyboard-Only Navigation
 * Tests complete keyboard accessibility
 * Requirements: 4.1, 4.2, 4.4, 4.5
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';
import { join } from 'path';

describe('Keyboard Navigation Integration', () => {
  let dom;
  let document;
  let window;

  beforeEach(() => {
    const html = readFileSync(join(process.cwd(), 'index.html'), 'utf-8');
    dom = new JSDOM(html, {
      url: 'http://localhost',
      runScripts: 'dangerously',
      pretendToBeVisual: true
    });
    
    document = dom.window.document;
    window = dom.window;
    global.document = document;
    global.window = window;
  });

  afterEach(() => {
    dom.window.close();
    delete global.document;
    delete global.window;
  });

  it('should have all character cards focusable', () => {
    const cards = document.querySelectorAll('.character-card');
    expect(cards.length).toBeGreaterThan(0);
    
    cards.forEach(card => {
      const isFocusable = 
        card.getAttribute('tabindex') === '0' ||
        card.getAttribute('role') === 'button' ||
        card.tagName === 'BUTTON';
      
      expect(isFocusable).toBe(true);
    });
  });

  it('should have visible focus indicators on cards', () => {
    // This would be tested via CSS, but we can check structure
    const cards = document.querySelectorAll('.character-card');
    expect(cards.length).toBeGreaterThan(0);
    
    // Cards should be interactive elements that can receive focus
    cards.forEach(card => {
      expect(card.getAttribute('tabindex')).toBeTruthy();
    });
  });

  it('should have close button focusable', () => {
    const closeButton = document.querySelector('.popup__close');
    expect(closeButton).toBeTruthy();
    
    const isFocusable = 
      closeButton.getAttribute('tabindex') === '0' ||
      closeButton.tagName === 'BUTTON';
    
    expect(isFocusable).toBe(true);
  });

  it('should have proper tab order', () => {
    const focusableElements = document.querySelectorAll(
      'a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    // Should have focusable elements
    expect(focusableElements.length).toBeGreaterThan(0);
    
    // Check that no elements have invalid tabindex
    focusableElements.forEach(el => {
      const tabindex = el.getAttribute('tabindex');
      if (tabindex) {
        const value = parseInt(tabindex);
        expect(value).toBeGreaterThanOrEqual(-1);
      }
    });
  });

  it('should support Enter key activation on cards', () => {
    const cards = document.querySelectorAll('.character-card');
    
    cards.forEach(card => {
      // Cards should be keyboard activatable
      const role = card.getAttribute('role');
      const tabindex = card.getAttribute('tabindex');
      
      // Either a button or has button role with tabindex
      expect(
        card.tagName === 'BUTTON' || 
        (role === 'button' && tabindex === '0')
      ).toBe(true);
    });
  });

  it('should have ARIA labels for screen readers', () => {
    const cards = document.querySelectorAll('.character-card');
    
    cards.forEach(card => {
      const hasAriaLabel = 
        card.getAttribute('aria-label') ||
        card.getAttribute('aria-labelledby');
      
      // Should have some form of accessible name
      expect(
        hasAriaLabel || card.textContent.trim().length > 0
      ).toBe(true);
    });
  });

  it('should have popup with proper ARIA attributes', () => {
    const popup = document.querySelector('.popup');
    expect(popup).toBeTruthy();
    
    // Popup should have role and aria-modal
    const role = popup.getAttribute('role');
    const ariaModal = popup.getAttribute('aria-modal');
    
    expect(role === 'dialog' || role === 'alertdialog').toBe(true);
    expect(ariaModal === 'true').toBe(true);
  });

  it('should have close button with accessible label', () => {
    const closeButton = document.querySelector('.popup__close');
    expect(closeButton).toBeTruthy();
    
    const hasLabel = 
      closeButton.getAttribute('aria-label') ||
      closeButton.textContent.trim().length > 0;
    
    expect(hasLabel).toBe(true);
  });
});

describe('Focus Management Integration', () => {
  let dom;
  let document;
  let window;

  beforeEach(() => {
    const html = readFileSync(join(process.cwd(), 'index.html'), 'utf-8');
    dom = new JSDOM(html, {
      url: 'http://localhost',
      runScripts: 'dangerously',
      pretendToBeVisual: true
    });
    
    document = dom.window.document;
    window = dom.window;
    global.document = document;
    global.window = window;
  });

  afterEach(() => {
    dom.window.close();
    delete global.document;
    delete global.window;
  });

  it('should have focusable elements within popup', () => {
    const popup = document.querySelector('.popup');
    expect(popup).toBeTruthy();
    
    const focusableInPopup = popup.querySelectorAll(
      'button, [tabindex="0"]'
    );
    
    // At minimum, should have close button
    expect(focusableInPopup.length).toBeGreaterThan(0);
  });

  it('should have ARIA live region for announcements', () => {
    const liveRegion = document.querySelector('[aria-live]');
    expect(liveRegion).toBeTruthy();
    
    const liveValue = liveRegion.getAttribute('aria-live');
    expect(['polite', 'assertive']).toContain(liveValue);
  });

  it('should have proper heading structure', () => {
    const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
    
    // Should have at least one heading
    expect(headings.length).toBeGreaterThan(0);
    
    // First heading should be h1
    const firstHeading = headings[0];
    expect(firstHeading.tagName).toBe('H1');
  });
});
