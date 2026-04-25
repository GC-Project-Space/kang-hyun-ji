---
name: Glass Aurora
description: 다크 베이스 위에 오로라 그라디언트와 반투명 글래스 레이어를 얹은 프리미엄 다크 UI.
colors:
  background: "#070912"
  surface-dim: "#0A0E1F"
  surface: "#111630"
  surface-raised: "#18203F"
  glass-fill: "rgba(255, 255, 255, 0.08)"
  glass-fill-strong: "rgba(255, 255, 255, 0.14)"
  glass-border: "rgba(255, 255, 255, 0.16)"
  glass-border-strong: "rgba(255, 255, 255, 0.28)"
  foreground: "#F5F7FF"
  foreground-muted: "rgba(245, 247, 255, 0.72)"
  foreground-subtle: "rgba(245, 247, 255, 0.48)"
  primary: "#B69FFF"
  on-primary: "#0A0E1F"
  aurora-start: "#FF6FD8"
  aurora-mid: "#9A6BFF"
  aurora-end: "#3BC9FF"
  accent-cyan: "#5EE6FF"
  accent-pink: "#FF8BD1"
  accent-lavender: "#B69FFF"
  success: "#6BE4A8"
  warning: "#FFC35E"
  danger: "#FF7A9A"
typography:
  display-lg:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: 72px
    fontWeight: "500"
    lineHeight: 76px
    letterSpacing: -0.035em
  headline-lg:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: 36px
    fontWeight: "500"
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: 22px
    fontWeight: "500"
    lineHeight: 30px
    letterSpacing: -0.01em
  title-lg:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: "500"
    lineHeight: 26px
  body-lg:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 26px
  body-md:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 22px
  label-sm:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: "600"
    lineHeight: 16px
    letterSpacing: 0.08em
  mono-md:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: 13px
    fontWeight: "400"
    lineHeight: 20px
rounded:
  sm: 8px
  DEFAULT: 14px
  md: 18px
  lg: 24px
  xl: 32px
  full: 9999px
spacing:
  unit: 4px
  gutter: 20px
  container-padding: 32px
  card-gap: 20px
  section-margin: 80px
  page-max-width: 1200px
  glass-padding: 28px
blurs:
  glass-xs: "blur(8px)"
  glass-sm: "blur(16px)"
  glass-md: "blur(24px)"
  glass-lg: "blur(40px)"
elevation:
  glow-cool: "0 0 80px -12px rgba(59, 201, 255, 0.35)"
  glow-warm: "0 0 80px -12px rgba(255, 111, 216, 0.35)"
  glow-aurora: "0 30px 80px -32px rgba(154, 107, 255, 0.55)"
  glass-sm: "0 8px 24px -6px rgba(5, 8, 20, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.08)"
  glass-md: "0 24px 60px -24px rgba(5, 8, 20, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.14)"
  glass-lg: "0 40px 120px -48px rgba(5, 8, 20, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.18)"
gradients:
  aurora-linear: "linear-gradient(135deg, #FF6FD8 0%, #9A6BFF 48%, #3BC9FF 100%)"
  aurora-radial-1: "radial-gradient(ellipse at 15% 10%, rgba(255, 111, 216, 0.5), transparent 55%)"
  aurora-radial-2: "radial-gradient(ellipse at 85% 20%, rgba(59, 201, 255, 0.45), transparent 55%)"
  aurora-radial-3: "radial-gradient(ellipse at 50% 100%, rgba(154, 107, 255, 0.5), transparent 60%)"
  button-primary: "linear-gradient(135deg, #B69FFF 0%, #7C5BFF 100%)"
components:
  glass-card:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "{spacing.glass-padding}"
    border: "1px solid {colors.glass-border}"
    backdropFilter: "{blurs.glass-md}"
    shadow: "{elevation.glass-md}"
  glass-card-elevated:
    backgroundColor: "{colors.glass-fill-strong}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.xl}"
    padding: 32px
    border: "1px solid {colors.glass-border-strong}"
    backdropFilter: "{blurs.glass-lg}"
    shadow: "{elevation.glass-lg}"
  button-primary:
    background: "{gradients.button-primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 0 20px
    shadow: "{elevation.glow-aurora}"
  button-ghost:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.foreground}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    height: 44px
    padding: 0 18px
    border: "1px solid {colors.glass-border}"
    backdropFilter: "{blurs.glass-sm}"
  button-ghost-hover:
    backgroundColor: "{colors.glass-fill-strong}"
  input-field:
    backgroundColor: "{colors.glass-fill}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-md}"
    rounded: "{rounded.DEFAULT}"
    height: 44px
    padding: 0 16px
    border: "1px solid {colors.glass-border}"
    backdropFilter: "{blurs.glass-sm}"
  input-field-focus:
    borderColor: "{colors.accent-lavender}"
    shadow: "0 0 0 4px rgba(182, 159, 255, 0.25)"
  badge-aurora:
    background: "{gradients.aurora-linear}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 4px 10px
  badge-glass:
    backgroundColor: "{colors.glass-fill-strong}"
    textColor: "{colors.foreground}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 4px 10px
    border: "1px solid {colors.glass-border}"
  divider:
    backgroundColor: "{colors.glass-border}"
    height: 1px
---

## Overview

Glass Aurora는 오로라 그라디언트 위에 반투명 글래스 패널을 띄워 **깊이감과 프리미엄**을 동시에 얻는 다크 시스템이다. 배경에 3개의 큰 radial gradient blob을 흩뿌린 뒤, 그 위에 `backdrop-filter: blur(24px)` + `rgba(255, 255, 255, 0.08)` 패널을 얹는 것이 기본 구성이다. AI 툴, 크립토 월렛, 음악·영상 스트리밍 랜딩에서 검증된 언어.

해커톤 맥락에서의 장점: (1) 첫 인상 **"돈 들어간 앱"** 으로 보인다, (2) 데이터 부족한 데모도 배경 조명으로 연출되어 빈 공간이 티 나지 않음. 단점은 시연 환경 조명과 프로젝터 감마에 민감하다는 점.

## Colors

- 배경은 `background`(거의 검정 네이비) 단일. 그 위에 `aurora-radial-*` 3종을 겹쳐 조명을 만든다.
- 모든 구조 요소는 **글래스 필**(`rgba(255, 255, 255, 0.08~0.14)`)로 표현하고, **배경색 자체는 카드에 사용하지 않는다**.
- 텍스트는 `foreground` 대비 `foreground-muted`(72%) / `foreground-subtle`(48%)로 3단계.
- 포인트 색은 `aurora-start/mid/end` 3종을 그라디언트로만 사용. 단색 채움으로는 `accent-lavender`만 허용.

## Typography

- Inter가 유일. 글래스 표면 위에서 가독성이 가장 좋다.
- 헤드라인 웨이트는 **500**. 두껍게(`700+`)하면 글래스 감성이 깨지고 "Windows UI" 느낌이 난다.
- 디스플레이 레벨은 letterSpacing `-0.035em`까지 조여 빛의 흐름과 연결되는 인상을 줌.
- 라벨은 `font-weight: 600, letter-spacing: 0.08em`으로 넓게 풀어 "lens ring" 같은 인상.

## Layout

- 페이지 최대폭 1200px. 컨테이너 padding은 32px.
- 글래스 카드 padding은 28px(기본) / 32px(elevated).
- 카드 간 간격 20px, 섹션 간 80px로 **여유롭게**. 글래스는 서로 겹치면 혼탁해진다.
- 오로라 블롭은 뷰포트 모서리 4곳 중 **2~3곳에만** 배치 (4곳 전부는 과포화).

## Elevation & Depth

- 두 종류를 합성한다: **글래스 섀도우**(어두움 + inset 하이라이트) + **오로라 글로우**(컬러).
- 인터랙티브 요소(버튼, 선택된 카드)에만 `glow-aurora`, `glow-cool`, `glow-warm`을 적용.
- `backdrop-filter`는 필수다. 지원 안 되는 환경 대비 fallback은 `rgba(255,255,255,0.18)` 불투명 필.
- 절대 `border: 2px+` 두꺼운 테두리를 쓰지 말 것 — 유리의 얇은 가장자리 물리감 상실.

## Shapes

- 기본 `rounded.DEFAULT`(14px)보다 **큰 값이 안전**하다. 카드는 `lg`(24px), 모달은 `xl`(32px).
- 버튼은 `rounded.full`로 pill — 오로라 글로우와 상성이 좋음.
- 이미지/아바타에 `rounded.lg` 이상과 1px 글래스 보더를 함께 두어 "얇은 렌즈" 감성.

## Components

| 컴포넌트 | 용도 | 핵심 규칙 |
|---------|------|----------|
| `glass-card` | 정보 박스 기본 | blur 24px + 8% 필 + inset 하이라이트 |
| `glass-card-elevated` | 메인 콘텐츠 · 영웅 패널 | blur 40px + 14% 필 + aurora glow |
| `button-primary` | 주요 CTA | 라벤더 그라디언트 + aurora glow |
| `button-ghost` | 보조 CTA · 툴바 | 글래스 필 + 얇은 보더 |
| `input-field` | 폼 | 글래스 필, focus 시 라벤더 글로우 |
| `badge-aurora` | 프리미엄 표시 | 오로라 그라디언트 배경 |
| `badge-glass` | 일반 태그 | 투명 글래스 + 보더 |

## Do's and Don'ts

- Do: 배경 오로라 블롭을 **살짝 천천히 움직이는(`60s` linear)** CSS 애니메이션을 적용. 정적이면 배경이 평면적으로 보인다.
- Do: 글래스 카드는 **배경 오로라 위에** 놓아야 가치가 있다. 순검정 배경 위 글래스는 "반투명 회색"으로 보여 실패.
- Do: hover 시 `transform: translateY(-2px)` + glow 증가로 "떠오르는" 피드백.
- Don't: 두 개 이상의 유리 카드를 **겹치게** 쌓지 말 것 (blur 중첩 → 탁함).
- Don't: 주조색(검정·순백)을 면적으로 칠하지 말 것. 포인트 색은 항상 그라디언트 또는 글로우로.
- Don't: 얇은 보더(1px)를 **두껍게** 올리지 말 것 — 글래스 느낌의 90%가 얇은 가장자리에서 나온다.
