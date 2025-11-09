# Device Presets Reference

Complete specifications for mobile device emulation with Playwright MCP.

## Table of Contents
- [iOS Devices](#ios-devices)
- [Android Devices](#android-devices)
- [Custom Viewports](#custom-viewports)
- [Orientation Support](#orientation-support)

---

## iOS Devices

### iPhone 13

**Portrait:**
```typescript
mcp__playwright__browser_resize({ width: 390, height: 844 })
```

**Specifications:**
- Screen Size: 6.1"
- Resolution: 1170 × 2532
- Pixel Ratio: 3
- User Agent: `Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1`
- Touch: Enabled
- Platform: iOS 15+

**Landscape:**
```typescript
mcp__playwright__browser_resize({ width: 844, height: 390 })
```

---

### iPhone 13 Pro

**Portrait:**
```typescript
mcp__playwright__browser_resize({ width: 390, height: 844 })
```

**Specifications:**
- Screen Size: 6.1"
- Resolution: 1170 × 2532
- Pixel Ratio: 3
- User Agent: `Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1`
- Touch: Enabled
- Platform: iOS 15+
- ProMotion: 120Hz

---

### iPhone 14

**Portrait:**
```typescript
mcp__playwright__browser_resize({ width: 390, height: 844 })
```

**Specifications:**
- Screen Size: 6.1"
- Resolution: 1170 × 2532
- Pixel Ratio: 3
- User Agent: `Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1`
- Touch: Enabled
- Platform: iOS 16+

---

### iPhone 14 Pro

**Portrait:**
```typescript
mcp__playwright__browser_resize({ width: 393, height: 852 })
```

**Specifications:**
- Screen Size: 6.1"
- Resolution: 1179 × 2556
- Pixel Ratio: 3
- User Agent: `Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1`
- Touch: Enabled
- Platform: iOS 16+
- Dynamic Island
- ProMotion: 120Hz

**Landscape:**
```typescript
mcp__playwright__browser_resize({ width: 852, height: 393 })
```

---

### iPhone 15

**Portrait:**
```typescript
mcp__playwright__browser_resize({ width: 393, height: 852 })
```

**Specifications:**
- Screen Size: 6.1"
- Resolution: 1179 × 2556
- Pixel Ratio: 3
- User Agent: `Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1`
- Touch: Enabled
- Platform: iOS 17+
- Dynamic Island

---

### iPhone 15 Pro

**Portrait:**
```typescript
mcp__playwright__browser_resize({ width: 393, height: 852 })
```

**Specifications:**
- Screen Size: 6.1"
- Resolution: 1179 × 2556
- Pixel Ratio: 3
- User Agent: `Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1`
- Touch: Enabled
- Platform: iOS 17+
- Dynamic Island
- ProMotion: 120Hz
- Always-On Display

---

### iPad Pro 11" (2021+)

**Portrait:**
```typescript
mcp__playwright__browser_resize({ width: 834, height: 1194 })
```

**Specifications:**
- Screen Size: 11"
- Resolution: 1668 × 2388
- Pixel Ratio: 2
- User Agent: `Mozilla/5.0 (iPad; CPU OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1`
- Touch: Enabled
- Platform: iPadOS 15+
- ProMotion: 120Hz

**Landscape:**
```typescript
mcp__playwright__browser_resize({ width: 1194, height: 834 })
```

---

### iPad Pro 12.9" (2021+)

**Portrait:**
```typescript
mcp__playwright__browser_resize({ width: 1024, height: 1366 })
```

**Specifications:**
- Screen Size: 12.9"
- Resolution: 2048 × 2732
- Pixel Ratio: 2
- User Agent: `Mozilla/5.0 (iPad; CPU OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1`
- Touch: Enabled
- Platform: iPadOS 15+
- ProMotion: 120Hz
- Liquid Retina XDR

**Landscape:**
```typescript
mcp__playwright__browser_resize({ width: 1366, height: 1024 })
```

---

## Android Devices

### Pixel 5

**Portrait:**
```typescript
mcp__playwright__browser_resize({ width: 393, height: 851 })
```

**Specifications:**
- Screen Size: 6.0"
- Resolution: 1080 × 2340
- Pixel Ratio: 2.75
- User Agent: `Mozilla/5.0 (Linux; Android 11; Pixel 5) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/90.0.4430.91 Mobile Safari/537.36`
- Touch: Enabled
- Platform: Android 11+

**Landscape:**
```typescript
mcp__playwright__browser_resize({ width: 851, height: 393 })
```

---

### Pixel 6

**Portrait:**
```typescript
mcp__playwright__browser_resize({ width: 412, height: 915 })
```

**Specifications:**
- Screen Size: 6.4"
- Resolution: 1080 × 2400
- Pixel Ratio: 2.625
- User Agent: `Mozilla/5.0 (Linux; Android 12; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/96.0.4664.45 Mobile Safari/537.36`
- Touch: Enabled
- Platform: Android 12+
- 90Hz Display

---

### Pixel 7

**Portrait:**
```typescript
mcp__playwright__browser_resize({ width: 412, height: 915 })
```

**Specifications:**
- Screen Size: 6.3"
- Resolution: 1080 × 2400
- Pixel Ratio: 2.625
- User Agent: `Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Mobile Safari/537.36`
- Touch: Enabled
- Platform: Android 13+
- 90Hz Display

**Landscape:**
```typescript
mcp__playwright__browser_resize({ width: 915, height: 412 })
```

---

### Pixel 8

**Portrait:**
```typescript
mcp__playwright__browser_resize({ width: 412, height: 915 })
```

**Specifications:**
- Screen Size: 6.2"
- Resolution: 1080 × 2400
- Pixel Ratio: 2.625
- User Agent: `Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0.0.0 Mobile Safari/537.36`
- Touch: Enabled
- Platform: Android 14+
- 120Hz Display

---

### Galaxy S21

**Portrait:**
```typescript
mcp__playwright__browser_resize({ width: 360, height: 800 })
```

**Specifications:**
- Screen Size: 6.2"
- Resolution: 1080 × 2400
- Pixel Ratio: 3
- User Agent: `Mozilla/5.0 (Linux; Android 11; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/89.0.4389.72 Mobile Safari/537.36`
- Touch: Enabled
- Platform: Android 11+
- 120Hz Display

**Landscape:**
```typescript
mcp__playwright__browser_resize({ width: 800, height: 360 })
```

---

### Galaxy S22

**Portrait:**
```typescript
mcp__playwright__browser_resize({ width: 360, height: 780 })
```

**Specifications:**
- Screen Size: 6.1"
- Resolution: 1080 × 2340
- Pixel Ratio: 3
- User Agent: `Mozilla/5.0 (Linux; Android 12; SM-S901B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/98.0.4758.101 Mobile Safari/537.36`
- Touch: Enabled
- Platform: Android 12+
- 120Hz Display

---

### Galaxy S23

**Portrait:**
```typescript
mcp__playwright__browser_resize({ width: 360, height: 780 })
```

**Specifications:**
- Screen Size: 6.1"
- Resolution: 1080 × 2340
- Pixel Ratio: 3
- User Agent: `Mozilla/5.0 (Linux; Android 13; SM-S911B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Mobile Safari/537.36`
- Touch: Enabled
- Platform: Android 13+
- 120Hz Display

---

## Custom Viewports

### Common Mobile Sizes

**Extra Small (SE/Older Devices):**
```typescript
mcp__playwright__browser_resize({ width: 320, height: 568 })
```

**Small (iPhone SE 2nd gen):**
```typescript
mcp__playwright__browser_resize({ width: 375, height: 667 })
```

**Medium (Standard):**
```typescript
mcp__playwright__browser_resize({ width: 375, height: 812 })
```

**Large (Plus/Max models):**
```typescript
mcp__playwright__browser_resize({ width: 414, height: 896 })
```

**Extra Large (Tablets):**
```typescript
mcp__playwright__browser_resize({ width: 768, height: 1024 })
```

---

## Orientation Support

### Portrait to Landscape

**Test orientation changes:**

```typescript
// Start in portrait
mcp__playwright__browser_resize({ width: 393, height: 852 })
mcp__playwright__browser_snapshot()

// Rotate to landscape
mcp__playwright__browser_resize({ width: 852, height: 393 })
mcp__playwright__browser_snapshot()

// Verify layout adapts correctly
```

### Best Practices

1. **Always test both orientations** for critical features
2. **Verify responsive breakpoints** trigger correctly
3. **Check fixed positioning** doesn't break
4. **Test input fields** remain accessible
5. **Verify navigation** works in both orientations

---

## Device Selection Guide

### Which Devices to Test?

**Minimum Coverage:**
- 1 iPhone (latest)
- 1 Android (latest Pixel or Galaxy)
- 1 Tablet (iPad)

**Recommended Coverage:**
- iPhone 14/15 Pro (393×852)
- Pixel 7/8 (412×915)
- iPad Pro 11" (834×1194)

**Comprehensive Coverage:**
- iPhone 13 Pro (390×844)
- iPhone 14 Pro (393×852)
- iPhone 15 Pro (393×852)
- Pixel 7 (412×915)
- Galaxy S22 (360×780)
- iPad Pro 11" (834×1194)

### Device Priority

**High Priority:**
1. iPhone 14/15 Pro - Most common iOS device
2. Pixel 7/8 - Pure Android experience
3. iPad Pro - Tablet coverage

**Medium Priority:**
4. Galaxy S22/S23 - Samsung customizations
5. iPhone 13 Pro - Still widely used

**Low Priority:**
6. Older devices - Unless specific support needed

---

## Quick Reference Table

| Device | Width | Height | Pixel Ratio | Platform |
|--------|-------|--------|-------------|----------|
| iPhone 13 Pro | 390 | 844 | 3 | iOS 15+ |
| iPhone 14 Pro | 393 | 852 | 3 | iOS 16+ |
| iPhone 15 Pro | 393 | 852 | 3 | iOS 17+ |
| iPad Pro 11" | 834 | 1194 | 2 | iPadOS 15+ |
| Pixel 5 | 393 | 851 | 2.75 | Android 11+ |
| Pixel 7 | 412 | 915 | 2.625 | Android 13+ |
| Pixel 8 | 412 | 915 | 2.625 | Android 14+ |
| Galaxy S21 | 360 | 800 | 3 | Android 11+ |
| Galaxy S22 | 360 | 780 | 3 | Android 12+ |
