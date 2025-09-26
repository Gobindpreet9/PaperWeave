# PodPoiesis Style Guide

## Overview
PodPoiesis uses a super dark maroon color scheme with glowing accents to create a cinematic, premium feel. The design system prioritizes accessibility, smooth animations, and consistent component patterns.

## Color Palette

### Primary Colors
- **Primary**: HSL(349, 83%, 48%) - Deep maroon/rose for CTAs and highlights
- **Background**: HSL(12, 59%, 7%) - Ultra-dark base with warm undertones
- **Foreground**: HSL(21, 20%, 94%) - High-contrast text

### Secondary Colors
- **Accent**: HSL(10, 68%, 50%) - Warm orange-red for highlights
- **Muted**: HSL(350, 26%, 14%) - Subtle backgrounds
- **Border**: HSL(356, 25%, 18%) - Subtle borders and dividers

### Semantic Colors
- **Destructive**: HSL(359, 80%, 40%) - Error states
- **Secondary**: HSL(342, 20%, 18%) - Secondary actions
- **Card**: HSL(348, 40%, 8%) - Card backgrounds

## Typography

### Font Stack
- **Primary**: Geist Sans - Modern, clean sans-serif
- **Monospace**: Geist Mono - Code and technical content

### Hierarchy
- **Display**: 4xl-6xl, font-semibold, tight tracking
- **Headings**: xl-3xl, font-semibold
- **Body**: sm-base, regular weight, 1.55 line height
- **Captions**: xs-sm, muted foreground

## Component Patterns

### Buttons
- **Rounded**: Full rounded corners (rounded-full)
- **Shadows**: Colored shadows matching variant
- **Hover**: Subtle translate-y animation (-0.5)
- **Focus**: Ring with offset for accessibility

### Cards
- **Rounded**: Large radius (rounded-3xl)
- **Background**: Semi-transparent with backdrop blur
- **Border**: Subtle with low opacity
- **Shadow**: Colored glow effects using primary colors

### Animations
- **Duration**: 300ms for micro-interactions
- **Easing**: ease-out for natural feel
- **Transforms**: Subtle translate and scale effects
- **Focus States**: Ring animations with 2px thickness

## Layout Principles

### Spacing
- **Base Unit**: 4px (Tailwind's default)
- **Component Padding**: 6-8 units (24-32px)
- **Section Gaps**: 12-20 units (48-80px)

### Grid System
- **Max Width**: 6xl (1152px) for main content
- **Breakpoints**: Standard Tailwind breakpoints
- **Responsive**: Mobile-first approach

### Accessibility
- **Contrast**: WCAG AA compliant
- **Focus States**: Clear ring indicators
- **Keyboard Navigation**: Full support
- **Screen Readers**: Proper ARIA labels

## Usage Guidelines

### Do's
- Use the primary color for main CTAs
- Apply subtle animations to enhance UX
- Maintain consistent spacing patterns
- Ensure proper contrast ratios

### Don'ts
- Don't use bright colors that clash with dark theme
- Avoid excessive animations that distract
- Don't break the established spacing rhythm
- Avoid low-contrast text combinations

## Implementation

### CSS Custom Properties
All colors are defined as HSL values in CSS custom properties, allowing for easy theme switching and consistent color usage across components.

### Tailwind Configuration
The design system is built on Tailwind CSS with custom color tokens and component utilities defined in the configuration.

### Component Library
All UI components are built with shadcn/ui as the foundation, customized to match the PodPoiesis design language.
