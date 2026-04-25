---
name: Playful Pastel
description: 둥글고 친근한 파스텔 디자인 시스템. 학습·소셜·소비자 앱에 즉시 어울리는 시각 언어.
colors:
  background: "#FFF9F0"
  surface: "#FFFFFF"
  surface-soft: "#FFF1E6"
  surface-cool: "#EFF4FF"
  foreground: "#2A2D3A"
  foreground-muted: "#6B7286"
  foreground-subtle: "#A4ABBE"
  border: "#F0E6D8"
  primary: "#5468FF"
  on-primary: "#FFFFFF"
  pink: "#FF6B9D"
  peach: "#FFB18A"
  mint: "#7FE0C9"
  butter: "#FFE07A"
  lavender: "#C5A8FF"
  sky: "#7AC9FF"
  success: "#3DCB95"
  warning: "#FFB544"
  danger: "#FF6B6B"
typography:
  display-lg:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: 64px
    fontWeight: "800"
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: 32px
    fontWeight: "700"
    lineHeight: 40px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: 22px
    fontWeight: "700"
    lineHeight: 30px
  title-lg:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: "700"
    lineHeight: 26px
  body-lg:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: "500"
    lineHeight: 26px
  body-md:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: "500"
    lineHeight: 22px
  label:
    fontFamily: "Nunito, ui-rounded, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: "700"
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 8px
  DEFAULT: 16px
  md: 20px
  lg: 28px
  xl: 36px
  full: 9999px
spacing:
  unit: 4px
  gutter: 20px
  container-padding: 28px
  card-gap: 20px
  section-margin: 80px
  page-max-width: 1180px
elevation:
  soft-xs: "0 2px 6px -1px rgba(84, 104, 255, 0.08)"
  soft-sm: "0 8px 20px -6px rgba(84, 104, 255, 0.18)"
  soft-md: "0 16px 40px -12px rgba(84, 104, 255, 0.22)"
  pop: "0 6px 0 0 rgba(42, 45, 58, 0.08)"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.full}"
    height: 52px
    padding: 0 28px
    shadow: "{elevation.pop}"
    fontWeight: "800"
  button-soft:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-lg}"
    rounded: "{rounded.full}"
    height: 52px
    padding: 0 24px
    fontWeight: "700"
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: 24px
    border: "2px solid {colors.border}"
    shadow: "{elevation.soft-sm}"
  sticker-badge:
    backgroundColor: "{colors.butter}"
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 6px 12px
  reaction-chip:
    backgroundColor: "{colors.surface-soft}"
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: 6px 14px
    border: "2px solid {colors.border}"
  avatar:
    width: 48px
    height: 48px
    rounded: "{rounded.full}"
    border: "3px solid {colors.surface}"
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.DEFAULT}"
    height: 52px
    padding: 0 18px
    border: "2px solid {colors.border}"
---

## Overview

Playful Pastel은 **친근하고 다정한** 인상이 핵심인 시스템이다. 둥근 코너, 부드러운 파스텔 팔레트, 통통한 sans 서체가 함께 만드는 정서적 톤. Duolingo의 캐릭터 톤, Arc 브라우저의 컬러 팝, Framer 캔버스의 카드 감성을 압축했다.

해커톤 맥락에서의 장점: (1) 학습·소셜·운동·노트 같은 **B2C 앱이 한순간에 정겹게**, (2) 컬러 팔레트가 풍부해 빈 화면도 컬러 블록만으로 채워짐. 단점은 엔터프라이즈·금융 도메인엔 진지함이 부족해 보인다는 점.

## Colors

- 배경 `background`(따뜻한 크림)이 디폴트. 차가운 인상이 필요하면 `surface-cool`(블루 화이트).
- 액센트는 **무지개 6종** (`pink`·`peach`·`mint`·`butter`·`lavender`·`sky`)을 자유롭게 — 단, 한 화면에 **3색까지만**.
- `primary`(인디고)는 CTA·링크 한정. 나머지 액센트는 카드 배경·뱃지·일러스트.
- 텍스트는 `foreground`(`#2A2D3A`) — 순검정 피하고 약간 보라 끼 있는 톤.

## Typography

- **Nunito** 단일 패밀리. 둥근 모서리가 시스템 정체성과 일치. 대안: Quicksand, Comfortaa.
- 헤드라인 weight 700~800. 본문 500. **400 weight 사용 금지** — 너무 얇아 다정함 손실.
- Display는 `letter-spacing: -0.02em`로 약간 조여 통통함 강조.
- 이모지(🌱, ✨, 🎉, 💡)를 헤드라인·라벨에 자연스럽게 섞으면 정체성이 한 단계 강화.

## Layout

- 페이지 최대폭 1180px. 컨테이너 padding 28px.
- 카드 간격 20px(촘촘하지 않게).
- 섹션 간 80px — 호흡 충분히. 빽빽한 레이아웃은 친근함을 죽인다.
- 카드 그리드는 2~3 column. 4 column 이상은 너무 정보적.

## Elevation & Depth

- 그림자는 **컬러 틴트**가 핵심 — `rgba(84, 104, 255, 0.18)` 같은 primary 색감 섀도우.
- 버튼·중요 카드엔 `pop` 섀도우(아래로 떨어진 6px 단단한 그림자) — Duolingo 풍의 "눌리는" 인상.
- hover 시 `transform: translateY(-2px)` + 섀도우 강화.

## Shapes

- **모든 코너 둥글게**. 카드 28px, 버튼은 `rounded.full` pill.
- 이미지·아바타는 무조건 원형(`rounded.full`).
- 0px 직각 사용 금지 — 시스템 일관성 깨짐.

## Components

| 컴포넌트 | 용도 | 핵심 규칙 |
|---------|------|----------|
| `button-primary` | 주요 CTA | 인디고 + pop 섀도우, pill |
| `button-soft` | 보조 CTA | 크림 배경 pill |
| `sticker-badge` | 라벨·뱃지 | butter/mint/peach 등 컬러 + 굵은 라벨 |
| `reaction-chip` | 인터랙션 | 2px 보더 + pill |
| `card` | 카드 | 2px 보더 + 컬러 틴트 섀도우 |
| `avatar` | 사용자 | 원형 + 3px 화이트 보더 |

## Do's and Don'ts

- Do: 카드 배경에 **파스텔 컬러 블록**(mint·peach·butter)을 번갈아 깔면 한 번에 정체성.
- Do: 일러스트나 큰 이모지를 헤드라인 옆에 두면 빈 공간이 자연스럽게 채워짐.
- Do: hover에 살짝 위로 뜨는 motion(`translateY(-2px)`) — 인터페이스가 살아있는 느낌.
- Don't: 다크 모드 적용 금지 — 시스템 정체성이 정반대(친근→차가움).
- Don't: 한 화면에 6색 다 쓰지 말 것. 3색까지가 친근함의 임계점.
- Don't: Sharp(0px) 코너 섞지 말 것 — 둥근 모서리가 시스템의 80%.
