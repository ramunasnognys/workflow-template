# Playwright MCP Tool Reference

Complete guide to Playwright MCP tools available for mobile testing.

## Table of Contents
- [Browser Control](#browser-control)
- [Navigation](#navigation)
- [Element Interaction](#element-interaction)
- [Form Handling](#form-handling)
- [Inspection Tools](#inspection-tools)
- [Waiting & Timing](#waiting--timing)
- [Debugging Tools](#debugging-tools)

---

## Browser Control

### browser_install
Install Playwright browser binaries.

**Usage:**
```typescript
mcp__playwright__browser_install()
```

**When to use:** First time setup or after browser updates.

---

### browser_resize
Change browser viewport size (device emulation).

**Parameters:**
- `width` (number): Viewport width in pixels
- `height` (number): Viewport height in pixels

**Usage:**
```typescript
mcp__playwright__browser_resize({ width: 393, height: 852 })
```

**Mobile Examples:**
```typescript
// iPhone 14 Pro
mcp__playwright__browser_resize({ width: 393, height: 852 })

// Pixel 7
mcp__playwright__browser_resize({ width: 412, height: 915 })

// iPad Pro 11"
mcp__playwright__browser_resize({ width: 834, height: 1194 })
```

---

### browser_close
Close the browser instance.

**Usage:**
```typescript
mcp__playwright__browser_close()
```

**When to use:** End of test session.

---

### browser_tabs
Manage browser tabs (list, create, close, select).

**Parameters:**
- `action`: "list" | "new" | "close" | "select"
- `index` (optional): Tab index for close/select

**Usage:**
```typescript
// List all tabs
mcp__playwright__browser_tabs({ action: "list" })

// Open new tab
mcp__playwright__browser_tabs({ action: "new" })

// Switch to tab
mcp__playwright__browser_tabs({ action: "select", index: 0 })

// Close tab
mcp__playwright__browser_tabs({ action: "close", index: 1 })
```

---

## Navigation

### browser_navigate
Navigate to a URL.

**Parameters:**
- `url` (string): Full URL to navigate to

**Usage:**
```typescript
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })
mcp__playwright__browser_navigate({ url: "https://example.com/mobile" })
```

---

### browser_navigate_back
Go back to previous page.

**Usage:**
```typescript
mcp__playwright__browser_navigate_back()
```

---

### browser_navigate_forward
Go forward (after going back).

**Usage:**
```typescript
mcp__playwright__browser_navigate_forward()
```

---

## Element Interaction

### browser_click
Click/tap an element.

**Parameters:**
- `element` (string): Human-readable element description
- `ref` (string): Element reference from snapshot
- `button` (optional): "left" | "right" | "middle"
- `doubleClick` (optional): boolean
- `modifiers` (optional): ["Alt", "Control", "Meta", "Shift"]

**Usage:**
```typescript
// Single tap
mcp__playwright__browser_click({
  element: "Add to Cart button",
  ref: "button-add-to-cart"
})

// Double tap
mcp__playwright__browser_click({
  element: "image to zoom",
  ref: "img-product",
  doubleClick: true
})

// Long press simulation (not directly supported, use hover + click)
```

---

### browser_type
Type text into an element.

**Parameters:**
- `element` (string): Human-readable element description
- `ref` (string): Element reference from snapshot
- `text` (string): Text to type
- `slowly` (optional boolean): Type one character at a time
- `submit` (optional boolean): Press Enter after typing

**Usage:**
```typescript
// Fast typing
mcp__playwright__browser_type({
  element: "email input",
  ref: "input-email",
  text: "test@example.com"
})

// Simulate human typing
mcp__playwright__browser_type({
  element: "search box",
  ref: "input-search",
  text: "query",
  slowly: true
})

// Type and submit
mcp__playwright__browser_type({
  element: "search box",
  ref: "input-search",
  text: "query",
  submit: true
})
```

---

### browser_hover
Hover over an element.

**Parameters:**
- `element` (string): Human-readable element description
- `ref` (string): Element reference from snapshot

**Usage:**
```typescript
mcp__playwright__browser_hover({
  element: "menu item",
  ref: "nav-item-products"
})
```

**Note:** Limited usefulness on mobile (no hover on touch devices). Use for testing desktop-responsive behavior.

---

### browser_drag
Drag and drop between elements (swipe gestures).

**Parameters:**
- `startElement` (string): Source element description
- `startRef` (string): Source element reference
- `endElement` (string): Target element description
- `endRef` (string): Target element reference

**Usage:**
```typescript
// Horizontal swipe (carousel)
mcp__playwright__browser_drag({
  startElement: "carousel container start",
  startRef: "div-carousel-start",
  endElement: "carousel container end",
  endRef: "div-carousel-end"
})

// Drag to reorder
mcp__playwright__browser_drag({
  startElement: "list item 1",
  startRef: "li-item-1",
  endElement: "list item 3 position",
  endRef: "li-item-3"
})
```

---

### browser_press_key
Press a keyboard key.

**Parameters:**
- `key` (string): Key name or character (e.g., "Enter", "Escape", "a")

**Usage:**
```typescript
// Submit form
mcp__playwright__browser_press_key({ key: "Enter" })

// Close modal
mcp__playwright__browser_press_key({ key: "Escape" })

// Navigate
mcp__playwright__browser_press_key({ key: "Tab" })
```

---

## Form Handling

### browser_fill_form
Fill multiple form fields at once.

**Parameters:**
- `fields` (array): Array of field objects

Field object:
- `name` (string): Human-readable field name
- `type`: "textbox" | "checkbox" | "radio" | "combobox" | "slider"
- `ref` (string): Element reference from snapshot
- `value` (string): Value to fill

**Usage:**
```typescript
mcp__playwright__browser_fill_form({
  fields: [
    {
      name: "email address",
      type: "textbox",
      ref: "input-email",
      value: "test@example.com"
    },
    {
      name: "password",
      type: "textbox",
      ref: "input-password",
      value: "secure123"
    },
    {
      name: "remember me",
      type: "checkbox",
      ref: "checkbox-remember",
      value: "true"
    }
  ]
})
```

---

### browser_select_option
Select option(s) in a dropdown.

**Parameters:**
- `element` (string): Human-readable element description
- `ref` (string): Element reference from snapshot
- `values` (array): Array of values to select

**Usage:**
```typescript
// Single select
mcp__playwright__browser_select_option({
  element: "country dropdown",
  ref: "select-country",
  values: ["US"]
})

// Multi-select
mcp__playwright__browser_select_option({
  element: "categories",
  ref: "select-categories",
  values: ["electronics", "computers"]
})
```

---

### browser_file_upload
Upload file(s).

**Parameters:**
- `paths` (array): Array of absolute file paths

**Usage:**
```typescript
// Single file
mcp__playwright__browser_file_upload({
  paths: ["/Users/user/Desktop/image.jpg"]
})

// Multiple files
mcp__playwright__browser_file_upload({
  paths: [
    "/Users/user/Desktop/image1.jpg",
    "/Users/user/Desktop/image2.jpg"
  ]
})

// Cancel file chooser
mcp__playwright__browser_file_upload({ paths: [] })
```

---

## Inspection Tools

### browser_snapshot
Capture accessibility snapshot (preferred for element identification).

**Usage:**
```typescript
mcp__playwright__browser_snapshot()
```

**Returns:** Structured accessibility tree with:
- Element references (`ref`)
- Element roles
- Text content
- Interactive states

**Use for:**
- Identifying elements for interaction
- Verifying accessibility structure
- Getting element refs for other tools

---

### browser_take_screenshot
Capture visual screenshot.

**Parameters:**
- `filename` (optional string): Save path (defaults to `page-{timestamp}.png`)
- `fullPage` (optional boolean): Capture entire page (not just viewport)
- `type` (optional): "png" | "jpeg"
- `element` (optional string): Element description
- `ref` (optional string): Element reference (for element screenshot)

**Usage:**
```typescript
// Viewport screenshot
mcp__playwright__browser_take_screenshot({
  filename: "mobile-view.png"
})

// Full page screenshot
mcp__playwright__browser_take_screenshot({
  filename: "full-page.png",
  fullPage: true
})

// Element screenshot
mcp__playwright__browser_take_screenshot({
  element: "product card",
  ref: "div-product-card",
  filename: "product-card.png"
})

// JPEG for smaller file size
mcp__playwright__browser_take_screenshot({
  filename: "screenshot.jpeg",
  type: "jpeg"
})
```

---

### browser_console_messages
Get console messages (errors, logs, warnings).

**Parameters:**
- `onlyErrors` (optional boolean): Only return error messages

**Usage:**
```typescript
// All console messages
mcp__playwright__browser_console_messages()

// Only errors
mcp__playwright__browser_console_messages({ onlyErrors: true })
```

**Returns:** Array of console messages with:
- Type (log, error, warning, info)
- Text content
- Timestamp

---

### browser_network_requests
Get all network requests since page load.

**Usage:**
```typescript
mcp__playwright__browser_network_requests()
```

**Returns:** Array of requests with:
- URL
- Method (GET, POST, etc.)
- Status code
- Response size
- Timing information

**Use for:**
- Checking failed requests
- Verifying API calls
- Performance analysis
- Asset loading verification

---

## Waiting & Timing

### browser_wait_for
Wait for condition or time.

**Parameters (one of):**
- `text` (string): Wait for text to appear
- `textGone` (string): Wait for text to disappear
- `time` (number): Wait N seconds

**Usage:**
```typescript
// Wait for element to appear
mcp__playwright__browser_wait_for({ text: "Loading complete" })

// Wait for element to disappear
mcp__playwright__browser_wait_for({ textGone: "Loading..." })

// Wait fixed time (use sparingly)
mcp__playwright__browser_wait_for({ time: 2 })
```

**Best Practices:**
- Prefer waiting for text/elements over fixed times
- Use short fixed times (1-2s) only for animations
- Combine with snapshot to verify condition met

---

## Debugging Tools

### browser_handle_dialog
Handle JavaScript dialogs (alert, confirm, prompt).

**Parameters:**
- `accept` (boolean): Accept or dismiss dialog
- `promptText` (optional string): Text for prompt dialogs

**Usage:**
```typescript
// Accept alert/confirm
mcp__playwright__browser_handle_dialog({ accept: true })

// Dismiss confirm
mcp__playwright__browser_handle_dialog({ accept: false })

// Respond to prompt
mcp__playwright__browser_handle_dialog({
  accept: true,
  promptText: "User input"
})
```

**Note:** Set up BEFORE triggering the dialog.

---

### browser_evaluate
Execute JavaScript in the page context.

**Parameters:**
- `function` (string): JavaScript function as string
- `element` (optional string): Element description (for element-scoped)
- `ref` (optional string): Element reference (for element-scoped)

**Usage:**
```typescript
// Page-level script
mcp__playwright__browser_evaluate({
  function: "() => { return window.innerWidth; }"
})

// Element-level script
mcp__playwright__browser_evaluate({
  element: "div container",
  ref: "div-main",
  function: "(element) => { return element.scrollHeight; }"
})

// Modify page state
mcp__playwright__browser_evaluate({
  function: "() => { document.body.style.backgroundColor = 'red'; }"
})
```

**Use for:**
- Getting computed values
- Checking JavaScript state
- Debugging complex issues
- Manual scroll position control

---

## Common Mobile Testing Workflows

### Complete Test Pattern

```typescript
// 1. Setup
mcp__playwright__browser_resize({ width: 393, height: 852 })

// 2. Navigate
mcp__playwright__browser_navigate({ url: "http://localhost:3000" })

// 3. Identify elements
mcp__playwright__browser_snapshot()

// 4. Interact
mcp__playwright__browser_click({ element: "button", ref: "btn-1" })

// 5. Wait for result
mcp__playwright__browser_wait_for({ text: "Success" })

// 6. Verify
mcp__playwright__browser_snapshot()
mcp__playwright__browser_take_screenshot({ filename: "result.png" })

// 7. Check errors
mcp__playwright__browser_console_messages({ onlyErrors: true })

// 8. Cleanup
mcp__playwright__browser_close()
```

---

## Tool Selection Guide

| Task | Recommended Tool |
|------|------------------|
| Identify elements | `browser_snapshot` |
| Visual verification | `browser_take_screenshot` |
| Tap/click | `browser_click` |
| Type text | `browser_type` |
| Fill forms | `browser_fill_form` |
| Swipe gesture | `browser_drag` |
| Check errors | `browser_console_messages` |
| Check network | `browser_network_requests` |
| Wait for load | `browser_wait_for` |
| Change device | `browser_resize` |

---

## Performance Tips

1. **Use snapshot before interactions** - Get element refs first
2. **Batch form fills** - Use `browser_fill_form` instead of multiple `browser_type`
3. **Wait smartly** - Use text/element waits, not fixed times
4. **Screenshot strategically** - Only when needed for verification
5. **Close when done** - `browser_close` to free resources
