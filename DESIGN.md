---
name: Carlos Huanca Portfolio
description: Interactive trajectory map styled as a working Kanagawa/Nord console workspace.
colors:
  sumi-ink-deep: "#16161D"
  sumi-ink: "#1F1F28"
  sumi-surface: "#2A2A37"
  sumi-border: "#363646"
  sumi-border-strong: "#54546D"
  fuji-paper: "#CDD9E5"
  old-paper: "#ADBAC7"
  muted-paper: "#909DAB"
  crystal-blue: "#6CB6FF"
  spring-blue: "#7FB4CA"
  spring-green: "#98BB6C"
  carp-yellow: "#E6C384"
  oni-violet: "#957FB8"
  sakura-pink: "#D27E99"
  tmux-nord-ground: "#2E3440"
  tmux-nord-window: "#3B4252"
  tmux-nord-active: "#6CB6FF"
  tmux-nord-text: "#ADBAC7"
  tmux-nord-bright: "#CDD9E5"
typography:
  display:
    fontFamily: "Public Sans Variable, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Public Sans Variable, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Public Sans Variable, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  list-copy:
    fontFamily: "Public Sans Variable, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.5
  mono:
    fontFamily: "JetBrains Mono Variable, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: "-0.01em"
  mono-label:
    fontFamily: "JetBrains Mono Variable, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0em"
rounded:
  sharp: "0px"
  tile: "2px"
  frame: "3px"
spacing:
  hairline: "1px"
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  topbar: "36px"
  statusbar: "38px"
components:
  tmux-window:
    backgroundColor: "{colors.tmux-nord-window}"
    textColor: "{colors.tmux-nord-text}"
    typography: "{typography.mono}"
    rounded: "{rounded.tile}"
    height: "26px"
    padding: "0 10px"
  tmux-window-active:
    backgroundColor: "{colors.tmux-nord-active}"
    textColor: "{colors.tmux-nord-ground}"
    typography: "{typography.mono}"
    rounded: "{rounded.tile}"
    height: "26px"
    padding: "0 10px"
  top-link:
    backgroundColor: "{colors.tmux-nord-ground}"
    textColor: "{colors.tmux-nord-text}"
    typography: "{typography.mono}"
    rounded: "{rounded.tile}"
    height: "26px"
    padding: "0 8px"
  top-link-cv:
    backgroundColor: "{colors.tmux-nord-window}"
    textColor: "{colors.tmux-nord-bright}"
    typography: "{typography.mono}"
    rounded: "{rounded.tile}"
    height: "26px"
    padding: "0 8px"
  node-tile:
    backgroundColor: "{colors.sumi-ink}"
    textColor: "{colors.crystal-blue}"
    rounded: "{rounded.tile}"
    size: "30px"
  status-filter:
    backgroundColor: "{colors.sumi-ink-deep}"
    textColor: "{colors.old-paper}"
    typography: "{typography.mono}"
    rounded: "{rounded.sharp}"
    height: "38px"
    padding: "0 12px"
  status-filter-active:
    backgroundColor: "{colors.sumi-surface}"
    textColor: "{colors.fuji-paper}"
    typography: "{typography.mono}"
    rounded: "{rounded.sharp}"
    height: "38px"
    padding: "0 12px"
  status-mode-block:
    backgroundColor: "{colors.crystal-blue}"
    textColor: "{colors.sumi-ink-deep}"
    typography: "{typography.mono}"
    rounded: "{rounded.sharp}"
    height: "38px"
    padding: "0 12px"
  detail-window:
    backgroundColor: "{colors.sumi-ink}"
    textColor: "{colors.fuji-paper}"
    rounded: "{rounded.frame}"
    width: "322px"
  detail-action:
    backgroundColor: "#2A2E3D"
    textColor: "{colors.fuji-paper}"
    typography: "{typography.mono}"
    rounded: "{rounded.tile}"
    padding: "9px 11px"
  list-row:
    backgroundColor: "{colors.sumi-ink}"
    textColor: "{colors.fuji-paper}"
    rounded: "{rounded.tile}"
    padding: "10px 12px"
  list-row-selected:
    backgroundColor: "{colors.sumi-surface}"
    textColor: "{colors.fuji-paper}"
    rounded: "{rounded.tile}"
    padding: "10px 12px"
---

# Design System: Carlos Huanca Portfolio

## Overview
**Creative North Star: "The Live Workspace"**

The portfolio borrows the owner's actual working console instead of a generic terminal costume: Ghostty's pane holds a tmux status bar in the owner's Nord/Ukiyo colors, Neovim supplies the Kanagawa Wave / gentleman-kanagawa-blur palette and lualine-style bottom bar, and LazyGit's bordered, left-aligned list rows shape the detail and list panels. The graph of Carlos's trajectory stays the main artifact and the console chrome frames it without fake commands, fake git state, or invented telemetry.

The surface is flat sumi ink with warm fuji-paper text, syntax-colored square tiles, and hairline frames. Glass, blur, glow, neon, scanlines, and floating orb nodes were the previous world and are explicitly rejected. Chrome recedes: two thin bars, one centered map, and one solid detail window.

**Key Characteristics:**
- Full-viewport map framed by a 36px Nord tmux top bar and a 38px Kanagawa Neovim bottom statusline.
- Warm paper text (`#DCD7BA`, `#C8C093`, `#A8A28C`) on sumi-ink grounds; category colors follow Kanagawa Wave syntax roles.
- Square 30px icon tiles with 1px syntax-colored borders and 2px corners instead of circles, orbs, or glow.
- Solid, flat panels with 1px `#54546D` borders; no `backdrop-filter`, gradients, or glowing halos.
- Compact mono metadata and controls (`JetBrains Mono Variable`) balanced by readable Public Sans prose for descriptions.

## Colors
The palette is a two-part console: Kanagawa Wave sumi ink and syntax colors for the workspace, and Nord/Ukiyo tokens for the tmux bar that stays pinned to the top.

### Primary
- **Crystal Blue** (`#7E9CD8`): Active statusline mode block (`MAPA`/`LISTA`), detail action border and tint, profile frame border. It is the single action/selection blue.
- **Spring Blue** (`#7FB4CA`): Skill category color and modal link color.
- **Oni Violet** (`#957FB8`): Experience category color.
- **Carp Yellow** (`#E6C384`): Project category color.
- **Spring Green** (`#98BB6C`): Technology category color.
- **Sakura Pink** (`#D27E99`): AI/model category color.

### Secondary
- **Tmux Nord Ground** (`#2E3440`): Top bar field, top-link rest state.
- **Tmux Nord Window** (`#3B4252`): Inactive view window, CV button background.
- **Tmux Nord Active** (`#88C0D0`): Active view window and focus ring.
- **Tmux Nord Text** (`#D8DEE9`): Top bar labels and links.
- **Tmux Nord Bright** (`#ECEFF4`): Wordmark name and CV link.

### Neutral
- **Sumi Ink Deep** (`#16161D`): Statusline ground, list/detail header bars, viewport meta color.
- **Sumi Ink** (`#1F1F28`): Map canvas, solid detail and list bodies, default node tile fill.
- **Sumi Surface** (`#2A2A37`): Hover/selected node and list row background, active filter tab, zoom buttons.
- **Sumi Border** (`#363646`): Internal dividers between statusline sections and panel rows.
- **Sumi Border Strong** (`#54546D`): Detail/list panel borders, profile card border, inactive edge color.
- **Fuji Paper** (`#DCD7BA`): Primary text and detail window headings.
- **Old Paper** (`#C8C093`): Secondary labels and detail description copy.
- **Muted Paper** (`#A8A28C`): Metadata, list descriptions, dates, related counts.

### Named Rules
**The Warm Paper Rule.** All text is tinted paper (`#DCD7BA`, `#C8C093`, or `#A8A28C`), never pure white or neutral gray; all three pass AA on `#1F1F28`, and muted paper reaches 7.04:1 on `#16161D`.

**The One Node Color Rule.** A category's syntax color appears only on its node tile border/icon, its detail visual marker, related-row dots, and focused edges; the chrome stays Nord/sumi.

**The Two Rails Rule.** The top bar uses only Nord tokens and the bottom bar uses only Kanagawa/sumi tokens. Do not mix category colors into the tmux rail or Nord grays into the statusline.

## Typography
**Display Font:** Public Sans Variable (`system-ui`, sans-serif fallback) — sturdy, neutral, highly legible prose face that stays out of the console's way without using the overused Geist default.
**Body Font:** Public Sans Variable.
**Label/Mono Font:** JetBrains Mono Variable (`ui-monospace`, SFMono-Regular, Menlo, monospace) — the working-console voice for bars, node labels, buttons, dates, and counts.

### Hierarchy
- **Display** (Public Sans, 600, 20px, 1.25 line-height, -0.025em tracking): Detail window node title (`h2`); balances over two lines.
- **Title** (Public Sans, 600, 15px, 1.2 line-height, -0.02em tracking): Center profile node name.
- **Body** (Public Sans, 400, 13px, 1.65 line-height, up to 70ch): Detail descriptions and empty states.
- **List Copy** (Public Sans, 400, 13px, 1.5 line-height): Node descriptions in the list picker.
- **Mono** (JetBrains Mono, 400, 11px, 1.35 line-height, -0.01em tracking): Map node labels, related rows, buttons, corner metadata.
- **Mono Label** (JetBrains Mono, 400, 11.5px, single line): Top bar session/windows/links, statusline filters, count, and mode block.

## Layout
The page is a fixed `100dvh` workspace with no document scroll. The top bar overlays the top edge (`--topbar: 36px`; 44px at ≤720px) and the statusline overlays the bottom edge (`--statusbar: 38px`; 44px at ≤720px). The map canvas runs full-bleed between them and centers a `1050px × 890px` graph stage scaled by `min(viewportWidth / 1050, viewportHeight / 890) * zoom`. Detail windows anchor right at `top: 48px`, `width: 322px`, with `max-height: calc(100dvh - 48px - var(--statusbar) - 14px)`.

Breakpoints:
- `> 900px`: Detail window floats right; list picker is `min(680px, 100% - 48px)` centered, shifting left by 170px and narrowing to `100% - 400px` when the detail is open.
- `≤ 900px`: Detail becomes a bottom sheet (`left/right: 12px`, `max-height: min(58dvh, 480px)`); list stays centered; statusline hides file name and node count; related rows split into two columns.
- `≤ 720px`: Top bar and statusline grow to 44px, the wordmark shortens to `carlos`, window indexes hide, LinkedIn becomes icon-only, detail becomes a full-width bottom sheet (`10px` insets), related rows return to one column, and the initial view defaults to `lista` so the graph does not open as an unreadable miniature.
- `≤ 360px`: Filter and zoom buttons tighten; CV collapses to its download icon.

Spacing rhythm uses 1px hairlines, 4/8/12/16px internal increments; the map breathes by keeping full-bleed negative space around the central web.

## Elevation & Depth
Flat surfaces with structural borders are the default. Depth comes from tonal steps (`#16161D` → `#1F1F28` → `#2A2A37`), a 1px border, and two soft drop shadows only under floating panels. No blur, backdrop-filter, gradients, or colored halos.

**Shadow Vocabulary**
- **Detail and list float** (`0 18px 36px -22px rgba(0, 0, 0, .85)` / `.8`): Only `.detail-panel` and `.node-list`; offsets downward with a soft negative spread.
- **Modal frame** (`0 24px 48px -20px rgba(0, 0, 0, .7)`): `.glass-modal .ant-modal-content`.
- **None** (`none`): Top bar, statusline, nodes, tiles, buttons, filter tabs.

## Shapes
Corners are tight and mechanical: `2px` for icon tiles, buttons, rows, and tmux windows; `3px` for the profile card, detail window, list panel, and modal frame; `0px` for full-width statusline sections and filter tabs. Borders are `1px` and always complete around an element; there are no one-sided accent stripes. The profile photo is a `64px` square frame with `2px` corners; node tiles are `30px` squares; graph edges are `1px` curves (`1.5px` focused) with round caps and dashed membership lines. Circular avatars, glow rings, rounded glass cards, and pill shapes are retired.

## Components

### Tmux Top Bar
A 36px (44px mobile) Nord rail spanning the viewport top with three zones: session (`carlos@huanca:~/portfolio` with terminal icon), window tabs, and right-aligned links. Window tabs are 26px tall (36px mobile), 2px corners, `#3B4252` ground with `#D8DEE9` text; active tab flips to `#88C0D0` ground with `#2E3440` bold text. Top links are 26px tall (36px mobile), transparent/ground fill, `#D8DEE9`; hover uses `#434C5E` and `#ECEFF4`; CV uses `#3B4252` fill with a `#4C566A` border. Focus-visible is a 2px `#88C0D0` outline inset by 2px.

### Graph Nodes
Each node is a 132px-wide button centered on its graph coordinate, with a transparent 1px border and 3px radius. Inside sits a 30px square tile (`2px` corners, `1px` border mixed 52% category color / 48% `#54546D`, `11%` category tint over `#1F1F28`) above a centered 11px JetBrains Mono label. Hover fills 8% category over `#2A2A37` with a 35% category border; selected fills 14% category over `#2A2A37` with a 60% category border; related labels brighten to `#DCD7BA`; filter-context nodes drop to `0.68` opacity and restore on hover/selection. The profile node is a 190px × ~138px solid `#1F1F28` card with a `#54546D` border, a 64px square photo frame, 15px Public Sans name, and 9px uppercase mono subtitle; selected/hover uses `#2A2A37` ground and a blue-mixed border.

### Detail Window
A solid 322px right-side Neovim-style float with `1px #54546D` border, `3px` corners, and a sticky 34px `#16161D` header bar (`detalle://<id>` in 11px muted mono, 28px close button). Body: 16px padding, 58px square visual tile beside category label (10px mono with 7px square marker), 20px Public Sans title, 10.5px mono date, and 13px/1.65 old-paper description. The full-width action is 2px corners, blue-mixed border (`#6B7CA8`), `#2A2E3D` fill, `#DCD7BA` 11px mono label, right ArrowUpRight icon; hover raises blue tint and border to `#7E9CD8`. The connections header sits on a `#363646` divider with a `#2A2A37` count badge. Related rows are 32px min-height mono links with a 6px category square, ellipsis label, and chevron; hover adds `#2A2A37` fill and `#363646` border. On ≤900px the whole window becomes a bottom sheet.

### List Picker
An fzf/Snacks-style centered panel (`min(680px, 100% - 48px)`) with solid `#1F1F28` ground, `1px #54546D` border, 3px corners, and a sticky 34px `#16161D` header (`resultados` / `<n> nodos`). Rows are 2px-corner buttons with 30px square category tiles, 12px mono names, 13px Public Sans descriptions truncated to one line, and a chevron. Hover fills `#2A2A37`; selected fills 14% category over `#2A2A37` with a category-mixed border.

### Statusline
A 38px (44px mobile) Kanagawa lualine-style rail: `#16161D` ground with `#363646` top border. Left: crystal-blue `MAPA`/`LISTA` mode block (`min-width: 62px`, `#16161D` bold 11px mono), then muted `recorrido.portfolio` file label. Center: filter tabs (`Todo`, `Experiencia`, `Proyectos`, `Tecnologías`) with `#C8C093` labels, hover/active `#2A2A37` ground, active label in category color (or `#DCD7BA` for Todo), 600 weight. Right: muted count (`24 nodos · 40 enlaces` from rendered map, or result count in list) and a zoom cluster (`−`, percentage, `+`, reset) of 32px-wide (`34px` mobile) `#2A2A37` buttons with `#363646` dividers, hover `#54546D`, disabled `0.35` opacity.

### Modal Shell
Ant Design modal restyled to the same world: `#1F1F28` content with `1px #54546D` border and 3px corners; `#16161D` header bar with 13px JetBrains Mono title; 18px/20px body with Public Sans 14px/1.65 prose; `#7FB4CA` links; square 150px profile photo frame in modals; dark `rgba(22, 22, 29, 0.72)` mask.

### Motion
Transitions are short (`140–160ms ease`) and limited to background, color, border-color, stroke, and opacity. There are no idle/glow animations, transforms on hover, or layout-shifting effects. `prefers-reduced-motion: reduce` removes all transitions and animations inside `.portfolio`.

## Do's and Don'ts
### Do:
- **Do** keep the map full-viewport under the top bar and above the statusline; use the `1050×890` centered stage scale for map layout.
- **Do** use `#1F1F28` sumi ink as the ground, `#DCD7BA` fuji paper for primary text, and `#A8A28C` muted paper for metadata, maintaining AA contrast.
- **Do** use `1px` full borders (`#363646` internal, `#54546D` frames) and 2px/3px corners; use category color only on node tiles, markers, related dots, and focused edges.
- **Do** keep the top rail Nord (`#2E3440`, `#3B4252`, `#88C0D0`, `#D8DEE9`) and the bottom rail Kanagawa/sumi (`#16161D`, `#7E9CD8`, `#DCD7BA`).
- **Do** show real counts and real node/edge data in the statusline; keep Spanish copy and real links.
- **Do** default to `lista` on ≤720px screens and keep the `mapa` tab available with zoom controls.
- **Do** keep focus-visible as a 2px `#88C0D0` outline and preserve semantic buttons, links, aria-pressed, and hidden detail behavior.

### Don't:
- **Don't** reintroduce glassmorphism, `backdrop-filter`, radial glows, orbit rings, neon/cyberpunk effects, scanlines, or gradient text.
- **Don't** use circles for node icons or avatars, rounded card grids, nested cards, or pill-shaped controls.
- **Don't** add one-sided accent bars, inset border stripes, or hard offset shadows.
- **Don't** use pure white/gray text on sumi grounds; use the paper tokens.
- **Don't** invent git branch names, fake shell commands, benchmark claims, or decorative metrics.
- **Don't** use JetBrains Mono for long prose or Public Sans for console chrome labels.
