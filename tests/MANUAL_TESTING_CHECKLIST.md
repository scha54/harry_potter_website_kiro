# Manual Testing Checklist

This checklist covers aspects that require manual verification beyond automated tests.

## Complete User Flow

### Page Load
- [ ] Page loads within 2 seconds on standard broadband
- [ ] All 8 character cards are visible
- [ ] Character images load correctly
- [ ] No console errors on page load
- [ ] Layout appears correctly structured

### Card Interaction
- [ ] Hovering over a card shows visual feedback
- [ ] Clicking a card opens the popup
- [ ] Popup displays character name, house, role, description, and traits
- [ ] Popup animation is smooth (fade-in)
- [ ] Background content is blocked/dimmed

### Popup Closing
- [ ] Close button (X) closes the popup
- [ ] Clicking overlay closes the popup
- [ ] Pressing Escape key closes the popup
- [ ] Popup close animation is smooth (fade-out)
- [ ] Only one popup can be open at a time

## Keyboard Navigation

### Tab Navigation
- [ ] Tab key moves focus through all cards in logical order
- [ ] Focus indicators are clearly visible (2px outline)
- [ ] Tab reaches the close button when popup is open
- [ ] Shift+Tab moves focus backwards correctly

### Keyboard Activation
- [ ] Enter key on a card opens the popup
- [ ] Space key on a card opens the popup
- [ ] Escape key closes the popup
- [ ] Enter/Space on close button closes popup

### Focus Management
- [ ] When popup opens, focus moves to popup
- [ ] Tab key cycles only within popup (focus trap)
- [ ] When popup closes, focus returns to the card that opened it
- [ ] Focus never gets lost or stuck

## Accessibility

### Screen Reader Testing (NVDA/JAWS/VoiceOver)
- [ ] Page title is announced
- [ ] Character cards are announced with proper labels
- [ ] Card house affiliation is announced
- [ ] Popup opening is announced
- [ ] Popup content is read in logical order
- [ ] Close button is announced with clear label
- [ ] ARIA live region announces popup state changes

### ARIA Attributes
- [ ] Cards have role="button" or are button elements
- [ ] Cards have aria-label with character name
- [ ] Popup has role="dialog"
- [ ] Popup has aria-modal="true"
- [ ] Close button has aria-label="Close"
- [ ] Images have descriptive alt text

### Color Contrast
- [ ] Text on cards meets 4.5:1 contrast ratio
- [ ] Text in popup meets 4.5:1 contrast ratio
- [ ] Focus indicators have sufficient contrast
- [ ] House colors are distinguishable

### Touch Targets
- [ ] All interactive elements are at least 44x44px
- [ ] Cards are easy to tap on mobile
- [ ] Close button is easy to tap
- [ ] No accidental activations

## Responsive Design

### Mobile (< 768px)
- [ ] Cards display in single column
- [ ] Popup is full-screen or near-full-screen
- [ ] Text is readable without zooming
- [ ] Images scale appropriately
- [ ] Touch interactions work smoothly
- [ ] No horizontal scrolling

### Tablet (768px - 1024px)
- [ ] Cards display in 2-3 column grid
- [ ] Popup is centered with appropriate size
- [ ] Layout adapts smoothly when rotating device
- [ ] Touch and mouse interactions both work

### Desktop (> 1024px)
- [ ] Cards display in 4 column grid
- [ ] Popup is centered and sized appropriately
- [ ] Hover effects work on cards
- [ ] Layout uses available space well

### Breakpoint Transitions
- [ ] Layout transitions smoothly when resizing
- [ ] No layout breaks or overlaps at any size
- [ ] Images maintain aspect ratio
- [ ] Text remains readable at all sizes

## Browser Compatibility

### Chrome (latest)
- [ ] All features work correctly
- [ ] Animations are smooth
- [ ] No console errors
- [ ] Performance is good

### Firefox (latest)
- [ ] All features work correctly
- [ ] Animations are smooth
- [ ] No console errors
- [ ] Performance is good

### Safari (latest)
- [ ] All features work correctly
- [ ] Animations are smooth
- [ ] No console errors
- [ ] Performance is good

### Edge (latest)
- [ ] All features work correctly
- [ ] Animations are smooth
- [ ] No console errors
- [ ] Performance is good

## Performance

### Loading Performance
- [ ] Initial page load is fast (< 2 seconds)
- [ ] Images load progressively
- [ ] Lazy loading works for off-screen images
- [ ] No layout shift during load

### Runtime Performance
- [ ] Animations run at 60fps
- [ ] No jank when opening/closing popup
- [ ] Scrolling is smooth
- [ ] No memory leaks after multiple interactions

### Network Performance
- [ ] Page works on slow 3G connection
- [ ] Images are appropriately sized
- [ ] CSS and JS files are minified (for production)
- [ ] No unnecessary network requests

## Error Handling

### Missing Data
- [ ] Missing optional fields show placeholder text
- [ ] Missing images show fallback placeholder
- [ ] Invalid character data is logged but doesn't break page

### Edge Cases
- [ ] Rapid clicking doesn't cause issues
- [ ] Multiple popup open attempts are handled
- [ ] Keyboard and mouse interactions don't conflict
- [ ] Page works with JavaScript disabled (graceful degradation)

## Reduced Motion

### prefers-reduced-motion
- [ ] With reduced motion enabled, animations are minimal
- [ ] Popup still opens/closes but without animation
- [ ] Transitions are instant or very brief
- [ ] Functionality is not affected

## Additional Checks

### Code Quality
- [ ] No console errors in any browser
- [ ] No console warnings
- [ ] HTML validates (W3C validator)
- [ ] CSS validates
- [ ] JavaScript has no linting errors

### Content
- [ ] All character information is accurate
- [ ] Images are appropriate and high quality
- [ ] Text is free of typos
- [ ] House colors match Harry Potter canon

### User Experience
- [ ] Interface is intuitive
- [ ] Visual design is appealing
- [ ] Interactions feel responsive
- [ ] Overall experience is smooth and polished

---

## Testing Notes

**Date:** _____________

**Tester:** _____________

**Browser/Device:** _____________

**Issues Found:**

1. 
2. 
3. 

**Overall Assessment:**

- [ ] Ready for production
- [ ] Minor issues to fix
- [ ] Major issues to fix
