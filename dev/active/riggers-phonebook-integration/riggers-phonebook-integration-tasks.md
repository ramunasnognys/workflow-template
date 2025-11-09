# Riggers Phonebook Integration - Tasks

**Last Updated**: 2025-11-08

## Phase 1: Analysis & Planning ✅

- [x] Analyze Next.js app structure
- [x] Analyze riggers phonebook structure
- [x] Document type system differences
- [x] Identify integration challenges
- [x] Document mobile UX patterns
- [x] Map file dependencies

## Phase 2: Type System Unification (NOT STARTED)

### Decision Required
- [ ] **BLOCKER**: Choose ID system (UUID string vs number)
- [ ] **BLOCKER**: Choose team relationship model (normalized vs denormalized)
- [ ] **BLOCKER**: Decide on helmet color types (3 vs 4 options)

### Implementation
- [ ] Create unified types in `/lib/types.ts`
- [ ] Update Next.js components to use unified types
- [ ] Create type adapter for riggers app
- [ ] Add Zod schemas for runtime validation
- [ ] Update localStorage schema

## Phase 3: Shared Data Layer (NOT STARTED)

### API Design
- [ ] Design unified personnel API
- [ ] Design unified teams API
- [ ] Define storage key strategy
- [ ] Plan data migration approach

### Implementation
- [ ] Create `/lib/api/personnel.ts`
- [ ] Create `/lib/api/teams.ts`
- [ ] Implement localStorage adapter
- [ ] Add data validation layer
- [ ] Create migration utility

## Phase 4: Integration Strategy (NOT STARTED)

### Decision Required
- [ ] **BLOCKER**: Choose embedding approach:
  - Option A: Separate route `/app/phonebook/page.tsx` embedding riggers
  - Option B: Rewrite riggers as Next.js pages
  - Option C: Hybrid - share components, separate views

### If Option A (Embed as iframe/component)
- [ ] Bundle riggers app separately
- [ ] Create Next.js wrapper page
- [ ] Implement postMessage communication
- [ ] Share localStorage between apps
- [ ] Test mobile performance

### If Option B (Rewrite)
- [ ] Create `/app/phonebook` directory
- [ ] Port App.tsx to Next.js page
- [ ] Migrate feature components
- [ ] Adapt state management to Next.js
- [ ] Preserve mobile UX patterns

### If Option C (Hybrid)
- [ ] Extract shared UI components
- [ ] Create shared hooks
- [ ] Maintain separate routing
- [ ] Unify data layer
- [ ] Test integration points

## Phase 5: Mobile UX Preservation (NOT STARTED)

- [ ] Preserve drag & drop functionality
- [ ] Maintain 48px touch targets
- [ ] Keep touch feedback animations
- [ ] Test on mobile devices
- [ ] Verify gesture handling
- [ ] Ensure lazy loading works
- [ ] Test FAB in Next.js context

## Phase 6: Component Migration (NOT STARTED)

### Shared Components to Extract
- [ ] Modal.tsx (decide which version)
- [ ] PersonnelCard.tsx (merge features)
- [ ] TeamCard.tsx (merge features)
- [ ] HelmetIndicator.tsx (unify colors)
- [ ] FilterPill.tsx (migrate from riggers)
- [ ] SearchBar.tsx (enhance from riggers)

### New Components Needed
- [ ] Fab.tsx (port from riggers)
- [ ] Icons.tsx (merge both versions)

## Phase 7: Feature Parity (NOT STARTED)

### Riggers Features to Add to Next.js
- [ ] Personnel filters (discipline, helmet)
- [ ] Team drag & drop
- [ ] Floating action button
- [ ] Single-page view mode
- [ ] Team tasks field
- [ ] Team assignedTo field

### Next.js Features to Add to Riggers
- [ ] Individual personnel edit pages
- [ ] Team detail pages
- [ ] Navigation structure
- [ ] CreatedAt timestamps

## Phase 8: Data Migration (NOT STARTED)

- [ ] Create migration script
- [ ] Handle existing Next.js data
- [ ] Handle existing riggers data
- [ ] Test migration with sample data
- [ ] Document migration process
- [ ] Add rollback capability

## Phase 9: Testing (NOT STARTED)

### Unit Tests
- [ ] Test unified types
- [ ] Test API layer
- [ ] Test data migration
- [ ] Test adapters

### Integration Tests
- [ ] Test Next.js pages
- [ ] Test riggers components
- [ ] Test data sync
- [ ] Test localStorage

### Mobile Tests
- [ ] Test drag & drop on touch
- [ ] Test 48px targets
- [ ] Test gestures
- [ ] Test responsive layout
- [ ] Test performance (60fps)

### E2E Tests
- [ ] Full personnel workflow
- [ ] Full team workflow
- [ ] Cross-app data sync
- [ ] Mobile user flows

## Phase 10: Documentation (NOT STARTED)

- [ ] Update README
- [ ] Document API
- [ ] Create component docs
- [ ] Add migration guide
- [ ] Document mobile patterns
- [ ] Add architecture diagram

## Phase 11: Cleanup (NOT STARTED)

- [ ] Remove duplicate components
- [ ] Consolidate types
- [ ] Remove unused code
- [ ] Optimize bundle size
- [ ] Update dependencies
- [ ] Clean up localStorage keys

## Critical Path Items 🔥

1. **Type System Decision** - Blocks everything
2. **Integration Strategy** - Blocks implementation
3. **Data Layer Design** - Blocks feature work
4. **Mobile UX Testing** - Validates approach

## Known Blockers

1. **Type Incompatibility**: Can't integrate without unified types
2. **No Decision on Approach**: Embed vs rewrite vs hybrid
3. **Data Migration Strategy**: Need safe way to migrate existing data
4. **Build Process**: How to bundle riggers app in Next.js

## Risk Areas

1. **Mobile Performance**: Drag & drop may break in Next.js
2. **LocalStorage Conflicts**: Two apps writing same data
3. **Type Safety**: Runtime vs compile-time validation
4. **Bundle Size**: Riggers adds significant code

## Success Criteria

- [ ] All personnel features work in both views
- [ ] All team features work in both views
- [ ] Data syncs between Next.js and riggers views
- [ ] Mobile UX maintains 60fps
- [ ] No duplicate components
- [ ] Type-safe throughout
- [ ] Works on iOS Safari
- [ ] Works on Chrome Mobile

---

**Current Blocker**: Need architectural decisions before implementation can proceed.

**Recommended Next Action**: Use `/dev-docs` or agent to create detailed implementation plan with architecture decisions.
