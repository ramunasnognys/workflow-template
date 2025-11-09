# Mobile Testing Issues - 2025-11-08

## Testing Summary

Tested on:
- iPhone 14 Pro (393×852)
- Pixel 7 (412×915)
- iPad Pro 11" (834×1194)

## Issues Found

### 1. FAB Menu Z-Index Issue (Critical)
**Severity:** HIGH
**Device:** iPhone 14 Pro (likely all mobile)
**Location:** FAB (Floating Action Button) overlay

**Issue:**
When FAB menu is expanded, clicking outside the menu to close it fails. The modal backdrop intercepts pointer events, preventing clicks on other UI elements like "Show Filters" button.

**Evidence:**
- `.playwright-mcp/iphone14-modal-issue.png` - Shows Create Team modal opened unexpectedly
- Playwright timeout error when trying to click "Show Filters" while FAB menu was open

**Expected:** Click outside FAB menu should close it
**Actual:** FAB menu stays open, modal opens instead

**Fix needed:** Adjust z-index layers or add click-outside handler for FAB menu

---

### 2. Filter Pills Horizontal Overflow (Medium)
**Severity:** MEDIUM
**Device:** iPhone 14 Pro
**Location:** Discipline filter pills

**Issue:**
Filter pill buttons appear cut off on the right edge when filters are expanded. "Rigger" and possibly "Scaffolder" pills are partially or fully hidden.

**Evidence:**
- `.playwright-mcp/iphone14-filters-open.png` - Shows filters with limited horizontal space

**Expected:** All filter pills visible or scrollable horizontally
**Actual:** Pills cut off at viewport edge

**Fix needed:** Add horizontal scroll or wrap filter pills to multiple rows

---

### 3. Tablet Layout Underutilized (Low)
**Severity:** LOW
**Device:** iPad Pro 11" (834×1194)
**Location:** Overall layout

**Issue:**
On tablet viewport, content uses same single-column mobile layout with large empty margins on both sides. Screen real estate not optimized.

**Evidence:**
- `.playwright-mcp/ipad-pro-11-home.png` - Shows centered narrow column with wide margins

**Expected:** Multi-column layout or wider content area for tablet
**Actual:** Single column centered with ~200px margins

**Fix needed:** Responsive breakpoint for tablet (768px+) with 2-column grid or wider max-width

---

## Working Features

### Touch Targets ✅
- All buttons meet 44px minimum height requirement
- FAB button is properly sized at 56px
- Personnel cards and action buttons are tap-friendly

### Visual Feedback ✅
- Active states work on tab buttons (Personnel/Teams)
- Filter pills show active state correctly
- Hover states visible on interactive elements

### Search Functionality ✅
- Search input works correctly
- Filters results in real-time
- Displays "John Weld Smith" and "Mike Sparks Johnson" for query "John"

### Navigation ✅
- Personnel/Teams tabs switch views correctly
- No console errors detected
- All views render properly on all tested devices

### Modals ✅
- Create Team modal displays correctly
- Close button works
- Form fields and checkboxes render properly
- Proper focus management

---

## Fix Priority

1. **HIGH:** FAB menu z-index/overlay issue (blocks core UX) ✅ FIXED
2. **MEDIUM:** Filter pills overflow (affects discoverability) ✅ FIXED
3. **LOW:** Tablet layout optimization (nice-to-have) ✅ FIXED

---

## Fixes Applied

### 1. FAB Menu Z-Index Issue ✅
**File:** `/riggers-phonebook/src/components/ui/Fab.tsx`

**Changes:**
- Added invisible backdrop (z-30) when menu is open
- Backdrop closes menu on click
- Prevents modal from opening when clicking outside FAB menu
- Added hover/active states to action buttons

**Result:** FAB menu now closes properly when clicking outside. Show Filters and other UI elements are accessible.

---

### 2. Filter Pills Overflow ✅
**File:** `/riggers-phonebook/src/App.tsx`

**Changes:**
- Added `overflow-x-auto` to discipline filter container
- Added `scrollbar-hide` class to hide scrollbar visually
- Added CSS to hide scrollbar cross-browser (webkit, Firefox, IE/Edge)

**Result:** All filter pills are now accessible via horizontal scroll on mobile.

---

### 3. Tablet Layout Optimization ✅
**File:** `/riggers-phonebook/src/App.tsx`

**Changes:**
- Updated container max-width: `max-w-md md:max-w-2xl lg:max-w-4xl`
- Maintains mobile layout on phones (max-w-md = 448px)
- Uses wider layout on tablets (md:max-w-2xl = 672px at 768px+)
- Uses even wider layout on desktop (lg:max-w-4xl = 896px at 1024px+)

**Result:** iPad Pro 11" now shows wider content area, better utilizing screen space.

---

## Verification Screenshots

**Before fixes:**
- `.playwright-mcp/iphone14-modal-issue.png` - Modal opened when FAB menu was open
- `.playwright-mcp/iphone14-filters-open.png` - Filter pills cut off

**After fixes:**
- `.playwright-mcp/iphone14-fab-menu-fixed.png` - FAB menu working correctly
- `.playwright-mcp/iphone14-filters-scrollable.png` - All filters accessible via scroll
- `.playwright-mcp/ipad-pro-11-fixed-layout.png` - Wider layout on tablet

---

## Testing Summary

All tests passing with no console errors:
- ✅ iPhone 14 Pro (393×852) - FAB menu closes correctly, filters scrollable
- ✅ Pixel 7 (412×915) - All features working
- ✅ iPad Pro 11" (834×1194) - Wider layout implemented, utilizing screen space

**Status:** All mobile UX issues resolved.
