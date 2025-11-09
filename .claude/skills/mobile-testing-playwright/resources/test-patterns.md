# Mobile Test Patterns

Comprehensive patterns for mobile testing with Playwright MCP.

## Touch Interaction Patterns
## Responsive Layout Patterns
## Performance Testing Patterns
## Accessibility Testing Patterns

---

## Touch Interaction Patterns

### Pattern 1: Touch Target Size Validation

**Problem:** Buttons too small for comfortable tapping.

**Test:**
```typescript
// 1. Navigate & resize
mcp__playwright__browser_resize({ width: 393, height: 852 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })

// 2. Snapshot to identify elements
mcp__playwright__browser_snapshot()
// Look for: Button dimensions in accessibility tree

// 3. Manual verification from snapshot:
// - Check reported size (should be 44px+ minimum, 48px recommended)
// - Verify spacing between adjacent buttons (8px+ minimum)

// 4. Screenshot for visual verification
mcp__playwright__browser_take_screenshot({
  element: "button group",
  ref: "div-buttons",
  filename: "touch-targets.png"
})
```

---

### Pattern 2: Tap vs Long Press

**Problem:** Different actions for tap vs long press.

**Test:**
```typescript
// Standard tap
mcp__playwright__browser_click({
  element: "context menu trigger",
  ref: "btn-menu"
})

// Long press simulation (via hover + delay + click)
mcp__playwright__browser_hover({
  element: "item",
  ref: "div-item"
})
mcp__playwright__browser_wait_for({ time: 1 })
mcp__playwright__browser_click({
  element: "item",
  ref: "div-item"
})
```

---

### Pattern 3: Swipe Gesture Testing

**Problem:** Carousel/gallery not responding to swipes.

**Test:**
```typescript
// Horizontal swipe (carousel)
mcp__playwright__browser_snapshot() // Get initial state

mcp__playwright__browser_drag({
  startElement: "carousel left edge",
  startRef: "div-carousel",
  endElement: "carousel right edge",
  endRef: "div-carousel-end"
})

mcp__playwright__browser_snapshot() // Verify content changed
```

---

### Pattern 4: Scroll Position Testing

**Problem:** Page not scrolling smoothly on mobile.

**Test:**
```typescript
// Get initial scroll position
mcp__playwright__browser_evaluate({
  function: "() => window.scrollY"
})

// Scroll down via drag
mcp__playwright__browser_drag({
  startElement: "page top",
  startRef: "body",
  endElement: "page bottom target",
  endRef: "div-footer"
})

// Verify scroll occurred
mcp__playwright__browser_evaluate({
  function: "() => window.scrollY"
})
```

---

### Pattern 5: Active State Verification

**Problem:** No visual feedback when tapping buttons.

**Test:**
```typescript
// Take before screenshot
mcp__playwright__browser_take_screenshot({
  element: "button",
  ref: "btn-submit",
  filename: "button-default.png"
})

// Click button
mcp__playwright__browser_click({
  element: "button",
  ref: "btn-submit"
})

// Immediately screenshot (active state)
mcp__playwright__browser_take_screenshot({
  element: "button",
  ref: "btn-submit",
  filename: "button-active.png"
})

// Compare: Should show visual feedback (darker bg, border, etc.)
```

---

## Responsive Layout Patterns

### Pattern 6: Breakpoint Testing

**Problem:** Layout breaks at specific viewport sizes.

**Test:**
```typescript
const breakpoints = [
  { name: "Mobile S", width: 320, height: 568 },
  { name: "Mobile M", width: 375, height: 667 },
  { name: "Mobile L", width: 414, height: 896 },
  { name: "Tablet", width: 768, height: 1024 },
  { name: "Desktop", width: 1024, height: 768 }
];

for (const bp of breakpoints) {
  // Resize to breakpoint
  mcp__playwright__browser_resize({
    width: bp.width,
    height: bp.height
  })

  // Wait for layout stabilization
  mcp__playwright__browser_wait_for({ time: 0.5 })

  // Snapshot structure
  mcp__playwright__browser_snapshot()

  // Screenshot visual
  mcp__playwright__browser_take_screenshot({
    filename: `layout-${bp.name}-${bp.width}px.png`,
    fullPage: true
  })
}

// Manual review: Check layouts adapt correctly
```

---

### Pattern 7: Mobile Menu Testing

**Problem:** Mobile menu not appearing/disappearing correctly.

**Test:**
```typescript
// Mobile viewport
mcp__playwright__browser_resize({ width: 375, height: 667 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })

// Verify hamburger menu visible
mcp__playwright__browser_snapshot()
// Check: Hamburger button present, desktop nav absent

// Open mobile menu
mcp__playwright__browser_click({
  element: "hamburger menu button",
  ref: "button-menu"
})

// Verify menu opened
mcp__playwright__browser_wait_for({ text: "Navigation" })
mcp__playwright__browser_snapshot()

// Desktop viewport
mcp__playwright__browser_resize({ width: 1024, height: 768 })

// Verify desktop nav visible, mobile menu hidden
mcp__playwright__browser_snapshot()
// Check: Desktop nav present, hamburger absent
```

---

### Pattern 8: Grid/Column Reflow

**Problem:** Grid columns not adjusting for mobile.

**Test:**
```typescript
// Desktop: 3 columns
mcp__playwright__browser_resize({ width: 1024, height: 768 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000/products" })
mcp__playwright__browser_snapshot()
// Verify: 3 columns in grid

// Tablet: 2 columns
mcp__playwright__browser_resize({ width: 768, height: 1024 })
mcp__playwright__browser_snapshot()
// Verify: 2 columns in grid

// Mobile: 1 column
mcp__playwright__browser_resize({ width: 375, height: 667 })
mcp__playwright__browser_snapshot()
// Verify: 1 column in grid

// Screenshot each
mcp__playwright__browser_take_screenshot({
  filename: "grid-mobile-1col.png"
})
```

---

### Pattern 9: Text Readability

**Problem:** Text too small on mobile.

**Test:**
```typescript
mcp__playwright__browser_resize({ width: 375, height: 667 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000/article" })

// Get font size
mcp__playwright__browser_evaluate({
  element: "article text",
  ref: "p-content",
  function: "(el) => window.getComputedStyle(el).fontSize"
})

// Verify: Font size >= 16px for body text
// Screenshot for visual check
mcp__playwright__browser_take_screenshot({
  element: "article",
  ref: "article-main",
  filename: "text-mobile.png"
})
```

---

### Pattern 10: Image Responsiveness

**Problem:** Images overflow on mobile or too small.

**Test:**
```typescript
mcp__playwright__browser_resize({ width: 375, height: 667 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })

// Check image dimensions
mcp__playwright__browser_evaluate({
  element: "hero image",
  ref: "img-hero",
  function: "(img) => ({ width: img.clientWidth, height: img.clientHeight, natural: img.naturalWidth })"
})

// Verify:
// - Image width <= viewport width
// - Aspect ratio maintained
// - Appropriate resolution loaded

mcp__playwright__browser_take_screenshot({
  element: "hero section",
  ref: "section-hero",
  filename: "hero-mobile.png"
})
```

---

## Performance Testing Patterns

### Pattern 11: Load Time Measurement

**Problem:** Page loads slowly on mobile.

**Test:**
```typescript
// Start timer
const startTime = Date.now()

// Navigate
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })

// Wait for key content
mcp__playwright__browser_wait_for({ text: "Welcome" })

// Calculate load time
const loadTime = Date.now() - startTime
console.log(`Load time: ${loadTime}ms`)

// Target: < 3000ms on mobile
```

---

### Pattern 12: Console Error Detection

**Problem:** JavaScript errors on mobile devices.

**Test:**
```typescript
mcp__playwright__browser_resize({ width: 393, height: 852 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })

// Wait for page to fully load
mcp__playwright__browser_wait_for({ time: 3 })

// Check for errors
mcp__playwright__browser_console_messages({ onlyErrors: true })

// Verify: No console errors
```

---

### Pattern 13: Network Request Verification

**Problem:** Too many/large assets loading on mobile.

**Test:**
```typescript
mcp__playwright__browser_resize({ width: 393, height: 852 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })

// Wait for page load
mcp__playwright__browser_wait_for({ time: 3 })

// Get network requests
mcp__playwright__browser_network_requests()

// Analyze:
// - Total requests (aim for < 50)
// - Failed requests (should be 0)
// - Large assets (images > 500KB)
// - Mobile-optimized images loaded (not desktop sizes)
```

---

### Pattern 14: Layout Shift Detection

**Problem:** Content jumps during page load.

**Test:**
```typescript
// Navigate
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })

// Immediate snapshot
mcp__playwright__browser_snapshot()
mcp__playwright__browser_take_screenshot({
  filename: "initial.png"
})

// Wait for load
mcp__playwright__browser_wait_for({ time: 2 })

// Second snapshot
mcp__playwright__browser_snapshot()
mcp__playwright__browser_take_screenshot({
  filename: "final.png"
})

// Compare: Check if major layout changed unexpectedly
```

---

## Accessibility Testing Patterns

### Pattern 15: Touch Target Spacing

**Problem:** Buttons too close, accidental taps.

**Test:**
```typescript
mcp__playwright__browser_snapshot()

// From snapshot, manually verify:
// - Minimum 8px spacing between interactive elements
// - Buttons are 44px+ tall/wide
// - Adequate padding around tap targets

mcp__playwright__browser_take_screenshot({
  filename: "spacing-check.png"
})
```

---

### Pattern 16: Form Input Accessibility

**Problem:** Form fields hard to tap/focus on mobile.

**Test:**
```typescript
mcp__playwright__browser_resize({ width: 375, height: 667 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000/form" })

// Try tapping each form field
mcp__playwright__browser_click({
  element: "email input",
  ref: "input-email"
})

// Verify focus
mcp__playwright__browser_snapshot()

// Type to verify keyboard works
mcp__playwright__browser_type({
  element: "email input",
  ref: "input-email",
  text: "test@example.com"
})

// Repeat for all fields
```

---

### Pattern 17: Orientation Change

**Problem:** Layout breaks when rotating device.

**Test:**
```typescript
// Portrait
mcp__playwright__browser_resize({ width: 393, height: 852 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })
mcp__playwright__browser_snapshot()
mcp__playwright__browser_take_screenshot({
  filename: "portrait.png"
})

// Landscape
mcp__playwright__browser_resize({ width: 852, height: 393 })
mcp__playwright__browser_wait_for({ time: 0.5 })
mcp__playwright__browser_snapshot()
mcp__playwright__browser_take_screenshot({
  filename: "landscape.png"
})

// Verify: Both orientations work correctly
```

---

## Test Pattern Quick Reference

| Pattern | Use Case | Key Tool |
|---------|----------|----------|
| Touch Target | Verify button sizes | snapshot + screenshot |
| Swipe Gesture | Test carousels | drag |
| Breakpoint | Responsive layouts | resize + snapshot |
| Mobile Menu | Nav visibility | click + snapshot |
| Load Time | Performance | navigate + wait |
| Console Errors | JS errors | console_messages |
| Network | Asset loading | network_requests |
| Layout Shift | CLS issues | screenshot comparison |
| Orientation | Portrait/landscape | resize + snapshot |
| Form Inputs | Input accessibility | click + type |
