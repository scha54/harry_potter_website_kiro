/**
 * AccessibilityManager Component
 * Responsible for ensuring WCAG 2.1 AA compliance
 */

export class AccessibilityManager {
  /**
   * Creates a new AccessibilityManager instance
   */
  constructor() {
    this.triggeringElement = null;
    this.focusableElements = [];
    this.firstFocusableElement = null;
    this.lastFocusableElement = null;
    this.trapActive = false;
    
    // Get or create ARIA live region for announcements
    this.liveRegion = document.querySelector('[role="status"][aria-live="polite"]');
    if (!this.liveRegion) {
      this.liveRegion = this.createLiveRegion();
    }
  }

  /**
   * Creates an ARIA live region for screen reader announcements
   * @returns {HTMLElement} The created live region element
   */
  createLiveRegion() {
    const region = document.createElement('div');
    region.className = 'sr-only';
    region.setAttribute('role', 'status');
    region.setAttribute('aria-live', 'polite');
    region.setAttribute('aria-atomic', 'true');
    document.body.appendChild(region);
    return region;
  }

  /**
   * Traps keyboard focus within a specific element
   * @param {HTMLElement} element - The element to trap focus within
   */
  trapFocus(element) {
    if (!element || !(element instanceof HTMLElement)) {
      console.warn('trapFocus requires a valid HTML element');
      return;
    }

    try {
      // Store the currently focused element (triggering element)
      this.triggeringElement = document.activeElement;

      // Get all focusable elements within the container
      this.focusableElements = this.getFocusableElements(element);
      
      if (this.focusableElements.length === 0) {
        console.warn('No focusable elements found in container');
        return;
      }

      this.firstFocusableElement = this.focusableElements[0];
      this.lastFocusableElement = this.focusableElements[this.focusableElements.length - 1];

      // Set up the focus trap
      this.trapActive = true;
      this.handleFocusTrap = this.handleFocusTrap.bind(this);
      element.addEventListener('keydown', this.handleFocusTrap);

      // Focus the first focusable element
      if (this.firstFocusableElement && typeof this.firstFocusableElement.focus === 'function') {
        this.firstFocusableElement.focus();
      }
    } catch (error) {
      console.error('Error trapping focus:', error);
      this.trapActive = false;
    }
  }

  /**
   * Releases the focus trap and restores focus to the triggering element
   */
  releaseFocus() {
    if (!this.trapActive) {
      return;
    }

    try {
      this.trapActive = false;

      // Remove event listener if it exists
      const popup = document.getElementById('character-popup');
      if (popup && this.handleFocusTrap) {
        popup.removeEventListener('keydown', this.handleFocusTrap);
      }

      // Restore focus to the triggering element
      if (this.triggeringElement && typeof this.triggeringElement.focus === 'function') {
        // Use setTimeout to ensure popup is fully closed before restoring focus
        setTimeout(() => {
          try {
            this.triggeringElement.focus();
            this.triggeringElement = null;
          } catch (error) {
            console.warn('Error restoring focus to triggering element:', error);
            this.triggeringElement = null;
          }
        }, 0);
      }

      // Clear stored elements
      this.focusableElements = [];
      this.firstFocusableElement = null;
      this.lastFocusableElement = null;
    } catch (error) {
      console.error('Error releasing focus:', error);
      this.trapActive = false;
    }
  }

  /**
   * Handles the focus trap logic when Tab or Shift+Tab is pressed
   * @param {KeyboardEvent} event - The keyboard event
   */
  handleFocusTrap(event) {
    if (event.key !== 'Tab') {
      return;
    }

    try {
      if (event.shiftKey) {
        // Shift + Tab: moving backwards
        if (document.activeElement === this.firstFocusableElement) {
          event.preventDefault();
          if (this.lastFocusableElement && typeof this.lastFocusableElement.focus === 'function') {
            this.lastFocusableElement.focus();
          }
        }
      } else {
        // Tab: moving forwards
        if (document.activeElement === this.lastFocusableElement) {
          event.preventDefault();
          if (this.firstFocusableElement && typeof this.firstFocusableElement.focus === 'function') {
            this.firstFocusableElement.focus();
          }
        }
      }
    } catch (error) {
      console.error('Error in focus trap handler:', error);
    }
  }

  /**
   * Gets all focusable elements within a container
   * @param {HTMLElement} container - The container to search within
   * @returns {HTMLElement[]} Array of focusable elements
   */
  getFocusableElements(container) {
    try {
      const focusableSelectors = [
        'a[href]',
        'button:not([disabled])',
        'textarea:not([disabled])',
        'input:not([disabled])',
        'select:not([disabled])',
        '[tabindex]:not([tabindex="-1"])'
      ].join(', ');

      const elements = container.querySelectorAll(focusableSelectors);
      return Array.from(elements).filter(element => {
        // Filter out hidden elements
        return element.offsetParent !== null;
      });
    } catch (error) {
      console.error('Error getting focusable elements:', error);
      return [];
    }
  }

  /**
   * Announces a message to screen readers using ARIA live regions
   * @param {string} message - The message to announce
   */
  announceToScreenReader(message) {
    if (!message || typeof message !== 'string') {
      return;
    }

    if (!this.liveRegion) {
      console.warn('Live region not available for announcements');
      return;
    }

    try {
      // Clear the live region first
      this.liveRegion.textContent = '';

      // Use setTimeout to ensure the screen reader picks up the change
      setTimeout(() => {
        try {
          this.liveRegion.textContent = message;
        } catch (error) {
          console.error('Error setting live region content:', error);
        }
      }, 100);

      // Clear the message after a delay to allow for future announcements
      setTimeout(() => {
        try {
          this.liveRegion.textContent = '';
        } catch (error) {
          console.error('Error clearing live region:', error);
        }
      }, 1000);
    } catch (error) {
      console.error('Error announcing to screen reader:', error);
    }
  }

  /**
   * Returns the currently stored triggering element
   * @returns {HTMLElement|null} The triggering element
   */
  getTriggeringElement() {
    return this.triggeringElement;
  }

  /**
   * Checks if focus trap is currently active
   * @returns {boolean} True if trap is active, false otherwise
   */
  isTrapActive() {
    return this.trapActive;
  }
}
