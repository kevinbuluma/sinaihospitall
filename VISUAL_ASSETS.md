# Sinai Hospital - Visual Assets Guide

## Overview
This document outlines all professional visual assets created for Sinai Hospital's branding and marketing materials.

## Logo Assets

### Primary Logo: `sinai-logo.svg`
- **Dimensions:** Scalable SVG (originally designed for 200x200px)
- **Format:** Professional shield design with medical cross
- **Colors:** 
  - Primary Green: `#06d6a0` (accent gradient to `#00b896`)
  - Dark Navy: `#1a2744` - `#0d1b2a` (gradient)
- **Usage:** 
  - Navigation bars, headers
  - Favicons and app icons
  - Document headers
  - Brand identity implementation
- **Location:** `/public/sinai-logo.svg`

### Design Elements:
- Shield shape representing protection and care
- Medical cross symbolizing healthcare
- Gradient effects for modern, professional appearance
- Glow effects for contemporary design
- Decorative corner accents for added polish

## Hero & Illustration Assets

### 1. Hero Hospital Building: `hero-illustration.svg`
- **Dimensions:** 1200x600px SVG
- **Purpose:** Main hero section background for landing page
- **Location:** `/public/hero-illustration.svg`
- **Features:**
  - Modern hospital complex with central tower and wings
  - Illuminated medical cross on rooftop
  - Realistic window arrangements
  - Floating healing orbs with glow effects
  - Ambulance silhouette for emergency care representation
  - Heartbeat line accent for vitality

### 2. Medical Team: `medical-team.svg`
- **Dimensions:** 1200x600px SVG
- **Purpose:** "Meet Our Team" or Staff section
- **Location:** `/public/medical-team.svg`
- **Features:**
  - Professional doctor figure with stethoscope
  - Nurse figure with cap and medical uniform
  - Medical equipment illustrations (stethoscope, pills, charts)
  - Cultural diversity representation
  - Professional attire and poses

### 3. Medical Equipment: `medical-equipment.svg`
- **Dimensions:** 1200x600px SVG
- **Purpose:** Services and equipment showcase
- **Location:** `/public/medical-equipment.svg`
- **Features:**
  - Detailed stethoscope illustration
  - Thermometer with mercury level
  - Heartbeat visualization
  - Medication bottles and capsules
  - Wellness indicator circles
  - Medical cross symbols
  - Professional equipment representation

### 4. Patient Care & Services: `placeholder.svg` (Updated)
- **Dimensions:** 1200x500px SVG
- **Purpose:** General patient care and services hero
- **Location:** `/public/placeholder.svg`
- **Features:**
  - Hospital bed setup
  - Doctor with digital tablet
  - Patient care scenarios
  - Healthcare provider interaction
  - Modern digital healthcare representation
  - Wellness indicators
  - Excellence and safety symbols

## Color Palette

### Primary Colors
- **Primary Green (Healing):** `#06d6a0` → `#00b896`
  - Used for accents, highlights, and brand elements
  - Symbolizes healing and growth
  
- **Secondary Blue (Trust):** `#38bdf8`
  - Used for secondary elements and information
  - Represents trust and professionalism

### Background Colors
- **Dark Navy Background:** `#0f172a` → `#1e3a5f`
  - Modern, professional appearance
  - Creates contrast with accent colors

- **Building Colors:**
  - Main: `#1a2744`
  - Secondary: `#152238`
  - Dark: `#0d1b2a`

### Text Colors
- **Foreground:** Standard text color (light on dark background)
- **Muted Foreground:** Secondary text, lower contrast
- **Primary:** Accent color for highlighted text

## Implementation Guide

### Using the Logo Component
```tsx
import { SinaiLogo, SinaiFullBranding } from "@/components/SinaiLogo";

// Icon only
<SinaiLogo size="md" />
<SinaiLogo size="lg" variant="icon" />

// Full branding with text
<SinaiFullBranding size="md" tagline="Quality Healthcare 24/7" />
```

### Using Hero Images
```tsx
// Hero section
<section className="relative min-h-screen">
  <img src="/hero-illustration.svg" alt="Hospital" className="absolute inset-0 w-full h-full object-cover opacity-40" />
  {/* Content overlay */}
</section>

// Team section
<img src="/medical-team.svg" alt="Our Medical Team" className="w-full h-auto" />

// Equipment section
<img src="/medical-equipment.svg" alt="Medical Equipment" className="w-full h-auto" />
```

## Design Principles

1. **Modern & Professional**
   - Clean lines and professional gradients
   - Contemporary color palette
   - Sophisticated visual hierarchy

2. **Accessible & Inclusive**
   - High contrast for readability
   - SVG format for crisp scaling
   - Semantic alt text for all images

3. **Consistent Branding**
   - Unified color scheme across all assets
   - Consistent glow and shadow effects
   - Professional typography integration

4. **Healthcare-Focused**
   - Medical symbols (crosses, stethoscopes)
   - Trust and care representation
   - Modern technology integration

## Responsive Considerations

All SVG assets are responsive and scale appropriately:
- Logo: Use size props (sm, md, lg) for consistent sizing
- Hero images: Use responsive containers with `object-fit` and sizing classes
- All assets maintain visual quality at any scale

## Brand Identity

### Typography
- **Brand Font:** Display font for headers with bold weight
- **Heading:** Sinai **Hospital** (Hospital in primary green)
- **Tagline:** "Quality Healthcare 24/7"

### Tone
- Professional yet approachable
- Modern and innovative
- Trustworthy and reliable
- Patient-centered care

## Future Enhancements

Potential additions to visual asset library:
- Department-specific illustrations (Cardiology, Maternity, etc.)
- Patient testimonial graphics
- Service comparison illustrations
- Interactive animated versions of assets
- Dark mode optimized variations
- Social media templates

## Technical Notes

All assets are:
- **Scalable:** SVG format for unlimited scaling
- **Optimized:** Clean code, minimal file size
- **Accessible:** Proper alt text and semantic structure
- **Performant:** Efficient SVG rendering
- **Cross-browser:** Compatible with all modern browsers

## File Locations
```
/public/
├── sinai-logo.svg              (Primary logo)
├── hero-illustration.svg       (Hospital complex)
├── medical-team.svg            (Team members)
├── medical-equipment.svg       (Equipment & tools)
└── placeholder.svg             (Patient care scenarios)

/src/components/
└── SinaiLogo.tsx               (Logo component)
```

---

**Last Updated:** April 15, 2026
**Brand Version:** 1.0 - Professional Healthcare Identity
