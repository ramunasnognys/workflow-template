# Compact Teams UI - Task Checklist

**Last Updated:** 2025-01-09

---

## Phase 1: Foundation & Layout Restructure

### 1.1 Update TeamCard Component Structure [MEDIUM]
- [ ] Remove vertical spacing (space-y-3)
- [ ] Convert to flex row layout (`flex items-center`)
- [ ] Reduce padding from p-4 to p-2
- [ ] Remove border separators (border-t)
- [ ] Set min-h-[48px] for entire row
- [ ] Test layout on desktop viewport
- [ ] Verify no layout shift

**Files:** `src/features/teams/components/TeamCard.tsx`

### 1.2 Implement Typography Scale [SMALL]
- [ ] Update team name to text-base (16px) with font-semibold
- [ ] Update date to text-xs (12px) with text-gray-400
- [ ] Update all input text to text-xs (12px)
- [ ] Update icons to w-3.5 h-3.5 (14px)
- [ ] Test readability at 12px on mobile
- [ ] Verify visual hierarchy is clear

**Files:** `src/features/teams/components/TeamCard.tsx`

### 1.3 Create Icon System for Labels [SMALL]
- [ ] Add CalendarIcon to Icons.tsx (or use existing)
- [ ] Add UserIcon to Icons.tsx
- [ ] Add MapPinIcon to Icons.tsx
- [ ] Add HashIcon to Icons.tsx
- [ ] Add aria-label to each icon
- [ ] Test icons at 14px size
- [ ] Verify icon clarity

**Files:** `src/components/ui/Icons.tsx`

---

## Phase 2: Inline Editing & Interactions

### 2.1 Implement Click-to-Edit for Team Name [MEDIUM]
- [ ] Add onClick handler to team name
- [ ] Show inline input on click
- [ ] Maintain same width/height during edit
- [ ] Handle Enter key (save)
- [ ] Handle Escape key (cancel)
- [ ] Verify no layout shift
- [ ] Test with long team names
- [ ] Ensure 48px touch target

**Files:** `src/features/teams/components/TeamCard.tsx`

### 2.2 Convert Dropdowns to Inline Selects [MEDIUM]
- [ ] Create InlineSelect component (or inline implementation)
- [ ] Style select to match one-liner design
- [ ] Position dropdown menu absolutely
- [ ] Handle custom input option
- [ ] Test on desktop (inline dropdown)
- [ ] Implement mobile modal variant
- [ ] Verify 48px touch target
- [ ] Test with long personnel names

**Files:**
- `src/features/teams/components/TeamCard.tsx`
- `src/components/ui/InlineSelect.tsx` (optional new file)

### 2.3 Inline Text Inputs for Location & Job Code [SMALL]
- [ ] Implement click-to-edit for location
- [ ] Implement click-to-edit for job code
- [ ] Add underline on hover
- [ ] Blur to save functionality
- [ ] Show placeholder when empty
- [ ] Maintain job code 4-digit validation
- [ ] Test inline editing UX
- [ ] Verify 48px touch target

**Files:** `src/features/teams/components/TeamCard.tsx`

### 2.4 Compact Action Menu [SMALL]
- [ ] Reduce edit/delete buttons to 32px icons
- [ ] Add hover states
- [ ] Implement tooltips (optional)
- [ ] Keep delete confirmation dialog
- [ ] Test touch targets (exception: 32px for actions)
- [ ] Mobile: Test bottom sheet variant (optional)

**Files:** `src/features/teams/components/TeamCard.tsx`

---

## Phase 3: Mobile Optimization

### 3.1 Responsive Layout Breakpoint [MEDIUM]
- [ ] Add flex-row for desktop (default)
- [ ] Add flex-col for mobile (<768px)
- [ ] Line 1: Team name + actions
- [ ] Line 2: All metadata (date, leader, location, code)
- [ ] Test at 768px breakpoint
- [ ] Test at 375px (mobile)
- [ ] Verify smooth transition
- [ ] Check iPad landscape (768px+)

**Files:** `src/features/teams/components/TeamCard.tsx`

### 3.2 Icon-First Mobile Layout [SMALL]
- [ ] Replace text labels with icons on mobile
- [ ] Abbreviate long values (e.g., "John Doe" → "J.Doe")
- [ ] Set gap-1 or gap-2 between items
- [ ] Add separator dots (•) between items
- [ ] Test icon visibility
- [ ] Verify readability of abbreviated text
- [ ] Ensure full row is 48px touch target

**Files:** `src/features/teams/components/TeamCard.tsx`

### 3.3 Touch-Optimized Inputs [MEDIUM]
- [ ] Expand inputs to modal on mobile click
- [ ] Use native select on mobile
- [ ] Large cancel/save buttons in modal
- [ ] Set inputMode for job code (numeric)
- [ ] Test keyboard behavior
- [ ] Verify no 300ms tap delay
- [ ] Test modal close (outside click, cancel)

**Files:** `src/features/teams/components/TeamCard.tsx`

---

## Phase 4: Visual Polish & Enhancements

### 4.1 Color Coding & Visual Hierarchy [SMALL]
- [ ] Team name: text-brand-yellow
- [ ] Date: text-gray-400
- [ ] Leader: text-gray-300
- [ ] Location: text-gray-400
- [ ] Job code: text-brand-blue (valid), text-red-500 (invalid)
- [ ] Add separator dots (•) between items
- [ ] Test color contrast (WCAG AA)
- [ ] Verify hierarchy is clear

**Files:** `src/features/teams/components/TeamCard.tsx`

### 4.2 Hover & Focus States [SMALL]
- [ ] Row hover: bg-dark-surface overlay
- [ ] Input hover: underline appears
- [ ] Focus rings: 2px brand-yellow
- [ ] Add smooth transitions (150ms)
- [ ] Test all interactive states
- [ ] Verify focus visible on keyboard nav
- [ ] Test active/pressed states

**Files:** `src/features/teams/components/TeamCard.tsx`

### 4.3 Loading & Empty States [SMALL]
- [ ] Create skeleton loader for one-liner
- [ ] Add empty placeholder text for fields
- [ ] "No teams" state with create button
- [ ] Handle API errors gracefully
- [ ] Add animated transitions (fade in/out)
- [ ] Test loading state
- [ ] Test error state

**Files:** `src/features/teams/components/TeamCard.tsx`

### 4.4 Accessibility Audit [SMALL]
- [ ] All icons have aria-labels
- [ ] Keyboard navigation works (Tab, Enter, Escape)
- [ ] Screen reader announces team changes
- [ ] Focus trap in modals (mobile)
- [ ] Test with NVDA/VoiceOver
- [ ] Verify WCAG AA contrast ratios (4.5:1)
- [ ] Test with keyboard only
- [ ] Document accessibility features

**Files:** `src/features/teams/components/TeamCard.tsx`

---

## Phase 5: Performance & Testing

### 5.1 Virtual Scrolling (Optional - if >50 teams) [LARGE]
- [ ] Install react-window or react-virtualized
- [ ] Create TeamsList wrapper component
- [ ] Configure item height (fixed at 48px)
- [ ] Implement smooth scrolling
- [ ] Test with 100+ teams
- [ ] Maintain scroll position on updates
- [ ] Verify 60fps performance
- [ ] **Note:** Only implement if needed

**Files:** `src/features/teams/components/TeamsList.tsx` (new)

### 5.2 Animation & Transitions [SMALL]
- [ ] Smooth expand/collapse for edit mode
- [ ] Fade in for newly created teams
- [ ] Slide out for deleted teams
- [ ] Test animations at 60fps
- [ ] Add reduced motion support
- [ ] Verify no jank/stutter
- [ ] Test on slower devices

**Files:** `src/features/teams/components/TeamCard.tsx`

### 5.3 Component Testing [MEDIUM]
- [ ] Unit tests for click handlers
- [ ] Unit tests for edit mode
- [ ] Unit tests for validation (job code)
- [ ] Snapshot tests for desktop layout
- [ ] Snapshot tests for mobile layout
- [ ] Accessibility tests (jest-axe)
- [ ] Mobile viewport tests (Playwright/Cypress)
- [ ] Edge case testing (empty fields, long text)

**Files:** `src/features/teams/components/__tests__/TeamCard.test.tsx`

---

## Final Verification

### Cross-Browser Testing
- [ ] Chrome (latest)
- [ ] Safari (iOS)
- [ ] Firefox (latest)
- [ ] Edge (latest)

### Device Testing
- [ ] iPhone SE (375px)
- [ ] iPhone 14 (390px)
- [ ] iPad Mini (768px)
- [ ] Desktop (1920px)

### Performance Benchmarks
- [ ] Scrolling at 60fps with 100+ teams
- [ ] Input response < 100ms
- [ ] Bundle size increase < 5KB
- [ ] No memory leaks

### Acceptance Criteria
- [ ] 70% reduction in vertical space (200px → 60px)
- [ ] 8-10 teams visible on mobile (vs 3-4 before)
- [ ] 100% of interactive elements ≥48px (except action icons)
- [ ] WCAG AA compliance (4.5:1 contrast)
- [ ] All existing functionality preserved
- [ ] No breaking changes to parent component

---

## Post-Deployment

### Documentation
- [ ] Update component documentation
- [ ] Add usage examples
- [ ] Document new props/interfaces
- [ ] Update README if needed

### Monitoring
- [ ] Monitor user feedback
- [ ] Track performance metrics
- [ ] Log any errors
- [ ] Plan for future enhancements

### Future Enhancements (Backlog)
- [ ] Bulk actions (select multiple teams)
- [ ] Sorting & filtering
- [ ] Search functionality
- [ ] Drag to reorder
- [ ] Export to CSV/PDF
- [ ] Team templates
- [ ] Status indicators
- [ ] Custom fields

---

## Progress Tracker

**Phase 1:** ☐ Not Started | 0/3 tasks complete
**Phase 2:** ☐ Not Started | 0/4 tasks complete
**Phase 3:** ☐ Not Started | 0/3 tasks complete
**Phase 4:** ☐ Not Started | 0/4 tasks complete
**Phase 5:** ☐ Not Started | 0/3 tasks complete

**Overall Progress:** 0/17 core tasks complete (0%)

---

**End of Task Checklist**

**Usage Instructions:**
1. Check off tasks as you complete them
2. Update "Last Updated" date at top
3. Update Progress Tracker percentages
4. Note any blockers or issues inline
5. Link related commits/PRs for reference
