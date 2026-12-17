# Accessibility & responsive QA checklist

Use this checklist before submitting the project. A source-code review alone cannot certify WCAG conformance.

## Keyboard
- [ ] Tab order follows the visual and reading order.
- [ ] Skip link appears on focus and moves focus to the main content.
- [ ] All buttons, links, checkboxes and text fields work without a mouse.
- [ ] Focus is always visible and not hidden behind sticky content.

## Screen readers
- [ ] Page title and heading hierarchy are meaningful.
- [ ] Landmark navigation is clear.
- [ ] Icon-only controls have accessible names.
- [ ] Task completion and deletion are announced.
- [ ] Progress bar exposes min, max and current values.

## Visual access
- [ ] Text contrast meets WCAG 2.2 AA: 4.5:1 for normal text and 3:1 for large text.
- [ ] UI components and focus indicators have sufficient contrast.
- [ ] Content remains usable at 200% zoom.
- [ ] Information is not conveyed by color alone.
- [ ] Reduced-motion setting is respected.

## Responsive
- [ ] 320px, 375px, 560px, 768px, 1024px and 1440px viewports checked.
- [ ] No horizontal scrolling at 320px.
- [ ] Touch targets are comfortably usable.
- [ ] Task names truncate without hiding the checkbox or delete control.

## Performance
- [ ] Run Lighthouse for mobile and desktop.
- [ ] Check LCP, CLS and INP in a production-like build.
- [ ] Confirm no console errors and no failed network requests.
- [ ] Test with Google Fonts blocked to confirm fallback typography.

## Known scope
This project aims for accessible patterns but has not been independently certified. Contrast must be checked for each final rendered state, including dark mode.
