---
name: Practical Hospitality
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#4f4633'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#817661'
  outline-variant: '#d3c5ad'
  surface-tint: '#795900'
  primary: '#795900'
  on-primary: '#ffffff'
  primary-container: '#fbc02d'
  on-primary-container: '#6c5000'
  inverse-primary: '#f8bd2a'
  secondary: '#5e5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e2e2e2'
  on-secondary-container: '#646464'
  tertiary: '#5e5e5e'
  on-tertiary: '#ffffff'
  tertiary-container: '#cac9c9'
  on-tertiary-container: '#545454'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdfa0'
  primary-fixed-dim: '#f8bd2a'
  on-primary-fixed: '#261a00'
  on-primary-fixed-variant: '#5c4300'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c6'
  on-secondary-fixed: '#1b1b1b'
  on-secondary-fixed-variant: '#474747'
  tertiary-fixed: '#e3e2e2'
  tertiary-fixed-dim: '#c7c6c6'
  on-tertiary-fixed: '#1b1c1c'
  on-tertiary-fixed-variant: '#464747'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-bold:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  container-max: 1200px
  gutter: 24px
---

## Brand & Style

The design system is built on the principles of utility, clarity, and approachability. It targets travelers seeking a reliable, high-quality stay in Monsano without the pretension of a luxury boutique. The aesthetic is rooted in **Modern Corporate** design, emphasizing structure and efficiency.

By utilizing high-contrast color blocking and a rigid layout, the interface communicates directness. The "welcoming" aspect is achieved through large, realistic photography of the property and a warm, vibrant accent color that guides the user through the booking and information-seeking process. The emotional response should be one of confidence: "This hotel is exactly what I need, and the process is easy."

## Colors

The color palette is designed for maximum legibility and functional hierarchy. 
- **White (#FFFFFF)**: The primary surface color, ensuring the interface feels airy and clean.
- **Black (#000000)**: Used for primary text, structural borders, and secondary buttons to provide a grounded, professional weight.
- **Vibrant Yellow (#FBC02D)**: The high-energy accent. It is reserved exclusively for calls to action, important notifications, and wayfinding elements to ensure they are impossible to miss.
- **Gray Scale**: Soft grays are used for secondary information and divider lines to maintain the orderly layout without adding visual clutter.

## Typography

This design system utilizes **Inter** for all applications. Inter’s utilitarian and neutral character reinforces the "professional and practical" tone. 

Headlines are set with tight tracking and heavy weights to create a sense of authority and clear sectioning. Body copy prioritizes readability with a generous 1.5–1.6 line height. Uppercase labels are used for navigation and categorization to create a distinct visual layer that separates metadata from narrative content.

## Layout & Spacing

The layout follows a **Fixed Grid** model to ensure an orderly and predictable user experience. The primary content container is capped at 1200px and centered on the screen. 

A 12-column grid is used for desktop layouts, while a single-column stack is used for mobile. Spacing follows a strict 8px base unit. Section-to-section spacing is generous (48px to 80px) to ensure "distinct sections" as requested. Vertical rhythm is maintained by aligning all components to the base spacing increments, creating a clean, architectural feel.

## Elevation & Depth

To maintain a "modern and practical" feel, the design system avoids heavy, realistic shadows. Depth is instead communicated through:
- **Low-contrast outlines**: Elements like cards and input fields use a subtle 1px border (#E0E0E0) to define their boundaries.
- **Tonal Layers**: The background remains white, but specific utility sections (like a booking bar or footer) may use a very light gray (#F5F5F5) to sit "behind" the main content.
- **Hard Contrast**: Depth is often implied through color blocks—for example, a black footer creates a definitive "floor" for the page without needing a shadow.

## Shapes

The shape language is **Soft**. A 0.25rem (4px) corner radius is applied to buttons, cards, and input fields. This subtle rounding takes the "edge" off the high-contrast aesthetic, making the interface feel more welcoming and human while retaining a professional, geometric foundation. Photography should maintain sharp 0px corners when used as full-width hero elements, but should adopt the 4px radius when used within cards or content grids.

## Components

### Buttons
- **Primary**: Solid Vibrant Yellow (#FBC02D) with Black text. No shadow. Bold weight.
- **Secondary**: Solid Black with White text. Used for less urgent actions like "View Details."
- **Ghost**: Black 1px outline with no fill. Used for "Cancel" or utility actions.

### Cards
Cards are white with a 1px light gray border. They utilize a vertical layout: realistic imagery on top, followed by a headline and a primary yellow button at the bottom.

### Inputs & Forms
Input fields are rectangular with a 1px gray border. Upon focus, the border changes to Black. Labels are always visible above the field in the `label-bold` style for maximum clarity.

### Chips
Used for hotel amenities (e.g., "Free Wi-Fi", "Parking"). These are small, light gray capsules with `label-sm` text, providing information without competing with primary CTAs.

### Booking Bar
A persistent horizontal bar (either at the top or bottom of the viewport) with a light gray background. It contains inputs for dates and guests, ending with a prominent yellow "Check Availability" button.