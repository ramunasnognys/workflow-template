# Riggers Phonebook Integration - Context

**Last Updated**: 2025-11-08

## Project Overview

**Goal**: Integrate a standalone riggers phonebook app (mobile-first, single-page React app) into a Next.js 14 personnel management system.

**Current Status**: Both implementations exist separately:
1. **Next.js App** (`/app`, `/components`, `/lib`, `/context`) - Multi-page, server-rendered
2. **Riggers Phonebook** (`/riggers-phonebook/src`) - Single-page, client-only, feature-based architecture

## Key Files & Architecture

### Next.js Application Structure
```
├── app/
│   ├── page.tsx                    # Home page with navigation cards
│   ├── personnel/
│   │   ├── page.tsx                # Personnel list with filters
│   │   ├── add/page.tsx           # Add new personnel
│   │   └── [id]/edit/page.tsx     # Edit personnel
│   └── teams/
│       ├── page.tsx                # Teams list
│       ├── add/page.tsx           # Create team
│       └── [id]/
│           ├── page.tsx           # Team detail
│           └── edit/page.tsx      # Edit team
├── components/
│   ├── PersonnelCard.tsx          # Display personnel info
│   ├── TeamCard.tsx               # Display team info
│   ├── SearchBar.tsx              # Search functionality
│   ├── DisciplineFilter.tsx       # Filter by discipline
│   ├── HelmetBadge.tsx            # Helmet color indicator
│   ├── EmptyState.tsx             # Empty state UI
│   └── ConfirmDialog.tsx          # Confirmation modals
├── context/
│   └── AppContext.tsx             # Global state (personnel, teams)
└── lib/
    ├── types.ts                   # TypeScript types
    ├── constants.ts               # App constants
    └── localStorage.ts            # Browser storage helpers
```

### Riggers Phonebook Structure (Feature-Based)
```
riggers-phonebook/src/
├── App.tsx                        # Main app component
├── types.ts                       # Type definitions
├── constants.ts                   # Mock data, constants
├── features/
│   ├── personnel/
│   │   ├── types/index.ts        # Personnel types
│   │   ├── components/
│   │   │   ├── PersonnelCard.tsx
│   │   │   ├── AddPersonnelModal.tsx
│   │   │   └── EditPersonnelModal.tsx
│   │   ├── hooks/
│   │   │   ├── usePersonnel.ts    # Personnel CRUD
│   │   │   └── usePersonnelFilters.ts
│   │   ├── api/personnelApi.ts
│   │   └── helpers/personnelHelpers.ts
│   └── teams/
│       ├── types/index.ts        # Team types
│       ├── components/
│       │   ├── TeamCard.tsx
│       │   └── CreateTeamModal.tsx
│       ├── hooks/
│       │   ├── useTeams.ts       # Team CRUD
│       │   └── useTeamDragDrop.ts # Drag & drop
│       └── api/teamsApi.ts
└── components/ui/
    ├── Modal.tsx                 # Reusable modal
    ├── Fab.tsx                   # Floating action button
    ├── FilterPill.tsx            # Filter pills
    ├── HelmetIndicator.tsx       # Helmet color badges
    └── Icons.tsx                 # Icon components
```

## Type System Comparison

### Next.js Types (`lib/types.ts`)
```typescript
type Discipline = 'rigger' | 'flagman' | 'pipefitter' | 'scaffolder'
type HelmetColor = 'white' | 'green' | 'blue'

interface Personnel {
  id: string                    // UUID
  name: string
  phone: string
  discipline: Discipline
  helmetColor: HelmetColor
  createdAt: string            // ISO timestamp
}

interface Team {
  id: string                    // UUID
  name: string
  memberIds: string[]          // Array of Personnel IDs
  createdAt: string            // ISO timestamp
}
```

### Riggers Phonebook Types (`riggers-phonebook/src/types.ts`)
```typescript
type HelmetColor = 'white' | 'blue' | 'bass' | 'riggansvarling'

interface Personnel {
  id: number                    // Auto-increment
  name: string
  phone: string | null
  teamId: number | null        // Direct team reference
  discipline: string           // Free text
  helmetColor: HelmetColor
}

interface TeamInfo {
  id: number                    // Auto-increment
  name: string
  tasks?: string               // Optional task description
  assignedTo?: string | null   // Assignment info
}

interface Team extends TeamInfo {
  members: Personnel[]         // Computed from personnel.teamId
}
```

## Key Architectural Differences

### State Management
**Next.js**:
- React Context API (`AppContext.tsx`)
- Reducer pattern for state updates
- LocalStorage persistence
- Server components where possible

**Riggers Phonebook**:
- Multiple custom hooks (usePersonnel, useTeams)
- LocalStorage via dedicated API modules
- Fully client-side
- Feature-based state isolation

### Data Relationships
**Next.js**: Normalized - teams store memberIds array
**Riggers Phonebook**: Denormalized - personnel store teamId

### Mobile UX Features (Riggers Phonebook)
1. **Touch-optimized drag & drop**: `useTeamDragDrop` hook
2. **48px minimum touch targets**: Throughout UI
3. **Mobile-first styling**: Custom touch feedback CSS
4. **Lazy loading**: Code-split modals via `React.lazy()`
5. **Floating Action Button**: Context-aware FAB

## Integration Challenges Discovered

### 1. Type Incompatibility
- ID types differ (string UUID vs number)
- Helmet colors differ (3 vs 4 options)
- Team relationship models differ
- Optional fields differ

### 2. State Management Conflict
- Two different approaches (Context vs Hooks)
- Different persistence strategies
- Different data normalization

### 3. Routing Paradigm
- Next.js: File-based, multi-page
- Riggers: View state, single-page

### 4. Component Duplication
- PersonnelCard exists in both
- TeamCard exists in both
- Modal components differ

## Critical Design Decisions Made

### Decision 1: Keep Riggers as Standalone
**Reasoning**:
- Riggers app is mobile-optimized single-page
- Next.js app is multi-page desktop/mobile
- Different use cases (field work vs office)

**Implication**: Create `/app/phonebook/page.tsx` that embeds riggers app

### Decision 2: Shared Data Layer Needed
**Reasoning**:
- Both apps manage same entities (personnel, teams)
- Data should sync between views

**Implication**: Need unified API/storage layer

### Decision 3: Type Unification Strategy
**Reasoning**:
- Can't have two incompatible type systems
- Need migration path

**Options**:
1. Adopt Next.js types (UUIDs, normalized)
2. Adopt Riggers types (numbers, denormalized)
3. Create adapter layer

## Dependencies & Integration Points

### Next.js App Dependencies
```json
{
  "next": "14.2.18",
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "zod": "^3.23.8"
}
```

### Riggers App Dependencies
Multiple React/build dependencies, requires own build process

### Shared Dependencies
- React 18.3.1 (compatible)
- TypeScript 5

## Mobile-First Patterns to Preserve

### Touch Feedback
```css
.touch-handle:active {
  background-color: #374151 !important;
  transform: scale(1.02);
}
```

### Minimum Touch Targets
- All interactive elements: 48px minimum height
- Applied via `min-h-[48px]` classes

### Drag & Drop UX
- Visual feedback during drag
- Drop zone highlighting
- Touch-friendly grab handles

## Storage Layer Architecture

### Current Implementation
Both apps use localStorage independently:
- Next.js: `lib/localStorage.ts` (personnel, teams arrays)
- Riggers: `lib/storage.ts` (personnel, teamInfo arrays)

### Keys Used
- Next.js: `personnel-manager-personnel`, `personnel-manager-teams`
- Riggers: `personnelData`, `teamData`

## Outstanding Questions

1. **Data Migration**: How to handle existing data in localStorage?
2. **Type System**: Which ID system to adopt (UUID vs number)?
3. **Routing**: Embed riggers as iframe vs rewrite as Next.js route?
4. **Build Process**: Bundle riggers separately or integrate build?
5. **Team Relationship**: Normalize (memberIds[]) vs denormalize (teamId)?

## Next Steps Identified

1. Define unified type system
2. Create shared data layer/API
3. Implement adapter if needed
4. Choose embedding strategy
5. Test mobile UX in Next.js context
6. Handle data migration

## Performance Considerations

### Riggers App Optimizations
- Lazy-loaded modals reduce initial bundle
- Memoized filters prevent re-renders
- LocalStorage cached in hooks

### Mobile Performance
- 60fps drag animations via CSS transforms
- No layout thrashing in drag handlers
- Debounced search (not yet implemented)

## Testing Gaps

- No test files found in either codebase
- Manual testing only
- No E2E tests for mobile interactions

## Browser Compatibility

### Required Features
- LocalStorage API
- Drag & Drop API (touch events)
- CSS Grid & Flexbox
- ES6+ features

### Target Browsers
- Mobile Safari (iOS)
- Chrome Mobile (Android)
- Desktop browsers (secondary)

---

**Important Notes**:
- Riggers app has more advanced mobile UX patterns
- Next.js app has better structure for scaling
- Type incompatibility is critical blocker
- No backend - all data client-side only
