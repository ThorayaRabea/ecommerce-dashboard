# Figma Design Context
> Reference this file for ALL design decisions. Do not deviate from these tokens.

---

## Tech Stack
- Next.js + TypeScript
- MUI (Material UI)
- Redux Toolkit
- Tailwind CSS

---

## Colors

| Token | Value | Usage |
|-------|-------|-------|
| primary | `#4EA674` | Brand green — buttons, active/hover, badges, chart line |
| dark | `#023337` | Logo area, headings, button text |
| secondary | `#6467F2` | Links, some progress bars |
| text.primary | `#23272E` | Titles, table data, values |
| text.secondary | `#6A717F` | Labels, placeholder, subtitles, headers |
| text.muted | `#9CA3AF` | Subtle text, counts |
| positive | `#21C45D` | Active, Paid, Delivered, Completed |
| negative | `#EF4343` | Inactive, Unpaid, Cancelled |
| warning | `#FBBD23` | VIP |
| pending | `#F59F0A` | Pending status |
| bg.card | `#FFFFFF` | Cards, tables, containers |
| bg.green | `#EAF8E7` | Table headers, inactive tabs, toggles |
| bg.gray | `#F9FAFB` | Search bar, hover, disabled |
| bg.image | `#F3F4F6` | Image placeholders |
| border | `#E5E7EB` | Container/input borders |
| border.light | `#F3F4F6` | Table cell bottom borders |
| shadow | `0px 1px 3px 0px rgba(0,0,0,0.2)` | Card/table shadow |
| shadow.hover | `0px 2px 8px rgba(0,0,0,0.15)` | Hover shadow |

---

## Typography

| Token | Value |
|-------|-------|
| fontSize.xs | 11px |
| fontSize.sm | 12px |
| fontSize.md | 13px |
| fontSize.base | 14px |
| fontSize.lg | 18px |
| fontSize.xl | 22px |
| fontSize.2xl | 24px |
| fontSize.3xl | 28px |
| fontWeight.medium | 500 |
| fontWeight.semibold | 600 |
| fontWeight.bold | 700 |
| fontFamily | "Lato" (sidebar), MUI default (everywhere else) |

---

## Spacing (MUI units × 8px)

| Token | MUI | px |
|-------|-----|----|
| spacing.xxs | 0.5 | 4px |
| spacing.xs | 1 | 8px |
| spacing.sm | 1.5 | 12px |
| spacing.md | 2 | 16px |
| spacing.lg | 2.5 | 20px |
| spacing.xl | 3 | 24px |

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| radius.sm | 8px | Cards, tables, buttons, inputs |
| radius.full | 50px | Pills, toggles, badges |
| radius.circle | 50% | Avatars, dots, toggles |

---

## Usage Rules
- Always use `bg.green` (#EAF8E7) for table headers, not white or gray
- Status badges use `radius.full` (50px) always
- Avatars always use `radius.circle` (50%)
- Cards and tables always have `shadow` and `radius.sm`
- On hover, cards upgrade to `shadow.hover`
- Do NOT add columns, fields, or components not explicitly requested
- Do NOT invent colors outside this token list
-