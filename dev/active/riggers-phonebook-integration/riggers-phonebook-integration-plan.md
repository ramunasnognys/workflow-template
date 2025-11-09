# Riggers Phonebook Integration - Implementation Plan

**Created**: 2025-11-08
**Status**: Planning Phase
**Priority**: High

## Executive Summary

Integrate standalone mobile-first riggers phonebook app into existing Next.js personnel manager. Two codebases exist with overlapping functionality but incompatible architectures.

**Core Challenge**: Bridge single-page mobile-optimized React app with multi-page Next.js app while preserving mobile UX and avoiding code duplication.

## Current State

### What Exists
1. **Next.js Personnel Manager**
   - Multi-page app (personnel, teams)
   - Context-based state management
   - localStorage persistence
   - Basic CRUD operations
   - Desktop-friendly UI

2. **Riggers Phonebook (Standalone)**
   - Single-page mobile-first app
   - Advanced mobile UX (drag/drop, touch targets, FAB)
   - Feature-based architecture
   - Custom hooks for state
   - Optimized for field use

### What Works
- Both apps function independently
- Both use localStorage
- Both manage personnel & teams
- React 18 compatible

### What's Broken/Missing
- **Type incompatibility** (string IDs vs number IDs)
- **No data sync** between apps
- **Duplicate components** (PersonnelCard, TeamCard, Modal)
- **Different data models** (normalized vs denormalized)
- **No shared API layer**
- **No tests**

## Future State

### Vision
Single Next.js app with two view modes:
1. **Desktop/Multi-page Mode**: Current Next.js routes
2. **Mobile/Phonebook Mode**: Single-page riggers-style view at `/phonebook`

### Key Capabilities
- Unified type system
- Shared data layer
- Component reuse
- Mobile-optimized phonebook view
- Desktop-optimized multi-page view
- Seamless data sync
- Preserved mobile UX patterns

## Technical Approach

### Recommended Strategy: **Hybrid Integration**

**Why Hybrid?**
- Preserves Next.js routing for desktop
- Preserves riggers mobile UX
- Allows gradual migration
- Minimizes risk
- Maintains both use cases

### Architecture Changes

#### 1. Unified Type System
```typescript
// lib/types.ts - New unified types
interface Personnel {
  id: string;              // UUID (Next.js standard)
  name: string;
  phone: string | null;    // Optional (riggers standard)
  discipline: Discipline;
  helmetColor: HelmetColor; // Union of all colors
  teamId: string | null;   // Denormalized for perf
  createdAt: string;
}

interface Team {
  id: string;              // UUID
  name: string;
  memberIds: string[];     // Normalized for consistency
  tasks?: string;          // From riggers
  assignedTo?: string;     // From riggers
  createdAt: string;
}

type Discipline = 'rigger' | 'flagman' | 'pipefitter' | 'scaffolder'
type HelmetColor = 'white' | 'green' | 'blue' | 'bass' | 'riggansvarling'
```

#### 2. Shared Data Layer
```
lib/
├── api/
│   ├── personnel.ts      # CRUD operations
│   ├── teams.ts          # CRUD operations
│   └── storage.ts        # Unified localStorage
├── types.ts              # Unified types
└── validation.ts         # Zod schemas
```

#### 3. Route Structure
```
app/
├── page.tsx              # Home
├── personnel/            # Multi-page personnel (desktop)
├── teams/                # Multi-page teams (desktop)
└── phonebook/
    └── page.tsx          # Single-page mobile view (riggers)
```

#### 4. Component Organization
```
components/
├── shared/               # Used by both modes
│   ├── PersonnelCard.tsx
│   ├── TeamCard.tsx
│   ├── Modal.tsx
│   └── HelmetBadge.tsx
├── desktop/              # Desktop-specific
│   ├── SearchBar.tsx
│   └── DisciplineFilter.tsx
└── mobile/               # Mobile-specific (from riggers)
    ├── Fab.tsx
    ├── FilterPill.tsx
    └── DragHandle.tsx
```

## Implementation Phases

### Phase 1: Foundation (Week 1)
**Goal**: Unify types & data layer

**Tasks**:
1. Create unified type definitions
2. Add Zod validation schemas
3. Build shared API layer (`lib/api/`)
4. Migrate Next.js to unified types
5. Create data migration utility

**Deliverables**:
- `/lib/types.ts` with unified types
- `/lib/api/personnel.ts`, `teams.ts`
- Migration script
- All Next.js pages using new types

**Risk**: Breaking existing Next.js app
**Mitigation**: Feature flag, rollback plan

### Phase 2: Component Consolidation (Week 1-2)
**Goal**: Eliminate duplication

**Tasks**:
1. Extract PersonnelCard to shared/
2. Extract TeamCard to shared/
3. Unify Modal components
4. Create HelmetBadge with all colors
5. Update imports across codebase

**Deliverables**:
- Shared component library
- Updated imports
- Storybook docs (optional)

**Risk**: Visual regressions
**Mitigation**: Visual testing, mobile testing

### Phase 3: Phonebook Route (Week 2)
**Goal**: Create mobile-optimized view

**Tasks**:
1. Create `/app/phonebook/page.tsx`
2. Port riggers App.tsx logic
3. Integrate shared components
4. Implement mobile UX patterns
5. Add FAB component
6. Wire up shared data layer

**Deliverables**:
- Working `/phonebook` route
- Mobile drag & drop
- 48px touch targets
- Lazy-loaded modals

**Risk**: Mobile performance issues
**Mitigation**: Performance testing, profiling

### Phase 4: Feature Parity (Week 3)
**Goal**: All features in both views

**Tasks**:
1. Add filters to Next.js personnel page
2. Add team tasks/assignment to Next.js
3. Ensure phonebook has all CRUD ops
4. Test data sync between views
5. Add navigation between modes

**Deliverables**:
- Feature complete on both views
- Nav links between desktop/mobile modes
- Data consistency verified

**Risk**: State sync issues
**Mitigation**: Shared API ensures consistency

### Phase 5: Polish & Testing (Week 3-4)
**Goal**: Production ready

**Tasks**:
1. Add unit tests
2. Add mobile E2E tests
3. Performance optimization
4. Bundle size optimization
5. Documentation
6. Migration guide for users

**Deliverables**:
- Test coverage >80%
- Performance benchmarks
- User documentation
- Developer docs

**Risk**: Missed edge cases
**Mitigation**: Manual testing, beta users

## Risk Assessment

### High Risk
1. **Type Migration**: Breaking changes to existing data
   - **Mitigation**: Migration script with validation
   - **Fallback**: Keep old types, use adapters

2. **Mobile Performance**: Drag & drop in Next.js context
   - **Mitigation**: Early mobile testing
   - **Fallback**: Separate build for mobile

### Medium Risk
3. **Component Conflicts**: Different styling between apps
   - **Mitigation**: Design system, shared CSS variables
   - **Fallback**: Scoped styles

4. **Data Consistency**: Two views, one data source
   - **Mitigation**: Shared API layer, validation
   - **Fallback**: Event-driven sync

### Low Risk
5. **Bundle Size**: Adding riggers code
   - **Mitigation**: Code splitting, lazy loading
   - **Fallback**: Separate bundle for phonebook

## Success Metrics

### Functional
- [ ] All CRUD operations work in both views
- [ ] Data syncs instantly between views
- [ ] No type errors at runtime
- [ ] Mobile UX matches riggers app

### Performance
- [ ] Phonebook drag & drop: 60fps
- [ ] Page load: <2s on 3G
- [ ] Bundle size: <200kb gzipped
- [ ] Touch response: <100ms

### Quality
- [ ] Test coverage: >80%
- [ ] Zero TypeScript errors
- [ ] Zero console errors
- [ ] Works on iOS Safari, Chrome Mobile

## Timeline

**Total**: 3-4 weeks

| Week | Focus | Deliverable |
|------|-------|------------|
| 1 | Foundation | Unified types, shared API |
| 2 | Components & Phonebook | Shared components, /phonebook route |
| 3 | Features & Testing | Feature parity, initial tests |
| 4 | Polish | Full test coverage, docs, optimization |

## Open Questions

### Critical (Must Answer Before Starting)
1. **ID System**: Migrate to UUIDs or keep numbers?
   - **Recommendation**: UUIDs (Next.js standard, better for distributed systems)

2. **Team Model**: Normalize (memberIds) or denormalize (teamId)?
   - **Recommendation**: Hybrid - store both, use teamId for queries

3. **Helmet Colors**: 3 or 5 options?
   - **Recommendation**: 5 (union of both sets)

### Important (Answer in Phase 1)
4. Data migration: Automatic or manual?
5. Testing strategy: Unit, integration, E2E?
6. Deployment: Separate builds or unified?

### Nice to Have (Answer Later)
7. Offline support?
8. Real-time sync?
9. Backend integration?

## Dependencies

### External
- Next.js 14.2.18
- React 18.3.1
- TypeScript 5
- Zod 3.23.8

### Internal
- Unified types (Phase 1)
- Shared API (Phase 1)
- Shared components (Phase 2)

## Rollback Plan

If integration fails:
1. Keep apps separate
2. Add export/import feature
3. Maintain both codebases
4. Share only types

## Next Steps

### Immediate
1. **Decision Meeting**: Resolve critical questions
2. **Create Tickets**: Break down Phase 1 tasks
3. **Setup Testing**: Add testing framework

### This Week
1. Implement unified types
2. Build shared API layer
3. Create migration script

### Next Week
1. Consolidate components
2. Create /phonebook route
3. Begin mobile testing

---

**Status**: ⏸️ Blocked on architectural decisions
**Owner**: TBD
**Stakeholders**: Frontend team, mobile team
**Last Review**: 2025-11-08
