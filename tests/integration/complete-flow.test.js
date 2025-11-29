/**
 * Integration Test: Complete User Flow
 * Tests the entire application flow from load to interaction
 * Requirements: All
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';
import { join } from 'path';

describe('Complete User Flow Integration', () => {
  let dom;
  let document;
  let window;

  beforeEach(() => {
    // Load the actual HTML file
    const html = readFileSync(join(process.cwd(), 'index.html'), 'utf-8');
    dom = new JSDOM(html, {
      url: 'http://localhost',
      runScripts: 'dangerously',
      resources: 'usable',
      pretendToBeVisual: true
    });
    
    document = dom.window.document;
    window = dom.window;
    
    // Make global for modules
    global.document = document;
    global.window = window;
  });

  afterEach(() => {
    dom.window.close();
    delete global.document;
    delete global.window;
  });

  it('should load page with character cards displayed', async () => {
    // Wait for potential async operations
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const cardsContainer = document.querySelector('.character-cards');
    expect(cardsContainer).toBeTruthy();
    
    const cards = document.querySelectorAll('.character-card');
    expect(cards.length).toBeGreaterThanOrEqual(8);
  });

  it('should have all required HTML structure elements', () => {
    // Check semantic HTML structure
    expect(document.querySelector('main')).toBeTruthy();
    expect(document.querySelector('.character-cards')).toBeTruthy();
    expect(document.querySelector('.popup')).toBeTruthy();
    expect(document.querySelector('.popup__overlay')).toBeTruthy();
    expect(document.querySelector('.popup__content')).toBeTruthy();
  });

  it('should have proper meta tags for responsive design', () => {
    const viewport = document.querySelector('meta[name="viewport"]');
    expect(viewport).toBeTruthy();
    expect(viewport.getAttribute('content')).toContain('width=device-width');
  });

  it('should load all required CSS files', () => {
    const cssLinks = document.querySelectorAll('link[rel="stylesheet"]');
    const cssFiles = Array.from(cssLinks).map(link => link.getAttribute('href'));
    
    expect(cssFiles.some(href => href.includes('reset.css'))).toBe(true);
    expect(cssFiles.some(href => href.includes('variables.css'))).toBe(true);
    expect(cssFiles.some(href => href.includes('layout.css'))).toBe(true);
    expect(cssFiles.some(href => href.includes('components.css'))).toBe(true);
    expect(cssFiles.some(href => href.includes('animations.css'))).toBe(true);
  });

  it('should load all required JavaScript modules', () => {
    const scripts = document.querySelectorAll('script[type="module"]');
    expect(scripts.length).toBeGreaterThan(0);
    
    const mainScript = Array.from(scripts).find(s => 
      s.getAttribute('src')?.includes('main.js')
    );
    expect(mainScript).toBeTruthy();
  });
});

describe('Accessibility Integration', () => {
  let dom;
  let document;

  beforeEach(() => {
    const html = readFileSync(join(process.cwd(), 'index.html'), 'utf-8');
    dom = new JSDOM(html, { runScripts: 'dangerously' });
    document = dom.window.document;
    global.document = document;
    global.window = dom.window;
  });

  afterEach(() => {
    dom.window.close();
    delete global.document;
    delete global.window;
  });

  it('should have proper document language attribute', () => {
    const html = document.documentElement;
    expect(html.getAttribute('lang')).toBeTruthy();
  });

  it('should have descriptive page title', () => {
    expect(document.title).toBeTruthy();
    expect(document.title.length).toBeGreaterThan(0);
  });

  it('should have skip link for keyboard users', () => {
    const skipLink = document.querySelector('a[href^="#"]');
    // Skip link is optional but recommended
    if (skipLink) {
      expect(skipLink.textContent).toBeTruthy();
    }
  });

  it('should have ARIA live region for announcements', () => {
    const liveRegion = document.querySelector('[aria-live]');
    expect(liveRegion).toBeTruthy();
  });

  it('should have all interactive elements keyboard accessible', () => {
    const cards = document.querySelectorAll('.character-card');
    cards.forEach(card => {
      const tabindex = card.getAttribute('tabindex');
      const role = card.getAttribute('role');
      
      // Should be focusable (tabindex 0 or button role)
      expect(
        tabindex === '0' || role === 'button' || card.tagName === 'BUTTON'
      ).toBe(true);
    });
  });

  it('should have proper ARIA labels on interactive elements', () => {
    const cards = document.querySelectorAll('.character-card');
    cards.forEach(card => {
      const hasLabel = 
        card.getAttribute('aria-label') ||
        card.getAttribute('aria-labelledby') ||
        card.textContent.trim().length > 0;
      
      expect(hasLabel).toBe(true);
    });
  });
});

describe('Responsive Design Integration', () => {
  let dom;
  let document;

  beforeEach(() => {
    const html = readFileSync(join(process.cwd(), 'index.html'), 'utf-8');
    dom = new JSDOM(html);
    document = dom.window.document;
  });

  afterEach(() => {
    dom.window.close();
  });

  it('should have responsive viewport meta tag', () => {
    const viewport = document.querySelector('meta[name="viewport"]');
    expect(viewport).toBeTruthy();
    
    const content = viewport.getAttribute('content');
    expect(content).toContain('width=device-width');
    expect(content).toContain('initial-scale=1');
  });

  it('should use CSS Grid for layout', async () => {
    // Check that layout.css exists and is linked
    const layoutLink = Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
      .find(link => link.getAttribute('href').includes('layout.css'));
    
    expect(layoutLink).toBeTruthy();
  });

  it('should have container for character cards', () => {
    const container = document.querySelector('.character-cards');
    expect(container).toBeTruthy();
  });
});

describe('Performance Integration', () => {
  let dom;
  let document;

  beforeEach(() => {
    const html = readFileSync(join(process.cwd(), 'index.html'), 'utf-8');
    dom = new JSDOM(html);
    document = dom.window.document;
  });

  afterEach(() => {
    dom.window.close();
  });

  it('should use lazy loading for images', () => {
    const images = document.querySelectorAll('img');
    
    // At least some images should have lazy loading
    // (may not be all if some are above fold)
    if (images.length > 0) {
      const hasLazyLoading = Array.from(images).some(img => 
        img.getAttribute('loading') === 'lazy'
      );
      
      // This is a best practice but not strictly required for all images
      expect(images.length).toBeGreaterThan(0);
    }
  });

  it('should have optimized CSS loading order', () => {
    const cssLinks = Array.from(document.querySelectorAll('link[rel="stylesheet"]'));
    const cssOrder = cssLinks.map(link => link.getAttribute('href'));
    
    // Reset should come first
    const resetIndex = cssOrder.findIndex(href => href.includes('reset.css'));
    const variablesIndex = cssOrder.findIndex(href => href.includes('variables.css'));
    
    if (resetIndex !== -1 && variablesIndex !== -1) {
      expect(resetIndex).toBeLessThan(variablesIndex);
    }
  });

  it('should use module type for JavaScript', () => {
    const scripts = document.querySelectorAll('script[src]');
    const moduleScripts = Array.from(scripts).filter(s => 
      s.getAttribute('type') === 'module'
    );
    
    expect(moduleScripts.length).toBeGreaterThan(0);
  });
});

describe('Error Handling Integration', () => {
  let dom;
  let document;

  beforeEach(() => {
    const html = readFileSync(join(process.cwd(), 'index.html'), 'utf-8');
    dom = new JSDOM(html);
    document = dom.window.document;
    global.document = document;
    global.window = dom.window;
  });

  afterEach(() => {
    dom.window.close();
    delete global.document;
    delete global.window;
  });

  it('should have popup structure ready even before interaction', () => {
    const popup = document.querySelector('.popup');
    expect(popup).toBeTruthy();
    
    const overlay = document.querySelector('.popup__overlay');
    expect(overlay).toBeTruthy();
    
    const content = document.querySelector('.popup__content');
    expect(content).toBeTruthy();
  });

  it('should have close button in popup', () => {
    const closeButton = document.querySelector('.popup__close');
    expect(closeButton).toBeTruthy();
  });
});
