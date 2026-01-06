# Chick-fil-A Portfolio Management Tool - Figma Design Specification

This document provides complete design specifications for recreating the Portfolio Management Tool in Figma.

---

## 1. DESIGN SYSTEM

### 1.1 Color Palette

#### Primary Colors (HSL Format)
| Token | HSL Value | Hex | Usage |
|-------|-----------|-----|-------|
| `--primary` | `351 83% 49%` | `#E51636` | CFA signature red, buttons, active states |
| `--primary-foreground` | `0 0% 100%` | `#FFFFFF` | Text on primary backgrounds |
| `--primary-hover` | `351 83% 42%` | `#C01130` | Hover state for primary elements |

#### Background & Surface Colors
| Token | HSL Value | Hex | Usage |
|-------|-----------|-----|-------|
| `--background` | `0 0% 99%` | `#FCFCFC` | Page background |
| `--foreground` | `0 0% 12%` | `#1F1F1F` | Primary text |
| `--card` | `0 0% 100%` | `#FFFFFF` | Card backgrounds |
| `--card-foreground` | `0 0% 12%` | `#1F1F1F` | Card text |
| `--muted` | `0 0% 96%` | `#F5F5F5` | Muted backgrounds |
| `--muted-foreground` | `0 0% 45%` | `#737373` | Secondary text |

#### Semantic Colors
| Token | HSL Value | Hex | Usage |
|-------|-----------|-----|-------|
| `--success` | `142 71% 45%` | `#22C55E` | Green status, completed |
| `--warning` | `38 92% 50%` | `#F59E0B` | Yellow status, attention |
| `--danger` | `351 83% 49%` | `#E51636` | Red status, errors |
| `--destructive` | `351 83% 49%` | `#E51636` | Delete actions |

#### Status Colors (Traffic Light)
| Status | Background | Text |
|--------|------------|------|
| Green | `#22C55E` | `#FFFFFF` |
| Yellow | `#EAB308` | `#000000` |
| Red | `#EF4444` | `#FFFFFF` |

#### Commitment Level Colors
| Level | Background | Text | Border |
|-------|------------|------|--------|
| To Be Considered | `#DBEAFE` (blue-100) | `#1D4ED8` (blue-700) | `#BFDBFE` (blue-200) |
| High | `#DCFCE7` (green-100) | `#15803D` (green-700) | `#BBF7D0` (green-200) |
| On Deck | `#FEF9C3` (yellow-100) | `#A16207` (yellow-700) | `#FEF08A` (yellow-200) |
| Backlog | `#F5F5F5` (muted) | `#1F1F1F` | `#E5E5E5` |

#### Border & Input Colors
| Token | HSL Value | Hex |
|-------|-----------|-----|
| `--border` | `0 0% 90%` | `#E5E5E5` |
| `--input` | `0 0% 90%` | `#E5E5E5` |
| `--ring` | `351 83% 49%` | `#E51636` |

---

### 1.2 Typography

#### Font Families
- **Primary/Body**: `Source Sans Pro`, system-ui, sans-serif
- **Display/Headings**: `Playfair Display`, serif (optional accent font)

#### Font Sizes & Weights
| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| H1 (Page Title) | 24px (1.5rem) | Bold (700) | 1.2 |
| H2 (Section Title) | 18px (1.125rem) | Semibold (600) | 1.3 |
| H3 (Card Title) | 16px (1rem) | Semibold (600) | 1.4 |
| Body | 14px (0.875rem) | Normal (400) | 1.5 |
| Small/Caption | 12px (0.75rem) | Normal (400) | 1.5 |
| Label | 14px | Medium (500) | 1.5 |
| Badge Text | 12px | Semibold (600) | 1 |
| KPI Number | 24px (1.5rem) | Bold (700) | 1.2 |

---

### 1.3 Spacing System

Based on 4px grid:
| Token | Value |
|-------|-------|
| `space-1` | 4px |
| `space-2` | 8px |
| `space-3` | 12px |
| `space-4` | 16px |
| `space-5` | 20px |
| `space-6` | 24px |
| `space-8` | 32px |
| `space-10` | 40px |
| `space-12` | 48px |

---

### 1.4 Border Radius

| Token | Value |
|-------|-------|
| `radius-sm` | 4px |
| `radius-md` | 6px |
| `radius-lg` | 8px |
| `radius-full` | 9999px |

---

### 1.5 Shadows

| Token | Value | Usage |
|-------|-------|-------|
| `shadow-soft` | `0 2px 8px -2px rgba(0,0,0,0.1)` | Cards, containers |
| `shadow-medium` | `0 4px 12px -4px rgba(0,0,0,0.15)` | Hover states, elevated cards |
| `shadow-elevated` | `0 8px 24px -8px rgba(0,0,0,0.2)` | Modals, dropdowns |

---

## 2. COMPONENT SPECIFICATIONS

### 2.1 Button Component

#### Sizes
| Size | Height | Padding X | Font Size | Border Radius |
|------|--------|-----------|-----------|---------------|
| Default | 40px | 16px | 14px | 6px |
| Small | 36px | 12px | 14px | 6px |
| Large | 44px | 32px | 14px | 6px |
| Icon | 40x40px | - | - | 6px |

#### Variants
| Variant | Background | Text | Border | Hover |
|---------|------------|------|--------|-------|
| Default (Primary) | `#E51636` | `#FFFFFF` | none | opacity 90% |
| Outline | `transparent` | `#1F1F1F` | 1px `#E5E5E5` | bg `#F5F5F5` |
| Secondary | `#F5F5F5` | `#1F1F1F` | none | opacity 80% |
| Ghost | `transparent` | `#1F1F1F` | none | bg `#F5F5F5` |
| Destructive | `#E51636` | `#FFFFFF` | none | opacity 90% |

#### States
- **Disabled**: opacity 50%, no pointer events
- **Focus**: 2px ring with `--ring` color, 2px offset

---

### 2.2 Badge Component

#### Base Style
- Padding: 4px 8px
- Border Radius: 6px
- Font Size: 12px
- Font Weight: 600

#### Variants
| Variant | Background | Text |
|---------|------------|------|
| Default | `#E51636` | `#FFFFFF` |
| Secondary | `#F5F5F5` | `#1F1F1F` |
| Outline | `transparent` | `#1F1F1F` |
| Success | `#22C55E` | `#FFFFFF` |
| Warning | `#F59E0B` | `#FFFFFF` |
| Danger | `#E51636` | `#FFFFFF` |

---

### 2.3 Card Component

- Background: `#FFFFFF`
- Border: 2px solid `#E5E5E5`
- Border Radius: 8px
- Padding: 24px
- Shadow (hover): `shadow-medium`

---

### 2.4 Input Component

- Height: 40px
- Padding: 12px
- Border: 2px solid `#E5E5E5`
- Border Radius: 6px
- Font Size: 14px
- Focus Border: `#E51636`
- Placeholder Color: `#737373`

---

### 2.5 Avatar Component

| Size | Dimensions | Font Size |
|------|------------|-----------|
| Small | 28x28px | 12px |
| Medium | 36x36px | 14px |
| Large | 44x44px | 16px |

- Shape: Circle (border-radius: 50%)
- Fallback Background: `#E51636`
- Fallback Text: `#FFFFFF`

---

### 2.6 Table Component

| Element | Specification |
|---------|---------------|
| Header Row | Background: `#F5F5F5`, font-weight: bold |
| Header Cell | Padding: 12px 16px |
| Body Row | Hover: bg `rgba(E51636, 0.05)` |
| Body Cell | Padding: 16px |
| Border | 2px solid `#E5E5E5` |

---

### 2.7 Tabs Component

- Tab List Border: 2px solid `#E5E5E5`
- Tab Item Padding: 12px 16px
- Active Tab: Background `#FFFFFF`, text bold
- Inactive Tab: Background transparent, text `#737373`

---

## 3. PAGE LAYOUTS

### 3.1 Projects Page (Main Dashboard)

```
┌──────────────────────────────────────────────────────────────────┐
│ HEADER (Primary Red Background: #E51636)                         │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ [Icon] Portfolio Management Tool           [+ New Project]  │ │
│ │        Restaurant Areas Design • user@email.com             │ │
│ └─────────────────────────────────────────────────────────────┘ │
├──────────────────────────────────────────────────────────────────┤
│ TOOLBAR                                                          │
│ ┌───────────────┐                    ┌──────────────┐ ┌───────┐ │
│ │ Dashboard|List│                    │ 🔍 Search... │ │Filters│ │
│ └───────────────┘                    └──────────────┘ └───────┘ │
├──────────────────────────────────────────────────────────────────┤
│ KPI CARDS ROW (6 columns on desktop)                            │
│ ┌─────┐ ┌─────────────┐ ┌──────────┐ ┌─────┐ ┌──────┐ ┌─────┐  │
│ │Total│ │To Be        │ │New This  │ │Green│ │Yellow│ │ Red │  │
│ │ 12  │ │Considered 3 │ │Week 2    │ │ 7   │ │  3   │ │  2  │  │
│ └─────┘ └─────────────┘ └──────────┘ └─────┘ └──────┘ └─────┘  │
├──────────────────────────────────────────────────────────────────┤
│ MAIN CONTENT (2-column grid)                                     │
│ ┌──────────────────────┐ ┌──────────────────────┐               │
│ │ Budget Summary       │ │ Status Distribution  │               │
│ │ ┌─────────────────┐  │ │ ┌────┐ ┌────┐ ┌────┐│               │
│ │ │ Budgeted: $XXX  │  │ │ │ 🟢 │ │ 🟡 │ │ 🔴 ││               │
│ │ │ Committed: $XXX │  │ │ │ 7  │ │ 3  │ │ 2  ││               │
│ │ │ Actual: $XXX    │  │ │ └────┘ └────┘ └────┘│               │
│ │ └─────────────────┘  │ └──────────────────────┘               │
│ └──────────────────────┘                                         │
│ ┌──────────────────────┐ ┌──────────────────────┐               │
│ │ Commitment Level     │ │ By Functional Area   │               │
│ │ [TBC][High][OD][BL]  │ │ [FOH][BOH][SDT]...   │               │
│ └──────────────────────┘ └──────────────────────┘               │
└──────────────────────────────────────────────────────────────────┘
```

#### Header Specifications
- Height: 72px
- Background: `#E51636` (primary)
- Container: max-width 1400px, centered
- Padding: 16px 24px
- Icon Container: 40x40px, rounded full, bg white/10%
- Title: 24px bold white
- Subtitle: 14px white/80%

#### KPI Card Specifications
- Grid: 6 columns on desktop, 3 on tablet, 2 on mobile
- Gap: 16px
- Card Padding: 16px
- Icon Container: 32px, rounded 8px, themed background
- Number: 24px bold
- Label: 12px muted-foreground

---

### 3.2 Projects List View

```
┌────────────────────────────────────────────────────────────────┐
│ TABLE                                                          │
├────────────────────────────────────────────────────────────────┤
│ Project Name │ Phase │ Status │ Commit │ Area │ Lead │ MS     │
├────────────────────────────────────────────────────────────────┤
│ Project A    │[badge]│  🟢    │[badge] │ FOH  │[ava] │ 2/5    │
│ Project B    │[badge]│  🟡    │[badge] │ BOH  │[ava] │ 1/3    │
└────────────────────────────────────────────────────────────────┘
```

#### Table Specifications
- Border: 2px solid `#E5E5E5`
- Border Radius: 8px
- Header Background: `#F5F5F5` (muted)
- Row Height: ~52px
- Row Hover: `rgba(#E51636, 0.05)`

---

### 3.3 Project Detail Page

```
┌────────────────────────────────────────────────────────────────┐
│ BACK BUTTON                          [Export] [Edit] [Delete]  │
├────────────────────────────────────────────────────────────────┤
│ Project Title                        Last updated: Dec 30, 2025│
│ [Status Badge]                                                 │
├────────────────────────────────────────────────────────────────┤
│ TABS: [Overview] [Milestones] [Budget] [Resources] [Materials]│
├────────────────────────────────────────────────────────────────┤
│ TAB CONTENT                                                    │
│                                                                │
│ ┌─────────────────┐ ┌─────────────────┐                       │
│ │ Problem to Solve│ │ Key Information │                       │
│ │ ...             │ │ Phase: ...      │                       │
│ │                 │ │ Area: ...       │                       │
│ └─────────────────┘ └─────────────────┘                       │
└────────────────────────────────────────────────────────────────┘
```

---

### 3.4 New Project Form (Modal)

```
┌────────────────────────────────────────────────────────────────┐
│ Create New Project                                    [X Close]│
├────────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────┐ ┌─────────────────────────┐       │
│ │ Left Column             │ │ Right Column            │       │
│ │                         │ │                         │       │
│ │ Project Name *          │ │ Category                │       │
│ │ [________________]      │ │ [Select...]             │       │
│ │                         │ │                         │       │
│ │ Staff Lead              │ │ Deliverable             │       │
│ │ [Select person...]      │ │ [Select...]             │       │
│ │                         │ │                         │       │
│ │ Status | Phase          │ │ Requested By | Sprint   │       │
│ │ [🟢  ▾] [Select ▾]      │ │ [Select...]   [Q1-2025] │       │
│ │                         │ │                         │       │
│ │ Area | Commitment       │ │ Sponsor | A&V Needed    │       │
│ │ [FOH▾] [High ▾]         │ │ [Select...] [Yes/No]    │       │
│ │                         │ │                         │       │
│ │ Ownership | Group       │ │ Request | Start | End   │       │
│ │ [Select ▾] [Select ▾]   │ │ [📅] [📅] [📅]          │       │
│ │                         │ │                         │       │
│ │                         │ │ Problem to Solve        │       │
│ │                         │ │ [________________]      │       │
│ │                         │ │                         │       │
│ │                         │ │ Additional Info         │       │
│ │                         │ │ [________________]      │       │
│ └─────────────────────────┘ └─────────────────────────┘       │
├────────────────────────────────────────────────────────────────┤
│                                        [Cancel] [Create Project]│
└────────────────────────────────────────────────────────────────┘
```

#### Form Specifications
- Modal Max Width: 896px (max-w-4xl)
- Modal Max Height: 90vh with scroll
- 2-Column Grid with 24px gap
- Input Height: 40px
- Textarea Min Height: 100px
- Button Row: border-top, padding-top 16px

---

## 4. ICONS

Using **Lucide React** icon set. Key icons used:

| Icon | Usage |
|------|-------|
| `UtensilsCrossed` | App logo/branding |
| `Plus` | Create new |
| `Search` | Search input |
| `Filter` | Filter menu |
| `LayoutDashboard` | Dashboard view |
| `List` | List view |
| `Trash2` | Delete action |
| `CalendarIcon` | Date picker |
| `BarChart3` | Stats/analytics |
| `TrendingUp` | Positive trend |
| `DollarSign` | Budget/money |
| `CheckCircle2` | Completed/success |
| `Clock` | Time/pending |
| `AlertTriangle` | Warning |
| `Target` | Goals/objectives |
| `Inbox` | Inbox/requests |
| `CalendarPlus` | New items |
| `ChevronLeft` | Back navigation |
| `Edit` | Edit action |
| `FileDown` | Export/download |

---

## 5. RESPONSIVE BREAKPOINTS

| Breakpoint | Min Width | Grid Columns |
|------------|-----------|--------------|
| Mobile | 0px | 1-2 |
| Tablet (md) | 768px | 2-3 |
| Desktop (lg) | 1024px | 3-4 |
| Wide (xl) | 1280px | 6 |

---

## 6. ANIMATIONS

| Animation | Duration | Easing |
|-----------|----------|--------|
| `fade-in` | 300ms | ease-out |
| `accordion-down/up` | 200ms | ease-out |
| Transition (colors) | 150ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Transition (normal) | 200ms | cubic-bezier(0.4, 0, 0.2, 1) |

---

## 7. FORM FIELD REFERENCE

### Project Form Fields

| Field | Type | Options |
|-------|------|---------|
| Project Name | Text Input | Required |
| Status | Select | Green, Yellow, Red |
| Inno Phase | Select | Anticipate, Understand, Imagine, Prototype, Validate, Launch |
| Functional Area | Select | FOH, BOH, SDT, Generalist, Leadership |
| Commitment Level | Select | To Be Considered, High, On Deck, Backlog |
| Project Ownership | Select | Brand Led, Design Led, Design Led \| Develop, Stakeholder Led |
| Project Group | Select | Strategies, Standards |
| Category | Select | SOS, Core, Liaisons |
| Business Outcome | Select | POV, Strategy, Standard, Detail, Pre-Defined Solution, Consultation |
| Requested By | Select | Design Consultant, Project Leader, Design Development Leadership, Design Operations, External Partner, Other |
| Sponsor | Select | Design Leadership, Develop Leadership |
| Assessment & Validation | Select | Yes, No |
| Staff Lead | Person Picker | Dropdown with avatar search |
| Design Consultant | Person Picker | Dropdown with avatar search |
| Request Date | Date Picker | Calendar |
| Start Date | Date Picker | Calendar |
| End Date | Date Picker | Calendar |
| Sprint Start | Text Input | e.g., "Q1-2025" |
| Problem to Solve | Textarea | Multiline |
| Additional Info | Textarea | Multiline |

---

## 8. DARK MODE SPECIFICATIONS

#### Dark Mode Color Overrides
| Token | Light HSL | Dark HSL |
|-------|-----------|----------|
| `--background` | `0 0% 99%` | `0 0% 8%` |
| `--foreground` | `0 0% 12%` | `0 0% 98%` |
| `--card` | `0 0% 100%` | `0 0% 10%` |
| `--primary` | `351 83% 49%` | `351 83% 55%` |
| `--muted` | `0 0% 96%` | `0 0% 18%` |
| `--border` | `0 0% 90%` | `0 0% 20%` |

---

## 9. ASSETS NEEDED

1. **Fonts**
   - Source Sans Pro (400, 500, 600, 700)
   - Playfair Display (400, 700) - optional

2. **Icons**
   - Lucide icon set (or equivalent)

3. **Images**
   - User avatars (circular, with initials fallback)

---

## 10. FIGMA FRAME SIZES

| Frame | Desktop | Tablet | Mobile |
|-------|---------|--------|--------|
| Projects Page | 1440×900 | 768×1024 | 375×812 |
| Project Detail | 1440×1200 | 768×1200 | 375×1400 |
| New Project Modal | 896×800 | 700×800 | 375×900 |
| Filter Popover | 300×400 | 300×400 | 300×400 |

---

*This specification is designed for Figma LLM tools to recreate the exact visual design of the Portfolio Management Tool.*
