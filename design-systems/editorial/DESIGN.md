---
name: Editorial Serif
description: 잡지·저널 감성의 세리프 중심 디자인 시스템. 읽는 경험을 최우선으로 설계.
colors:
  background: "#F5F1E8"
  paper: "#FFFEF9"
  paper-soft: "#FAF5E8"
  ink: "#1A1612"
  ink-muted: "#4E453C"
  ink-subtle: "#8B7F74"
  rule: "#D6CEB8"
  rule-strong: "#B8AD93"
  primary: "#8B1E2D"
  on-primary: "#F5F1E8"
  accent-navy: "#163E5E"
  accent-ochre: "#B5842F"
  accent-sage: "#6B7A5C"
  success: "#3F6B3F"
  warning: "#9A6B1F"
  danger: "#8B1E2D"
typography:
  display-xl:
    fontFamily: "Fraunces, Playfair Display, Source Serif Pro, Georgia, serif"
    fontSize: 96px
    fontWeight: "700"
    lineHeight: 96px
    letterSpacing: -0.02em
    fontVariation: "\"opsz\" 144, \"SOFT\" 100"
  display-lg:
    fontFamily: "Fraunces, Playfair Display, Source Serif Pro, Georgia, serif"
    fontSize: 64px
    fontWeight: "600"
    lineHeight: 68px
    letterSpacing: -0.02em
    fontVariation: "\"opsz\" 144"
  display-italic:
    fontFamily: "Fraunces, Playfair Display, Source Serif Pro, Georgia, serif"
    fontSize: 64px
    fontWeight: "500"
    lineHeight: 68px
    letterSpacing: -0.015em
    fontStyle: italic
  headline-lg:
    fontFamily: "Fraunces, Playfair Display, Source Serif Pro, Georgia, serif"
    fontSize: 40px
    fontWeight: "600"
    lineHeight: 48px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: "Fraunces, Playfair Display, Source Serif Pro, Georgia, serif"
    fontSize: 28px
    fontWeight: "600"
    lineHeight: 36px
  title-lg:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: 18px
    fontWeight: "600"
    lineHeight: 26px
  body-lg:
    fontFamily: "Source Serif Pro, Georgia, serif"
    fontSize: 19px
    fontWeight: "400"
    lineHeight: 32px
  body-md:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 26px
  body-sm:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: 14px
    fontWeight: "400"
    lineHeight: 22px
  eyebrow:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: 12px
    fontWeight: "600"
    lineHeight: 16px
    letterSpacing: 0.18em
  caption:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: 13px
    fontWeight: "500"
    lineHeight: 18px
  pull-quote:
    fontFamily: "Fraunces, Playfair Display, Source Serif Pro, Georgia, serif"
    fontSize: 32px
    fontWeight: "400"
    lineHeight: 44px
    fontStyle: italic
    letterSpacing: -0.005em
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 2px
  md: 4px
  lg: 6px
  full: 9999px
spacing:
  unit: 4px
  gutter: 24px
  column-gap: 48px
  container-padding: 32px
  article-max-width: 680px
  page-max-width: 1200px
  section-margin: 96px
  paragraph-gap: 24px
elevation:
  paper-xs: "0 1px 2px 0 rgba(26, 22, 18, 0.04)"
  paper-sm: "0 2px 6px -2px rgba(26, 22, 18, 0.08), 0 1px 2px rgba(26, 22, 18, 0.04)"
  paper-md: "0 10px 30px -14px rgba(26, 22, 18, 0.18)"
components:
  kicker:
    textColor: "{colors.primary}"
    typography: "{typography.eyebrow}"
    textTransform: uppercase
    borderBottom: "1px solid {colors.rule}"
    paddingBottom: 8px
  article-header:
    textColor: "{colors.ink}"
    typography: "{typography.display-lg}"
    marginBottom: 16px
  byline:
    textColor: "{colors.ink-muted}"
    typography: "{typography.caption}"
    fontStyle: italic
  drop-cap:
    textColor: "{colors.primary}"
    fontFamily: "Fraunces, serif"
    fontSize: 96px
    lineHeight: 80px
    fontWeight: "700"
    float: left
    margin: 8px 12px 0 0
  pull-quote:
    textColor: "{colors.ink}"
    typography: "{typography.pull-quote}"
    borderLeft: "3px solid {colors.primary}"
    paddingLeft: 24px
    margin: 32px 0
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.on-primary}"
    typography: "{typography.eyebrow}"
    rounded: "{rounded.sm}"
    height: 44px
    padding: 0 24px
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.eyebrow}"
    rounded: "{rounded.sm}"
    height: 44px
    padding: 0 24px
    border: "1px solid {colors.ink}"
  card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: 32px
    border: "1px solid {colors.rule}"
    shadow: "{elevation.paper-xs}"
  featured-card:
    backgroundColor: "{colors.paper-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: 40px
    borderTop: "4px solid {colors.primary}"
    shadow: "{elevation.paper-sm}"
  input-field:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    height: 44px
    padding: 0 14px
    border: "1px solid {colors.rule-strong}"
  input-field-focus:
    borderColor: "{colors.ink}"
    shadow: "0 0 0 3px rgba(26, 22, 18, 0.08)"
  divider-ornament:
    typography: "{typography.eyebrow}"
    textColor: "{colors.ink-subtle}"
    centerGlyph: "❦"
---

## Overview

Editorial Serif는 **읽기의 경험**을 시스템 중심에 둔 디자인 언어다. 세리프 디스플레이(Fraunces)로 헤드라인의 서체 인격을 살리고, 본문은 Source Serif Pro 또는 Inter로 긴 호흡을 지원한다. 크림 배경, 잉크 텍스트, 단 하나의 저널 레드(`primary`) 조합이 기본. The New York Times, The Browser, Are.na journals, Stripe Press에서 검증된 언어를 압축했다.

해커톤 맥락에서의 장점: (1) AI 요약·뉴스레터·롱폼 콘텐츠 데모에 **바로 그럴듯한 정체성**, (2) 즉석 카피라이트만 있어도 잡지처럼 보인다. 단점은 대시보드·툴형 UI에 쓰면 무거워 보이고 CTA 전환율에 불리할 수 있다는 점.

## Colors

- 배경 `background`(크림)와 카드 `paper`(아이보리 화이트)를 쌍으로 쓴다. 순백(`#FFFFFF`)은 피한다.
- 텍스트는 **진짜 검정 대신** `ink`(`#1A1612`, 약간 따뜻한 브라운 잉크). 인쇄 잉크 인상을 유지.
- 강조색은 **저널 레드** `primary` 하나. 링크·드롭캡·인용 바 장식 한정.
- `accent-navy`, `accent-ochre`, `accent-sage`는 2차 분류(섹션/카테고리 라벨)에만.

## Typography

- **Display(Fraunces)** — 헤드라인, 타이틀, 풀쿼트.
- **Serif body(Source Serif Pro)** — 긴 본문(아티클 body).
- **Sans(Inter)** — UI 라벨·버튼·메타데이터·폼. 세 서체 간 역할을 흐리지 말 것.
- 디스플레이는 `opsz` 축(variable font axis)을 활용해 큰 크기에서 더 날카롭게.
- 대제목 하나에는 **이탤릭 한 단어**를 섞으면 편집 디자인의 서명이 된다 (예: "A *quiet* way to build").
- 본문 `body-lg`(19/32)가 아티클 기본값. 폭 680px 컬럼에서 가독성이 최적.

## Layout

- **아티클 폭 680px** / 페이지 폭 1200px. 그 외의 폭은 사용하지 말 것.
- 섹션 간 `section-margin`(96px)은 페이지 리듬을 만든다 — 줄이면 잡지 감성이 사라진다.
- 단락 간격 24px. 들여쓰기(`text-indent`)는 인쇄 버전에서만.
- 2컬럼 레이아웃은 `column-gap` 48px를 지키고, 컬럼 사이에 **1px rule**(얇은 규선)로 경계선.

## Elevation & Depth

- 페이퍼 메타포 — 그림자는 **종이가 살짝 뜬 느낌**만. `paper-xs`·`paper-sm`이 표준.
- 모달·피처 카드에만 `paper-md`. 그 이상은 없음.
- 링크 hover는 색 변경보다 **언더라인 애니메이션**(`text-decoration-thickness` 증가)로 표현.

## Shapes

- 거의 직각 — `rounded.sm`(2px)이 기본값. 카드도 2px만.
- `rounded.full`은 아바타·도트 표시만.
- 이미지는 0px 라운드, 대신 **1px rule 테두리**를 두어 활자와 함께 정돈.

## Components

| 컴포넌트 | 용도 | 핵심 규칙 |
|---------|------|----------|
| `kicker` | 섹션/카테고리 라벨 | Red primary, 대문자, 0.18em 자간 |
| `article-header` | 아티클 타이틀 | display-lg 세리프 |
| `byline` | 저자·날짜 | 이탤릭, ink-muted |
| `drop-cap` | 본문 시작부 | 96px 세리프, primary 색 |
| `pull-quote` | 본문 내 인용 | 이탤릭 + 3px 좌측 바 |
| `button-primary` | 폼·가입 CTA | Ink 배경 + eyebrow 텍스트 |
| `card` | 카드 리스트 | paper 배경 + 1px rule |
| `featured-card` | 메인 피처 | paper-soft + 4px top border |
| `divider-ornament` | 섹션 구분 | `❦` 또는 `⁂` 중앙 글리프 |

## Do's and Don'ts

- Do: 섹션 구분에 **장식 글리프**(`❦ · ⁂ · §`)를 중앙 정렬로 놓으면 잡지 감성 한 번에.
- Do: 본문 링크는 `text-decoration: underline; text-underline-offset: 3px`로 인쇄 언더라인처럼.
- Do: 이미지 하단엔 반드시 caption 타이포(13/18, sans)로 크레딧 표기.
- Don't: 네온 컬러·그라디언트·글래스 효과 금지. 서체 인격을 지운다.
- Don't: 모든 헤드라인을 이탤릭으로 만들지 말 것 — 한 화면에 **이탤릭 1~2회만** 섬세하게.
- Don't: 카드 안에 또 카드를 넣는 입체 구성 피할 것. 페이퍼 메타포는 단일 평면을 가정한다.
