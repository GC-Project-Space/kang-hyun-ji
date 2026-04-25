---
name: Neo Brutal
description: 굵은 검정 테두리와 하드 섀도우, 선명한 원색을 기반으로 한 네오 브루탈리즘 디자인 시스템.
colors:
  background: "#FFF8D6"
  surface: "#FFFFFF"
  surface-alt: "#F5F1E0"
  ink: "#000000"
  ink-soft: "#1F1F1F"
  ink-muted: "#4A4A4A"
  primary: "#FF5C8A"
  on-primary: "#000000"
  accent-yellow: "#FFE27A"
  accent-lime: "#B8E85A"
  accent-cyan: "#5BDFFD"
  accent-red: "#FF4D4D"
  accent-blue: "#4C7EFF"
  success: "#21D07A"
  warning: "#FFB020"
  danger: "#FF4D4D"
  info: "#5BDFFD"
typography:
  display-xl:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: 88px
    fontWeight: "800"
    lineHeight: 88px
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: 40px
    fontWeight: "800"
    lineHeight: 44px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: 28px
    fontWeight: "700"
    lineHeight: 34px
  title-lg:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: 20px
    fontWeight: "700"
    lineHeight: 28px
  body-lg:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: "500"
    lineHeight: 28px
  body-md:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: "500"
    lineHeight: 24px
  label-sm:
    fontFamily: "Space Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: "700"
    lineHeight: 16px
    letterSpacing: 0.04em
  mono-md:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: 14px
    fontWeight: "600"
    lineHeight: 20px
rounded:
  none: 0px
  sm: 0px
  DEFAULT: 0px
  md: 0px
  lg: 0px
  xl: 0px
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  container-padding: 32px
  card-gap: 24px
  section-margin: 64px
  page-max-width: 1180px
elevation:
  hard-xs: "2px 2px 0 0 #000000"
  hard-sm: "4px 4px 0 0 #000000"
  hard-md: "6px 6px 0 0 #000000"
  hard-lg: "10px 10px 0 0 #000000"
  hard-primary: "6px 6px 0 0 #FF5C8A"
borders:
  default: "3px solid #000000"
  thick: "4px solid #000000"
components:
  button-primary:
    backgroundColor: "{colors.accent-yellow}"
    textColor: "{colors.ink}"
    typography: "{typography.label-sm}"
    border: "{borders.default}"
    shadow: "{elevation.hard-sm}"
    height: 48px
    padding: 0 20px
    textTransform: uppercase
  button-primary-hover:
    transform: "translate(2px, 2px)"
    shadow: "2px 2px 0 0 #000000"
  button-primary-active:
    transform: "translate(4px, 4px)"
    shadow: "0 0 0 0 #000000"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    border: "{borders.default}"
    shadow: "{elevation.hard-sm}"
    height: 48px
    padding: 0 20px
  button-danger:
    backgroundColor: "{colors.accent-red}"
    textColor: "{colors.ink}"
    border: "{borders.default}"
    shadow: "{elevation.hard-sm}"
    height: 48px
    padding: 0 20px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    border: "{borders.default}"
    shadow: "{elevation.hard-md}"
    padding: 24px
  card-accent:
    backgroundColor: "{colors.accent-cyan}"
    textColor: "{colors.ink}"
    border: "{borders.default}"
    shadow: "{elevation.hard-md}"
    padding: 24px
  input-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    border: "{borders.default}"
    height: 52px
    padding: 0 16px
  input-field-focus:
    shadow: "{elevation.hard-sm}"
    transform: "translate(-2px, -2px)"
  badge:
    backgroundColor: "{colors.accent-lime}"
    textColor: "{colors.ink}"
    typography: "{typography.label-sm}"
    border: "{borders.default}"
    padding: 2px 10px
    textTransform: uppercase
  divider:
    backgroundColor: "{colors.ink}"
    height: 3px
  tag-cyan:
    backgroundColor: "{colors.accent-cyan}"
    border: "{borders.default}"
    padding: 4px 10px
  tag-pink:
    backgroundColor: "{colors.primary}"
    border: "{borders.default}"
    padding: 4px 10px
  code-inline:
    backgroundColor: "{colors.surface-alt}"
    textColor: "{colors.ink}"
    typography: "{typography.mono-md}"
    border: "2px solid {colors.ink}"
    padding: 1px 6px
---

## Overview

Neo Brutal은 "건물이 손으로 지어진 듯한" 거친 디지털 감각을 의도적으로 구현한 시스템이다. **3px 검정 테두리 + 블러 없는 하드 섀도우(`4px 4px 0 0 #000`)**, 완전히 각진 코너(0px), 높은 채도의 원색 팔레트가 3대 규칙이다. Gumroad, Readymag, 일부 Web3 랜딩 페이지에서 확산된 언어를 압축했다.

해커톤 맥락에서의 장점: (1) 데모 시 **카메라에 가장 잘 잡히는 대비**, (2) 작은 요소에도 존재감이 생겨 MVP 화면이 "비어 보이는" 문제를 해결한다. 단점은 오래 보기 피곤하다는 것 — 정보 밀도가 높은 대시보드엔 비적합.

## Colors

- **Ink** 한 가지로만 텍스트·테두리·그림자를 표현. 회색 톤은 사용하지 않는다 (`ink-muted`는 캡션 한정).
- **크림 배경(`background`)** 위에 흰 카드를 얹어 레이어를 만든다. 순백 배경을 피해 따뜻한 분위기 유지.
- **accent 색**은 Yellow/Lime/Cyan/Pink/Red 5종. 한 화면에 **3종 이하**로만 섞는다.
- 피드백 색(`success`/`danger`/`warning`/`info`)은 accent 팔레트와 동일 채도 · 동일 라인웨이트로 통일.

## Typography

- Space Grotesk 중심. 대안으로 IBM Plex Sans · Archivo 가능.
- 헤드라인은 **800/900** 웨이트로 두껍게, letterSpacing을 음수로 조여 블록감을 강화.
- 본문은 `500` 웨이트 고정 — `400`을 쓰면 다른 요소의 시각 무게에 밀린다.
- 라벨은 `UPPERCASE + letterSpacing 0.04em`로 스티커처럼.
- 코드/메타 정보는 JetBrains Mono로 전환.

## Layout

- 베이스 그리드 **4px**. 섹션 간격은 **64px** 이상으로 여유 있게.
- 페이지 최대폭 1180px. 안쪽 padding은 32px (데스크톱 기준).
- 요소 간 간격은 "의도적으로 크게" — 16px보단 24px, 24px보단 32px를 선택.
- 6~8컬럼 비대칭 그리드 권장. 완벽 정렬보다 **시각적 텐션**이 우선.

## Elevation & Depth

- 오직 **하드 섀도우**(`offset + 0 blur + 0 spread`)만 사용. 기본은 `hard-sm`(`4px 4px`), 강조는 `hard-md`(`6px 6px`).
- hover 시 요소가 섀도우 방향으로 움직이고 섀도우가 줄어드는 "프레스" 인터랙션이 시그니처 (`translate(2px, 2px)` + `hard-xs`).
- 절대 블러된 그림자(`blur > 0`)를 사용하지 말 것. 다른 시스템으로 보인다.

## Shapes

- 모든 `rounded`는 **0px**. 버튼·카드·인풋 전부 직각.
- 예외는 **`rounded.full` (원형)** 하나 — 아바타·원형 버튼·도트 뱃지에만.
- 이미지는 3px 검정 테두리 필수. 이미지에도 각을 살린다.

## Components

| 컴포넌트 | 용도 | 핵심 규칙 |
|---------|------|----------|
| `button-primary` | 페이지 메인 CTA | Yellow 배경 + 4px 블랙 섀도우, hover 시 "눌림" |
| `button-secondary` | 보조 CTA | 흰 배경 + 검정 보더, 섀도우는 동일 |
| `card` | 정보 박스 | 흰 배경 + `hard-md` 섀도우 |
| `card-accent` | 강조 카드 | Cyan/Lime/Pink 배경 + 검정 텍스트 |
| `input-field` | 폼 | height 52px로 키워 손맛 강화 |
| `badge` | 상태·태그 | Lime 배경 + `UPPERCASE` |
| `divider` | 섹션 구분 | 3px 검정 선 |

## Do's and Don'ts

- Do: 모든 상호작용 요소에 **hover 프레스**를 적용 (섀도우 → 0, translate 2~4px).
- Do: 한 화면에 accent 색을 **최대 3종**만. Yellow + Cyan + Black이 안전한 기본 조합.
- Do: 아이콘은 **2px stroke**의 선 아이콘(Phosphor · Lucide bold) 사용.
- Don't: 반투명 요소, 그라디언트, 블러 효과 사용 금지.
- Don't: rounded를 살짝이라도 적용하지 말 것(예: 4px 라운드는 "애매하게" 보인다).
- Don't: 회색 톤 그라데이션·shadow blur로 "부드러움"을 만들려 하지 말 것. 이 시스템의 반대 방향.
