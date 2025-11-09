# Mobile Test Scenarios

Real-world mobile testing scenarios with complete workflows.

## E-commerce Scenarios
## Authentication Scenarios
## Navigation Scenarios
## Form Scenarios
## Media Scenarios

---

## E-commerce Scenarios

### Scenario 1: Add Product to Cart (Mobile)

**User Story:** As a mobile user, I want to add a product to cart from product listing.

**Test:**
```typescript
// Setup: iPhone 14 Pro
mcp__playwright__browser_resize({ width: 393, height: 852 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000/products" })

// Step 1: View product listing
mcp__playwright__browser_snapshot()
mcp__playwright__browser_take_screenshot({
  filename: "01-product-listing.png"
})

// Step 2: Tap product card
mcp__playwright__browser_click({
  element: "first product card",
  ref: "product-card-1"
})

// Step 3: Verify product detail page loaded
mcp__playwright__browser_wait_for({ text: "Product Details" })
mcp__playwright__browser_snapshot()

// Step 4: Tap "Add to Cart" button
mcp__playwright__browser_click({
  element: "add to cart button",
  ref: "button-add-to-cart"
})

// Step 5: Verify success message
mcp__playwright__browser_wait_for({ text: "Added to cart" })
mcp__playwright__browser_snapshot()

// Step 6: Check cart icon updated
mcp__playwright__browser_take_screenshot({
  filename: "06-cart-updated.png"
})

// Step 7: Verify no console errors
mcp__playwright__browser_console_messages({ onlyErrors: true })
```

**Expected Results:**
- Product detail page loads < 2s
- Add to cart button is 48px+ tall
- Success feedback appears immediately
- Cart badge shows updated count
- No console errors

---

### Scenario 2: Complete Mobile Checkout

**User Story:** As a mobile user, I want to complete checkout flow.

**Test:**
```typescript
// Setup
mcp__playwright__browser_resize({ width: 393, height: 852 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000/cart" })

// Step 1: Review cart
mcp__playwright__browser_snapshot()

// Step 2: Tap "Checkout" button
mcp__playwright__browser_click({
  element: "proceed to checkout button",
  ref: "button-checkout"
})

// Step 3: Fill shipping form
mcp__playwright__browser_fill_form({
  fields: [
    { name: "name", type: "textbox", ref: "input-name", value: "John Doe" },
    { name: "address", type: "textbox", ref: "input-address", value: "123 Main St" },
    { name: "city", type: "textbox", ref: "input-city", value: "Portland" },
    { name: "zip", type: "textbox", ref: "input-zip", value: "97201" }
  ]
})

// Step 4: Continue to payment
mcp__playwright__browser_click({
  element: "continue button",
  ref: "button-continue"
})

// Step 5: Enter payment (test mode)
mcp__playwright__browser_fill_form({
  fields: [
    { name: "card number", type: "textbox", ref: "input-card", value: "4242424242424242" },
    { name: "expiry", type: "textbox", ref: "input-expiry", value: "12/25" },
    { name: "cvc", type: "textbox", ref: "input-cvc", value: "123" }
  ]
})

// Step 6: Place order
mcp__playwright__browser_click({
  element: "place order button",
  ref: "button-place-order"
})

// Step 7: Verify confirmation
mcp__playwright__browser_wait_for({ text: "Order confirmed" })
mcp__playwright__browser_snapshot()
mcp__playwright__browser_take_screenshot({
  filename: "order-confirmation.png"
})
```

---

## Authentication Scenarios

### Scenario 3: Mobile Login Flow

**User Story:** As a mobile user, I want to log in to my account.

**Test:**
```typescript
// Setup: Standard mobile size
mcp__playwright__browser_resize({ width: 375, height: 667 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000/login" })

// Step 1: View login page
mcp__playwright__browser_snapshot()

// Step 2: Fill email
mcp__playwright__browser_click({
  element: "email input",
  ref: "input-email"
})
mcp__playwright__browser_type({
  element: "email input",
  ref: "input-email",
  text: "test@example.com"
})

// Step 3: Fill password
mcp__playwright__browser_click({
  element: "password input",
  ref: "input-password"
})
mcp__playwright__browser_type({
  element: "password input",
  ref: "input-password",
  text: "password123"
})

// Step 4: Tap login button
mcp__playwright__browser_click({
  element: "login button",
  ref: "button-login"
})

// Step 5: Verify redirect to dashboard
mcp__playwright__browser_wait_for({ text: "Dashboard" })
mcp__playwright__browser_snapshot()

// Step 6: Verify user menu appears
mcp__playwright__browser_take_screenshot({
  filename: "logged-in-state.png"
})
```

---

### Scenario 4: Mobile Registration

**User Story:** As a new user, I want to create an account on mobile.

**Test:**
```typescript
mcp__playwright__browser_resize({ width: 393, height: 852 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000/register" })

// Fill registration form
mcp__playwright__browser_fill_form({
  fields: [
    { name: "name", type: "textbox", ref: "input-name", value: "Jane Smith" },
    { name: "email", type: "textbox", ref: "input-email", value: "jane@example.com" },
    { name: "password", type: "textbox", ref: "input-password", value: "secure123" },
    { name: "confirm password", type: "textbox", ref: "input-confirm", value: "secure123" },
    { name: "terms", type: "checkbox", ref: "checkbox-terms", value: "true" }
  ]
})

// Submit
mcp__playwright__browser_click({
  element: "create account button",
  ref: "button-register"
})

// Verify welcome message
mcp__playwright__browser_wait_for({ text: "Welcome" })
mcp__playwright__browser_snapshot()
```

---

## Navigation Scenarios

### Scenario 5: Hamburger Menu Navigation

**User Story:** As a mobile user, I want to navigate using the mobile menu.

**Test:**
```typescript
mcp__playwright__browser_resize({ width: 375, height: 667 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })

// Verify hamburger menu visible
mcp__playwright__browser_snapshot()

// Open menu
mcp__playwright__browser_click({
  element: "hamburger menu button",
  ref: "button-hamburger"
})

// Wait for menu animation
mcp__playwright__browser_wait_for({ text: "Navigation Menu" })
mcp__playwright__browser_snapshot()

// Take screenshot of open menu
mcp__playwright__browser_take_screenshot({
  filename: "mobile-menu-open.png"
})

// Click menu item
mcp__playwright__browser_click({
  element: "Products menu item",
  ref: "nav-link-products"
})

// Verify navigation
mcp__playwright__browser_wait_for({ text: "Products" })
mcp__playwright__browser_snapshot()

// Verify menu closed
mcp__playwright__browser_take_screenshot({
  filename: "menu-closed-after-nav.png"
})
```

---

### Scenario 6: Tab Bar Navigation (Mobile App Style)

**User Story:** As a mobile user, I want to navigate using bottom tab bar.

**Test:**
```typescript
mcp__playwright__browser_resize({ width: 393, height: 852 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })

// Verify tab bar at bottom
mcp__playwright__browser_snapshot()

// Tap each tab
const tabs = ["Home", "Search", "Favorites", "Profile"];
for (const tab of tabs) {
  mcp__playwright__browser_click({
    element: `${tab} tab`,
    ref: `tab-${tab.toLowerCase()}`
  })

  mcp__playwright__browser_wait_for({ text: tab })
  mcp__playwright__browser_snapshot()

  mcp__playwright__browser_take_screenshot({
    filename: `tab-${tab.toLowerCase()}.png`
  })
}
```

---

## Form Scenarios

### Scenario 7: Multi-Step Form on Mobile

**User Story:** As a mobile user, I want to complete a multi-step form.

**Test:**
```typescript
mcp__playwright__browser_resize({ width: 375, height: 667 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000/survey" })

// Step 1: Personal info
mcp__playwright__browser_fill_form({
  fields: [
    { name: "first name", type: "textbox", ref: "input-fname", value: "John" },
    { name: "last name", type: "textbox", ref: "input-lname", value: "Doe" }
  ]
})

mcp__playwright__browser_click({
  element: "next button",
  ref: "button-next-1"
})

// Step 2: Contact info
mcp__playwright__browser_wait_for({ text: "Contact Information" })
mcp__playwright__browser_fill_form({
  fields: [
    { name: "email", type: "textbox", ref: "input-email", value: "john@example.com" },
    { name: "phone", type: "textbox", ref: "input-phone", value: "555-1234" }
  ]
})

mcp__playwright__browser_click({
  element: "next button",
  ref: "button-next-2"
})

// Step 3: Preferences
mcp__playwright__browser_wait_for({ text: "Preferences" })
mcp__playwright__browser_select_option({
  element: "country dropdown",
  ref: "select-country",
  values: ["US"]
})

// Submit
mcp__playwright__browser_click({
  element: "submit button",
  ref: "button-submit"
})

// Verify success
mcp__playwright__browser_wait_for({ text: "Thank you" })
mcp__playwright__browser_snapshot()
```

---

## Media Scenarios

### Scenario 8: Image Gallery Swipe

**User Story:** As a mobile user, I want to swipe through image gallery.

**Test:**
```typescript
mcp__playwright__browser_resize({ width: 393, height: 852 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000/gallery" })

// Initial image
mcp__playwright__browser_snapshot()
mcp__playwright__browser_take_screenshot({
  filename: "gallery-image-1.png"
})

// Swipe left (next image)
mcp__playwright__browser_drag({
  startElement: "gallery right edge",
  startRef: "div-gallery-right",
  endElement: "gallery left edge",
  endRef: "div-gallery-left"
})

mcp__playwright__browser_wait_for({ time: 0.5 })
mcp__playwright__browser_take_screenshot({
  filename: "gallery-image-2.png"
})

// Swipe right (previous image)
mcp__playwright__browser_drag({
  startElement: "gallery left edge",
  startRef: "div-gallery-left",
  endElement: "gallery right edge",
  endRef: "div-gallery-right"
})

mcp__playwright__browser_take_screenshot({
  filename: "gallery-image-1-again.png"
})
```

---

### Scenario 9: Video Playback on Mobile

**User Story:** As a mobile user, I want to watch videos.

**Test:**
```typescript
mcp__playwright__browser_resize({ width: 393, height: 852 })
mcp__playwright__browser_navigate({ url: "http://localhost:3000/video" })

// Verify video player visible
mcp__playwright__browser_snapshot()

// Tap play button
mcp__playwright__browser_click({
  element: "play button",
  ref: "button-play"
})

// Wait for playback start
mcp__playwright__browser_wait_for({ time: 2 })

// Verify playback
mcp__playwright__browser_evaluate({
  element: "video element",
  ref: "video-player",
  function: "(video) => ({ paused: video.paused, currentTime: video.currentTime })"
})

// Take screenshot
mcp__playwright__browser_take_screenshot({
  filename: "video-playing.png"
})

// Verify no errors
mcp__playwright__browser_console_messages({ onlyErrors: true })
```

---

## Quick Scenario Reference

| Scenario | Focus | Duration |
|----------|-------|----------|
| Add to Cart | Touch interactions | 30s |
| Checkout | Form handling | 2min |
| Login | Authentication | 30s |
| Registration | Form validation | 1min |
| Hamburger Menu | Navigation | 30s |
| Tab Bar | Bottom nav | 1min |
| Multi-Step Form | Form flow | 2min |
| Image Gallery | Swipe gestures | 30s |
| Video Playback | Media handling | 1min |
