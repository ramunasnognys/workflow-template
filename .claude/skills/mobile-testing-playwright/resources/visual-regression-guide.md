# Visual Regression Testing Guide

Complete guide to visual regression testing for mobile devices with Playwright MCP.

## Workflow Overview
## Baseline Management
## Screenshot Strategies
## Comparison Techniques
## Common Patterns

---

## Workflow Overview

### Standard Visual Regression Flow

```
1. Capture Baseline → 2. Make Changes → 3. Capture Current → 4. Compare → 5. Review Differences
```

**Phase 1: Initial Baseline Capture**
- Set device viewport
- Navigate to page
- Wait for stability
- Capture screenshot
- Store as baseline

**Phase 2: Development**
- Make code changes
- Test functionality

**Phase 3: Regression Testing**
- Capture new screenshots
- Compare against baseline
- Identify visual changes
- Approve or reject changes

---

## Baseline Management

### Creating Baselines

**Single Device Baseline:**
```typescript
// iPhone 14 Pro baseline
mcp__playwright__browser_resize({ width: 393, height: 852 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000/home" })
mcp__playwright__browser_wait_for({ time: 1 }) // Let page stabilize

mcp__playwright__browser_take_screenshot({
  filename: "baseline/home-iphone14pro.png",
  fullPage: true,
  type: "png"
})
```

**Multi-Device Baselines:**
```typescript
const devices = [
  { name: "iPhone14Pro", width: 393, height: 852 },
  { name: "Pixel7", width: 412, height: 915 },
  { name: "iPadPro11", width: 834, height: 1194 }
];

for (const device of devices) {
  mcp__playwright__browser_resize({
    width: device.width,
    height: device.height
  })

  mcp__playwright__browser_navigate({ url: "http://localhost:3000/home" })
  mcp__playwright__browser_wait_for({ time: 1 })

  mcp__playwright__browser_take_screenshot({
    filename: `baseline/home-${device.name}.png`,
    fullPage: true,
    type: "png"
  })
}
```

**Multi-Page Baselines:**
```typescript
const pages = [
  { name: "home", url: "/", waitText: "Welcome" },
  { name: "products", url: "/products", waitText: "Products" },
  { name: "about", url: "/about", waitText: "About Us" }
];

mcp__playwright__browser_resize({ width: 393, height: 852 })

for (const page of pages) {
  mcp__playwright__browser_navigate({
    url: `http://localhost:3000${page.url}`
  })

  mcp__playwright__browser_wait_for({ text: page.waitText })
  mcp__playwright__browser_wait_for({ time: 1 })

  mcp__playwright__browser_take_screenshot({
    filename: `baseline/${page.name}-iphone14pro.png`,
    fullPage: true
  })
}
```

---

## Screenshot Strategies

### Full Page Screenshots

**When to use:**
- Testing complete page layouts
- Verifying scrollable content
- Checking footer visibility

```typescript
mcp__playwright__browser_take_screenshot({
  filename: "fullpage.png",
  fullPage: true
})
```

**Pros:**
- Captures entire page
- Good for layout verification

**Cons:**
- Large file sizes
- Slower to capture
- May include dynamic content (timestamps, ads)

---

### Viewport Screenshots

**When to use:**
- Testing above-the-fold content
- Fast regression checks
- Consistent comparison

```typescript
mcp__playwright__browser_take_screenshot({
  filename: "viewport.png"
  // fullPage: false (default)
})
```

**Pros:**
- Faster capture
- Smaller file size
- Consistent dimensions

**Cons:**
- Doesn't capture below fold
- May miss layout issues further down

---

### Element Screenshots

**When to use:**
- Testing specific components
- Isolated component testing
- Reducing false positives

```typescript
mcp__playwright__browser_snapshot() // Get element ref

mcp__playwright__browser_take_screenshot({
  element: "product card",
  ref: "div-product-card",
  filename: "component-product-card.png"
})
```

**Pros:**
- Focused testing
- Faster comparison
- Isolates components

**Cons:**
- Requires element identification
- May miss context issues

---

## Comparison Techniques

### Manual Visual Comparison

**Basic workflow:**

```typescript
// 1. Capture baseline
mcp__playwright__browser_take_screenshot({
  filename: "screenshots/baseline.png"
})

// 2. Make changes to code...

// 3. Capture current
mcp__playwright__browser_take_screenshot({
  filename: "screenshots/current.png"
})

// 4. Manually compare using image viewer
// Side-by-side comparison in file explorer/IDE
```

**Tools for manual comparison:**
- macOS Preview: Open both images
- VS Code: Image preview extension
- Dedicated image diff tools

---

### Side-by-Side Comparison

**Layout for easy comparison:**

```
Directory structure:
screenshots/
├── baseline/
│   ├── home-iphone14pro.png
│   ├── home-pixel7.png
│   └── home-ipadpro11.png
└── current/
    ├── home-iphone14pro.png
    ├── home-pixel7.png
    └── home-ipadpro11.png
```

**Review process:**
1. Open baseline and current side-by-side
2. Look for:
   - Layout shifts
   - Color changes
   - Font size differences
   - Spacing issues
   - Missing elements
   - Alignment problems

---

## Common Patterns

### Pattern 1: Component Regression Testing

**Test specific components across devices:**

```typescript
const devices = [
  { name: "iPhone14Pro", width: 393, height: 852 },
  { name: "Pixel7", width: 412, height: 915 }
];

const components = [
  { name: "header", ref: "header-main" },
  { name: "hero", ref: "section-hero" },
  { name: "footer", ref: "footer-main" }
];

for (const device of devices) {
  mcp__playwright__browser_resize({
    width: device.width,
    height: device.height
  })

  mcp__playwright__browser_navigate({ url: "http://localhost:3000" })
  mcp__playwright__browser_snapshot()

  for (const component of components) {
    mcp__playwright__browser_take_screenshot({
      element: component.name,
      ref: component.ref,
      filename: `current/${component.name}-${device.name}.png`
    })
  }
}
```

---

### Pattern 2: Responsive Breakpoint Testing

**Capture at all breakpoints:**

```typescript
const breakpoints = [
  { name: "mobile-s", width: 320, height: 568 },
  { name: "mobile-m", width: 375, height: 667 },
  { name: "mobile-l", width: 414, height: 896 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "desktop", width: 1024, height: 768 }
];

mcp__playwright__browser_navigate({ url: "http://localhost:3000" })

for (const bp of breakpoints) {
  mcp__playwright__browser_resize({
    width: bp.width,
    height: bp.height
  })

  mcp__playwright__browser_wait_for({ time: 0.5 })

  mcp__playwright__browser_take_screenshot({
    filename: `current/home-${bp.name}-${bp.width}px.png`,
    fullPage: true
  })
}
```

---

### Pattern 3: User Flow Visual Testing

**Test complete flow with visual verification:**

```typescript
mcp__playwright__browser_resize({ width: 393, height: 852 })

// Step 1: Homepage
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })
mcp__playwright__browser_wait_for({ time: 1 })
mcp__playwright__browser_take_screenshot({
  filename: "flow/01-homepage.png"
})

// Step 2: Click product
mcp__playwright__browser_click({
  element: "product card",
  ref: "product-1"
})
mcp__playwright__browser_wait_for({ text: "Product Details" })
mcp__playwright__browser_take_screenshot({
  filename: "flow/02-product-detail.png"
})

// Step 3: Add to cart
mcp__playwright__browser_click({
  element: "add to cart",
  ref: "button-add-to-cart"
})
mcp__playwright__browser_wait_for({ text: "Added to cart" })
mcp__playwright__browser_take_screenshot({
  filename: "flow/03-cart-confirmation.png"
})

// Step 4: View cart
mcp__playwright__browser_click({
  element: "cart icon",
  ref: "icon-cart"
})
mcp__playwright__browser_wait_for({ text: "Shopping Cart" })
mcp__playwright__browser_take_screenshot({
  filename: "flow/04-cart-page.png"
})
```

---

### Pattern 4: State Comparison

**Compare different UI states:**

```typescript
mcp__playwright__browser_resize({ width: 393, height: 852 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })

// State 1: Default
mcp__playwright__browser_take_screenshot({
  filename: "states/01-default.png"
})

// State 2: Hover (desktop only, use focus for mobile)
mcp__playwright__browser_click({
  element: "button",
  ref: "btn-primary"
})
mcp__playwright__browser_take_screenshot({
  filename: "states/02-focused.png"
})

// State 3: Error state
mcp__playwright__browser_click({
  element: "submit",
  ref: "btn-submit"
})
mcp__playwright__browser_wait_for({ text: "Error" })
mcp__playwright__browser_take_screenshot({
  filename: "states/03-error.png"
})

// State 4: Success state
// ... fill form correctly ...
mcp__playwright__browser_click({
  element: "submit",
  ref: "btn-submit"
})
mcp__playwright__browser_wait_for({ text: "Success" })
mcp__playwright__browser_take_screenshot({
  filename: "states/04-success.png"
})
```

---

### Pattern 5: Dark Mode Testing

**Compare light vs dark modes:**

```typescript
// Light mode baseline
mcp__playwright__browser_resize({ width: 393, height: 852 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })
mcp__playwright__browser_wait_for({ time: 1 })
mcp__playwright__browser_take_screenshot({
  filename: "theme/light-mode.png",
  fullPage: true
})

// Switch to dark mode (if toggle available)
mcp__playwright__browser_click({
  element: "theme toggle",
  ref: "button-theme-toggle"
})

mcp__playwright__browser_wait_for({ time: 0.5 })
mcp__playwright__browser_take_screenshot({
  filename: "theme/dark-mode.png",
  fullPage: true
})

// Compare both screenshots
```

---

## Best Practices

### 1. Wait for Stability

```typescript
// ✅ GOOD - Wait for content to load
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })
mcp__playwright__browser_wait_for({ text: "Welcome" })
mcp__playwright__browser_wait_for({ time: 1 }) // Additional stability wait
mcp__playwright__browser_take_screenshot({ filename: "stable.png" })

// ❌ BAD - Screenshot immediately
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })
mcp__playwright__browser_take_screenshot({ filename: "unstable.png" })
```

### 2. Hide Dynamic Content

```typescript
// Hide timestamps, counters, animations
mcp__playwright__browser_evaluate({
  function: `() => {
    document.querySelectorAll('.timestamp, .counter, .animated').forEach(el => {
      el.style.visibility = 'hidden';
    });
  }`
})

mcp__playwright__browser_take_screenshot({ filename: "clean.png" })
```

### 3. Use Consistent Naming

```
✅ GOOD naming:
baseline/home-iphone14pro-20250108.png
current/home-iphone14pro-20250115.png

❌ BAD naming:
screenshot1.png
test.png
img_final_final2.png
```

### 4. Organize by Purpose

```
screenshots/
├── baseline/        # Reference images
├── current/         # Current state
├── components/      # Component-specific
├── flows/          # User flow sequences
└── states/         # UI state variations
```

### 5. Document Expected Differences

When changes are intentional:
```
CHANGELOG.md:
- 2025-01-15: Updated button colors (see current/buttons-*.png)
- 2025-01-10: New header layout (see current/header-*.png)
```

---

## Troubleshooting

### Issue 1: Screenshots Don't Match but Look Identical

**Causes:**
- Font rendering differences
- Subpixel antialiasing
- Animation frames
- Dynamic timestamps

**Solutions:**
- Hide dynamic elements
- Wait longer for stability
- Use element screenshots (more consistent)

---

### Issue 2: Layout Shifts Between Captures

**Causes:**
- Web fonts loading
- Images loading
- Async content

**Solutions:**
```typescript
// Wait for fonts
mcp__playwright__browser_evaluate({
  function: "() => document.fonts.ready"
})

// Wait for images
mcp__playwright__browser_wait_for({ time: 2 })

// Then screenshot
mcp__playwright__browser_take_screenshot({ filename: "stable.png" })
```

---

### Issue 3: Large File Sizes

**Solutions:**
- Use JPEG for photos: `type: "jpeg"`
- Use viewport instead of fullPage
- Use element screenshots
- Optimize test coverage (don't screenshot everything)

---

## Quick Reference

| Technique | Use Case | File Size | Speed |
|-----------|----------|-----------|-------|
| Full page | Complete layout | Large | Slow |
| Viewport | Above fold | Medium | Fast |
| Element | Components | Small | Fast |
| Multi-device | Cross-device | Large | Slow |
| Breakpoint | Responsive | Large | Medium |
| User flow | E2E visual | Large | Slow |
