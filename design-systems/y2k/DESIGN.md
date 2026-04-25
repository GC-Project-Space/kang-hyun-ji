---
name: Y2K Aqua
description: 2000년대 초 Mac OS X Aqua/Frutiger Aero 풍의 글로시·크롬·라디얼 그라디언트 디자인 시스템.
colors:
  background: "#E0EEFF"
  background-deep: "#A8CFFF"
  surface: "#FFFFFF"
  surface-glass: "rgba(255, 255, 255, 0.6)"
  foreground: "#0B2A52"
  foreground-muted: "#3F5A85"
  foreground-subtle: "#7A8FB3"
  primary: "#1976FF"
  on-primary: "#FFFFFF"
  aqua: "#00C8FF"
  candy-pink: "#FF5BBF"
  candy-lime: "#A8FF60"
  candy-orange: "#FFAA3D"
  chrome-light: "#F0F4F8"
  chrome-dark: "#B6C2D0"
  reflection: "rgba(255, 255, 255, 0.85)"
typography:
  display-lg:
    fontFamily: "Inter, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 64px
    fontWeight: "700"
    lineHeight: 70px
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: "Inter, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 32px
    fontWeight: "600"
    lineHeight: 38px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: "Inter, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 22px
    fontWeight: "600"
    lineHeight: 28px
  body-lg:
    fontFamily: "Inter, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 24px
  body-md:
    fontFamily: "Inter, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 14px
    fontWeight: "500"
    lineHeight: 20px
  label:
    fontFamily: "Inter, Helvetica Neue, Helvetica, Arial, sans-serif"
    fontSize: 12px
    fontWeight: "600"
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 18px
  lg: 24px
  xl: 32px
  pill: 9999px
spacing:
  unit: 4px
  gutter: 20px
  container-padding: 28px
  card-gap: 20px
  section-margin: 80px
  page-max-width: 1180px
gradients:
  aqua-button: "linear-gradient(180deg, #6BB6FF 0%, #1976FF 50%, #0E54CC 50.1%, #1976FF 100%)"
  aqua-button-hover: "linear-gradient(180deg, #88C5FF 0%, #2A86FF 50%, #1B61D6 50.1%, #2A86FF 100%)"
  chrome: "linear-gradient(180deg, #FCFDFE 0%, #E5EAF0 50%, #C8D2DC 50.1%, #DEE5ED 100%)"
  page-bg: "radial-gradient(ellipse at top, #E0EEFF 0%, #B7D6FF 60%, #A8CFFF 100%)"
  candy-pink: "linear-gradient(180deg, #FF92D6 0%, #FF5BBF 50%, #E63CA0 50.1%, #FF5BBF 100%)"
  candy-lime: "linear-gradient(180deg, #C9FF8C 0%, #A8FF60 50%, #82E040 50.1%, #A8FF60 100%)"
  glass-card: "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.55) 100%)"
elevation:
  aqua-glow: "0 4px 12px -2px rgba(25, 118, 255, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.6), inset 0 -2px 4px rgba(0, 50, 150, 0.2)"
  candy-pink-glow: "0 4px 12px -2px rgba(255, 91, 191, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.6)"
  chrome-bevel: "inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 -1px 0 rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 30, 80, 0.18)"
  card: "0 12px 32px -12px rgba(0, 50, 150, 0.25), 0 2px 4px rgba(0, 30, 80, 0.08)"
  glass: "0 8px 24px -8px rgba(0, 50, 150, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.8)"
components:
  button-aqua:
    background: "{gradients.aqua-button}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body-md}"
    rounded: "{rounded.pill}"
    height: 38px
    padding: 0 22px
    shadow: "{elevation.aqua-glow}"
    fontWeight: "600"
    textShadow: "0 -1px 0 rgba(0, 30, 80, 0.4)"
  button-chrome:
    background: "{gradients.chrome}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.pill}"
    height: 38px
    padding: 0 22px
    shadow: "{elevation.chrome-bevel}"
    border: "1px solid rgba(0, 30, 80, 0.18)"
  glass-card:
    background: "{gradients.glass-card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: 28px
    border: "1px solid rgba(255, 255, 255, 0.7)"
    shadow: "{elevation.glass}"
    backdropFilter: "blur(12px)"
  candy-jelly:
    backgroundGradient: "{gradients.candy-pink}"
    rounded: "{rounded.pill}"
    shadow: "{elevation.candy-pink-glow}"
  reflection-strip:
    background: "linear-gradient(180deg, rgba(255,255,255,0.9), transparent 50%)"
    height: 50%
    position: top
---

## Overview

Y2K Aqua는 2000~2005년 사이의 Mac OS X Aqua, iPod nano, 초기 iTunes의 글로시한 시각 언어를 현대적으로 재해석한 시스템이다. **광택 있는 버튼, 라디얼 페이지 그라디언트, 크롬 베벨**이 핵심. Frutiger Aero, Y2K design 부활(2024~2026 트렌드)의 정수.

해커톤 맥락에서의 장점: (1) 첫인상에서 **"기억에 남는다"** — 진지한 SaaS 사이에서 즉시 시각적 두각, (2) 음악·게임·노스탤지어 콘텐츠 제품에 완벽. 단점은 정보 밀도 높은 화면에서 글로시 효과가 어수선해 보일 수 있다.

## Colors

- 배경은 **라디얼 그라디언트** — `background`(연블루)에서 `background-deep`(진한 하늘색)으로. 단색 배경 사용 금지.
- `surface`는 화이트지만 **항상 `glass-card` 그라디언트** 위에 얹어 글로시 인상.
- 액센트 4종(`aqua`·`candy-pink`·`candy-lime`·`candy-orange`)은 jelly 버튼/뱃지로만.
- 텍스트 `foreground`는 **다크 네이비**(`#0B2A52`) — 검정은 너무 무거워 글로시 톤과 충돌.

## Typography

- Inter (또는 Lucida Grande 대용). Y2K 시절 Lucida Grande 인상이 핵심.
- 헤드라인 weight 600~700, body 400~500.
- 디스플레이 텍스트엔 **`text-shadow: 0 1px 0 rgba(255,255,255,0.6)`** 한 줄 추가 — 글자에 미세 베벨 인상.
- 라벨은 12/16, 자간 0.02em — 깔끔한 OS UI 인상.

## Layout

- 페이지 최대폭 1180px. 패딩 28px.
- 카드 간격 20px. 섹션 80px.
- 카드는 항상 **약간 떠 있게** — `transform: translateY(-1px)` + 그림자.
- 핵심 영역은 **글래스 카드** 안에 — 라디얼 배경이 비치도록.

## Elevation & Depth

- 깊이 표현이 **시스템의 본체**. 모든 인터랙티브 요소에 4겹 섀도우:
  1. 외부 drop shadow (블루 틴트)
  2. 상단 inset 하이라이트 (white 60%)
  3. 하단 inset 그림자 (다크 블루)
  4. 미세 베벨 (1px white top, 1px black bottom)
- `aqua-glow`·`candy-pink-glow` 같은 **컬러 글로우** 활용.
- 그림자 색은 항상 **블루 틴트** (`rgba(0, 50, 150, *)`) — 회색 그림자는 차갑게 보임.

## Shapes

- **버튼은 무조건 pill** (`rounded.pill` `9999px`). Aqua 버튼의 정체성.
- 카드는 `rounded.lg` (24px) — 둥글게.
- 0px 직각 사용 금지.
- 아이콘은 정사각형 위에 라디얼 하이라이트(거울 같은 반사).

## Components

| 컴포넌트 | 용도 | 핵심 규칙 |
|---------|------|----------|
| `button-aqua` | 주요 CTA | 블루 그라디언트 + 상하 분할 + glow |
| `button-chrome` | 보조 CTA | 실버 크롬 그라디언트 + 베벨 |
| `glass-card` | 콘텐츠 패널 | 백색 그라디언트 + blur 12px |
| `candy-jelly` | 강조 뱃지 | 핑크/라임/오렌지 글로시 pill |
| `reflection-strip` | 표면 광택 | 상단 50% 흰색 페이드 |

## Do's and Don'ts

- Do: 버튼 상단 50%에 **거울 반사**(`linear-gradient(180deg, white 0%, ... 50%)`)를 추가 — Aqua의 본질.
- Do: 페이지 배경은 **라디얼 그라디언트**로. 단색은 시스템 정체성을 죽임.
- Do: hover 시 글로우 강화 + 상단 반사가 더 밝아지는 효과.
- Don't: 다크 모드 적용 금지 — 시스템이 햇빛 아래 광택을 가정함.
- Don't: 글로시 효과를 모든 카드에 적용하지 말 것 — 핵심 카드에만, 나머진 무광 화이트.
- Don't: 1px 평면 모서리·하드 섀도우 사용 금지 — Aqua는 부드럽고 광택 있는 표면이 전부.
