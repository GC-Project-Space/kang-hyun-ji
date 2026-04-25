---
name: Terminal CLI
description: 다크 모노스페이스 기반 개발자 도구 디자인 시스템. 터미널·CLI·AI 에이전트 UI에 최적.
colors:
  background: "#0A0A0A"
  surface: "#141414"
  surface-raised: "#1C1C1C"
  surface-active: "#262626"
  border: "#2A2A2A"
  border-strong: "#3D3D3D"
  foreground: "#E8E8E8"
  foreground-muted: "#888888"
  foreground-subtle: "#555555"
  primary: "#00D26A"
  on-primary: "#0A0A0A"
  amber: "#FFB800"
  cyan: "#5BCEFA"
  magenta: "#FF79C6"
  red: "#FF6B6B"
  blue: "#6BB3FF"
  success: "#00D26A"
  warning: "#FFB800"
  danger: "#FF6B6B"
typography:
  display-lg:
    fontFamily: "JetBrains Mono, Geist Mono, ui-monospace, monospace"
    fontSize: 48px
    fontWeight: "700"
    lineHeight: 56px
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: "JetBrains Mono, Geist Mono, ui-monospace, monospace"
    fontSize: 28px
    fontWeight: "600"
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: "JetBrains Mono, Geist Mono, ui-monospace, monospace"
    fontSize: 18px
    fontWeight: "600"
    lineHeight: 26px
  body-md:
    fontFamily: "JetBrains Mono, Geist Mono, ui-monospace, monospace"
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 22px
  body-sm:
    fontFamily: "JetBrains Mono, Geist Mono, ui-monospace, monospace"
    fontSize: 12px
    fontWeight: "400"
    lineHeight: 18px
  prompt:
    fontFamily: "JetBrains Mono, Geist Mono, ui-monospace, monospace"
    fontSize: 13px
    fontWeight: "500"
    lineHeight: 20px
  kbd:
    fontFamily: "JetBrains Mono, Geist Mono, ui-monospace, monospace"
    fontSize: 11px
    fontWeight: "600"
    lineHeight: 14px
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
spacing:
  unit: 4px
  gutter: 16px
  container-padding: 24px
  section-margin: 64px
  page-max-width: 1180px
elevation:
  inset-screen: "inset 0 0 0 1px rgba(255, 255, 255, 0.04), inset 0 1px 0 rgba(255, 255, 255, 0.06)"
  card-sm: "0 1px 0 0 rgba(255, 255, 255, 0.04)"
  card-md: "0 4px 12px -2px rgba(0, 0, 0, 0.4), 0 1px 0 0 rgba(255, 255, 255, 0.04)"
  glow-primary: "0 0 0 1px rgba(0, 210, 106, 0.4), 0 0 24px -4px rgba(0, 210, 106, 0.3)"
components:
  prompt-line:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    typography: "{typography.prompt}"
    prefix: "$ "
    prefixColor: "{colors.primary}"
  cursor-block:
    backgroundColor: "{colors.primary}"
    width: 8px
    height: 16px
    animation: "blink 1s step-end infinite"
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.DEFAULT}"
    height: 32px
    padding: 0 12px
    fontWeight: "600"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.DEFAULT}"
    height: 32px
    padding: 0 12px
    border: "1px solid {colors.border-strong}"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: 20px
    border: "1px solid {colors.border}"
    shadow: "{elevation.card-sm}"
  kbd:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.foreground-muted}"
    typography: "{typography.kbd}"
    rounded: "{rounded.sm}"
    padding: 2px 6px
    border: "1px solid {colors.border-strong}"
  status-dot:
    width: 8px
    height: 8px
    rounded: "{rounded.full}"
    success: "{colors.primary}"
    warning: "{colors.amber}"
    danger: "{colors.red}"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.DEFAULT}"
    height: 32px
    padding: 0 10px
    border: "1px solid {colors.border-strong}"
    caretColor: "{colors.primary}"
---

## Overview

Terminal CLI는 **개발자가 매일 보는 환경**의 시각 언어를 그대로 옮긴 다크 시스템이다. 모든 텍스트가 모노스페이스, 모든 색이 ANSI 8색 팔레트 직계 자손, 모든 그림자가 거의 없음. Raycast, Warp, Supabase docs, v0, JetBrains Toolbox에서 검증된 언어를 압축했다.

해커톤 맥락에서의 장점: (1) AI 에이전트·CLI 래퍼·로그 뷰어 데모에 **기본값으로 그럴듯**, (2) 모노 정렬만 잘 맞춰도 정보 밀도가 높아 보인다. 단점은 일반 소비자 앱에 쓰면 차갑게 느껴진다는 점.

## Colors

- 배경 `background`(거의 검정 `#0A0A0A`) — 순검정(`#000`)은 OLED에서만, 평범한 모니터엔 너무 깊다.
- 카드/패널은 `surface`·`surface-raised`로 단계 (`+0.03 lightness` 정도씩).
- 텍스트는 `foreground`(`#E8E8E8`) — 순백은 눈부심.
- 액센트는 **터미널 그린** `primary` 하나가 디폴트. 상태 색은 `amber`(warning)·`red`(danger)·`cyan`(info).
- ANSI 팔레트 색(`magenta`·`blue`)은 **코드 하이라이트·카테고리 라벨**에만.

## Typography

- **JetBrains Mono / Geist Mono 100%**. 타이틀도 본문도 키보드 라벨도 전부 모노. 이게 정체성의 95%.
- 디스플레이는 `letter-spacing: -0.03em`으로 빡빡하게. 모노는 자연 폭이 넓어 약간 조여야 헤드라인 인상이 산다.
- 헤드라인 weight 700. 본문 400.
- **숫자·코드는 `font-variant-numeric: tabular-nums`** 강제 (정렬 무너짐 방지).

## Layout

- 페이지 최대폭 1180px. 패딩 24px.
- 섹션 간 64px — 다른 시스템보다 좁다(터미널 환경의 정보 밀도 감각).
- **수평 디바이더는 `─────`** ASCII 보더로 표현하면 정체성 강해짐 (선택).
- 그리드 라인은 `1px solid border` (rgba 4% 정도) — 거의 안 보이지만 카드 경계는 잡힘.

## Elevation & Depth

- **그림자 거의 없음**. 카드는 `1px border` + `inset 0 1px 0 rgba(255,255,255,0.04)` 정도의 톱 하이라이트만.
- 인터랙티브 강조는 `glow-primary` (그린 후광 1px ring + 24px blur).
- 절대 `box-shadow: 0 10px 30px ...` 같은 부유 섀도우 쓰지 말 것 — 터미널 평면감 깨진다.

## Shapes

- 거의 직각 — `rounded.sm`(2px)·`DEFAULT`(4px)가 전부. 카드는 6~8px 허용.
- 버튼은 `rounded.full` 사용 안 함 (핀셋처럼 정확한 직각이 정체성).
- 아바타·아이콘 박스는 `rounded.sm` (Discord/Slack 스타일).

## Components

| 컴포넌트 | 용도 | 핵심 규칙 |
|---------|------|----------|
| `prompt-line` | 명령 입력 줄 | `$ ` 프리픽스 그린, 입력은 foreground |
| `cursor-block` | 깜빡이는 커서 | 8×16 그린 블록, `blink 1s step-end` |
| `kbd` | 단축키 표시 | surface-raised 배경, 작은 모노 라벨 |
| `status-dot` | 상태 점 | 8px 원, success/warning/danger 색 |
| `card` | 패널 | 1px border, 거의 평면 |
| `button-primary` | 주요 액션 | 그린 배검정 텍스트, 32px 높이 |
| `button-ghost` | 보조 액션 | 투명 + 1px border |

## Do's and Don'ts

- Do: **숫자·시간·코드는 모두 `tabular-nums`** 강제. 정렬 안 맞으면 시스템 인상 무너짐.
- Do: 키보드 단축키는 항상 `<kbd>⌘K</kbd>` 형태로 표시 — 사용자가 "쓰는 도구"임을 즉각 인지.
- Do: ASCII 디바이더(`──── SECTION ────`), 박스 그림(`┌─┐`)을 적극 활용 — 한 번에 정체성.
- Don't: 비-모노 타이포 섞지 말 것. Inter나 Sans 한 글자라도 들어가면 시스템 정체성 50% 손실.
- Don't: 무지개·파스텔·그라디언트 금지. ANSI 8색 너머는 외계어.
- Don't: 부드러운 그림자(rgba blur 10px+)를 쓰지 말 것 — 터미널은 평면이다.
