# Riggers Phonebook Integration - Quick Reference

**Status**: 🔴 Planning Phase - Blocked on Decisions
**Last Updated**: 2025-11-08
**Documentation Version**: 1.0

## 📁 Documentation Files

| File | Purpose | When to Read |
|------|---------|--------------|
| `README.md` | This file - quick reference | First look after context reset |
| `riggers-phonebook-integration-plan.md` | Strategic implementation plan | Planning & architecture decisions |
| `riggers-phonebook-integration-context.md` | Technical context & decisions | Deep dive into codebase |
| `riggers-phonebook-integration-tasks.md` | Detailed task checklist | Daily work tracking |

## 🎯 Current State Summary

### What We Have
- **Two separate apps** managing same data (personnel, teams)
- **Next.js app**: Multi-page, desktop-friendly, basic features
- **Riggers phonebook**: Single-page, mobile-first, advanced UX
- **No integration**: Different types, different state, duplicate components

### What We Need
- **Unified type system** (currently incompatible)
- **Shared data layer** (currently separate localStorage)
- **Single component library** (currently duplicated)
- **Mobile-optimized phonebook route** in Next.js

## 🚧 Critical Blockers

1. **Type System Incompatibility**
   - Next.js uses string UUIDs, riggers uses number IDs
   - Different helmet color enums
   - Different team relationship models

2. **No Architectural Decision**
   - Need to choose: embed vs rewrite vs hybrid
   - Recommendation: **Hybrid** (see plan.md)

3. **Data Migration Strategy**
   - Need safe way to migrate existing localStorage data
   - Must not lose user data

## 🗺️ Recommended Path Forward

### Step 1: Make Decisions (1 day)
Answer these questions:
- ✅ Use UUIDs for IDs (Next.js standard)
- ✅ Hybrid approach (keep both views, share components)
- ✅ Support all 5 helmet colors (union of both)
- ⏳ Migration strategy: TBD

### Step 2: Foundation (Week 1)
- Create unified types in `/lib/types.ts`
- Build shared API layer in `/lib/api/`
- Add Zod validation
- Migrate Next.js to new types
- Write migration script

### Step 3: Integration (Weeks 2-3)
- Extract shared components
- Create `/app/phonebook/page.tsx`
- Port riggers mobile UX
- Wire up shared data layer
- Test on mobile devices

### Step 4: Polish (Week 4)
- Add tests
- Performance optimization
- Documentation
- User migration guide

## 📊 Progress Tracking

### Completed ✅
- Analyzed both codebases
- Documented type differences
- Identified integration challenges
- Mapped mobile UX patterns
- Created comprehensive documentation

### In Progress 🔄
- Awaiting architectural decisions

### Not Started 🔴
- Everything else (see tasks.md)

## 🔥 Quick Start After Context Reset

1. **Read this file first** (you're here!)
2. **Check tasks.md** for current task status
3. **Review context.md** for technical details
4. **Consult plan.md** if making decisions
5. **Update all docs** before next context reset

## 💡 Key Insights

### Architecture
- **Riggers app has superior mobile UX** - must preserve
- **Next.js has better structure** - good for scaling
- **Type incompatibility is critical** - blocks everything
- **No backend** - all data client-side only

### Mobile UX Patterns to Preserve
- 48px minimum touch targets
- Drag & drop with touch feedback
- Lazy-loaded modals
- Floating Action Button (FAB)
- Touch-optimized animations

### Component Status
| Component | Next.js | Riggers | Action |
|-----------|---------|---------|--------|
| PersonnelCard | ✅ Basic | ✅ Enhanced | Merge |
| TeamCard | ✅ Basic | ✅ Drag/drop | Merge |
| Modal | ✅ Basic | ✅ Mobile | Unify |
| SearchBar | ✅ | ❌ | Enhance |
| FilterPill | ❌ | ✅ | Port |
| FAB | ❌ | ✅ | Port |
| HelmetBadge | ✅ 3 colors | ✅ 4 colors | Merge |

## 📂 File Locations

### Next.js App
```
app/                    # Next.js pages
components/             # React components
context/AppContext.tsx  # Global state
lib/types.ts           # TypeScript types
lib/localStorage.ts    # Storage helpers
```

### Riggers App
```
riggers-phonebook/src/
  App.tsx              # Main component
  features/            # Feature modules
    personnel/         # Personnel feature
    teams/            # Teams feature
  components/ui/       # UI components
  types.ts            # Type definitions
  constants.ts        # Mock data
```

## 🧪 Testing Notes

- **No tests exist** in either codebase
- Mobile testing critical for riggers UX
- Need drag & drop E2E tests
- LocalStorage integration tests needed

## 🎨 Design System

### Colors (from riggers app)
- Background: `#111827` (dark-bg)
- Surface: `#1f2937` (dark-surface)
- Card: `#374151` (dark-card)
- Brand Yellow: `#ffdd00` (brand-yellow)
- Brand Blue: `#3b82f6` (brand-blue)

### Helmet Colors
- White: Worker
- Green: (Next.js only)
- Blue: Foreman
- Bass: (Riggers only)
- Riggansvarling: (Riggers only)

## ⚠️ Known Issues

1. **Type Incompatibility**: Cannot merge until types unified
2. **Duplicate Components**: Wasting bundle size
3. **No Sync**: Data doesn't sync between apps
4. **No Tests**: High risk of regressions
5. **No Migration**: Can't safely update types

## 🔗 Related Resources

- Next.js 14 Docs: https://nextjs.org/docs
- React 18 Docs: https://react.dev
- Drag & Drop API: https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API
- Mobile Touch Best Practices: https://web.dev/mobile-touch/

## 📞 Questions?

Refer to:
- **Architecture questions** → `plan.md`
- **Technical details** → `context.md`
- **Task status** → `tasks.md`
- **Type definitions** → `lib/types.ts` (both apps)

---

**Next Action**: Review blockers, make decisions, begin Phase 1 implementation.

**Estimated Effort**: 3-4 weeks full-time

**Risk Level**: 🟡 Medium (manageable with good planning)
