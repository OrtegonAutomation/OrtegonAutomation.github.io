# Industrial Portfolio Redesign

## Positioning

Camilo Andres Ortegon Cuevas will be presented as an automation specialist focused on industrial digital transformation. The portfolio should sell the ability to translate operational problems, industrial workflows, and data needs into useful digital systems.

## Visual Direction

The approved direction is a dark industrial command center: graphite backgrounds, precise grid lines, warm amber signal accents, restrained cobalt technical highlights, and dense but readable evidence panels. The site should feel serious, operational, and credible, not like a generic AI-generated neon landing page.

## Information Architecture

- Hero: direct value proposition, GitHub and LinkedIn actions, profile data, and live GitHub statistics.
- Featured projects: curated case-style cards for PetroKit, SIGMA, CronogramaGreenLog, FIFOImplementation, idc-fieldsense, and HIVEStrategy.
- Repository archive: all other public GitHub repositories loaded automatically, with filtering by stack/category.
- Profile: short narrative about industrial automation, data, and transformation.
- Contact: clear call to discuss automation and digital transformation work.

## Interaction Model

Use scroll reveal, sticky navigation state, hover lift on project cards, subtle pointer-driven project highlights, and a page scroll progress indicator. Motion must stay fast and restrained, with `prefers-reduced-motion` support.

## Data Flow

The static site will keep using the public GitHub API for profile and repository data. Curated project summaries remain local so the commercial message is controlled even when GitHub descriptions are missing.

## Implementation Notes

Keep the current static architecture: `index.html`, `styles.css`, and `script.js`. No build step is required.
