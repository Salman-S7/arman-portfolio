You are working inside an existing Next.js portfolio project.

Your task is to comprehensively redesign, restructure, and update the existing portfolio for Arman Shaikh using the exact professional information, project images, videos, experience, skills, and content supplied below.

Do not search the internet.

Do not inspect or copy content from the old portfolio website.

Do not invent clients, project metrics, awards, education, software, responsibilities, or qualifications beyond the information in this prompt.

This is an update to an already-created portfolio. Begin by auditing the current codebase and then refactor it carefully. Preserve useful working infrastructure, but remove generic placeholder content, incorrect information, fake projects, weak copy, repetitive layouts, and anything that makes the site look like a common portfolio template.

The final result must feel like a premium, cinematic portfolio for an experienced 3D Artist and Generalist.

# 1. Artist identity

Use this exact core information:

Name:
Arman Shaikh

Primary professional title:
3D Artist & Generalist

Location:
Pune, Maharashtra, India

Experience:
More than four years of professional industry experience

Email:
armanshaikh3d@gmail.com

Phone display:
+91 87887 49294

Phone link:
tel:+918788749294

ArtStation:
https://www.artstation.com/hod_arman

Showreel:
https://youtu.be/5EYPrzdNaF0

Showreel YouTube ID:
5EYPrzdNaF0

# 2. Core positioning

Position Arman as a multidisciplinary 3D Artist and Generalist working across:

- Product visualization
- Product animation
- CGI advertising
- Architectural visualization
- Architectural animation
- Immersive environments
- Cinematic animation
- Motion graphics
- Complete 3D production workflows

Use this homepage positioning:

ARMAN SHAIKH

3D ARTIST
& GENERALIST

Products. Spaces. Stories.
Brought to life in 3D.

Supporting copy:

With more than four years of professional industry experience, I create high-quality product visualizations, CGI advertisements, architectural visuals, immersive environments and cinematic animations.

Primary CTA:
Explore Selected Work

Secondary CTA:
Play Showreel

Hero metadata:

PUNE, INDIA
4+ YEARS OF EXPERIENCE
AVAILABLE FOR CREATIVE PROJECTS

Do not describe Arman as award-winning unless that information is added later.

Do not describe him as a web developer, UI designer, photographer or software engineer.

# 3. Creative concept

Use the design concept:

OBJECTS. SPACES. MOTION.

The website should communicate three primary areas of Arman’s work:

OBJECTS
Product visualization, hard-surface modeling, materials and product animation.

SPACES
Architectural visualization, interiors, exteriors and immersive environments.

MOTION
CGI advertisements, cinematic animation, commercials and anamorphic visuals.

The experience should feel like a combination of:

- A high-end CGI studio
- A premium product-visualization portfolio
- An architectural visualization gallery
- A cinematic showreel
- A senior artist’s professional presentation

The artwork must dominate the experience.

The interface should support the artwork rather than compete with it.

# 4. Technical requirements

Use the existing Next.js architecture.

Preferred stack:

- Next.js App Router
- TypeScript
- Tailwind CSS
- GSAP
- @gsap/react
- Lucide React
- Next.js Image
- Next.js Metadata API

Lenis may be used for restrained smooth scrolling only when it does not interfere with accessibility, anchor links, keyboard navigation or mobile scrolling.

Do not add:

- Three.js
- React Three Fiber
- WebGL
- Framer Motion
- Bootstrap
- Material UI
- Chakra UI
- Heavy carousel packages
- Large video-player libraries
- Generic component libraries

The supplied renders and YouTube videos are strong enough. Do not add decorative 3D objects.

Use server components by default.

Use client components only for:

- GSAP animation
- Mobile navigation
- Video modal
- Image comparison
- Interactive galleries
- Form state
- Image fallback behaviour

# 5. Initial audit

Before changing anything:

1. Inspect the existing project structure.
2. Identify the current routes.
3. Identify whether the project uses a src directory.
4. Inspect current Tailwind and TypeScript configuration.
5. Inspect installed dependencies.
6. Identify incorrect or placeholder content.
7. Identify reusable components.
8. Identify broken routes and media.
9. Preserve only useful and maintainable code.
10. Remove unused dependencies and dead components.

Do not create one massive page component.

# 6. Visual design system

## Colour palette

Create global CSS variables approximately as follows:

:root {
  --background: #070707;
  --background-soft: #0d0d0f;
  --surface: #151517;
  --surface-elevated: #1b1b1e;

  --text-primary: #f3f0e8;
  --text-secondary: #a2a19b;
  --text-muted: #6f6e69;

  --border: rgba(255, 255, 255, 0.12);
  --border-strong: rgba(255, 255, 255, 0.22);

  --gold: #d1a13a;
  --cool-blue: #a9c7df;
  --warm-amber: #c88651;
  --white: #ffffff;
}

Use the accents contextually:

- Gold for product visualization and primary interaction
- Cool blue for environments and technical projects
- Warm amber for interiors
- Warm white for typography
- Neutral black for the primary website shell

Do not make every section dark in exactly the same way.

Allow controlled colour transitions between project sections:

- Dark graphite for RØDE microphone
- Cool blue-grey for robotic vehicle
- Warm brown and amber for interiors
- Bright neutral daylight for exterior visualization
- Deep black for motion and showreel

## Typography

Use next/font.

Recommended:

- Display and headings: Manrope or Sora
- Editorial accent: Instrument Serif
- Metadata and labels: IBM Plex Mono

Typography should feel:

- Commercial
- Cinematic
- Precise
- Contemporary
- Confident

Do not make it overly decorative.

Use:

- Fluid typography with clamp()
- Large editorial headings
- Small uppercase monospace labels
- Strong contrast between headings and metadata
- Comfortable paragraph widths
- Clear hierarchy
- Generous spacing

## Grid

Use:

- 12-column desktop grid
- Maximum content width around 1600px
- 8-point spacing foundation
- Large desktop gutters
- Strong negative space
- Full-width artwork
- Asymmetrical project layouts
- Edge-to-edge media where appropriate

Do not place every section inside a rounded card.

Do not use a repetitive three-column card layout across the entire website.

# 7. Image assets

The following source files will be available in:

public/source-assets/

## RØDE microphone

- Rode Microphone-1.png
- Rode Microphone-2.png
- Rode Microphone-3.png
- Rode Microphone-4.png

Move or copy them into:

public/images/projects/rode-microphone/

Rename them cleanly:

- rode-microphone-dark-full.png
- rode-microphone-controls-closeup.png
- rode-microphone-grille-detail.png
- rode-microphone-light-full.png

Inspect the actual images before assigning each source filename to a destination filename. Match the visual content correctly rather than assuming the source order.

## Robotic vehicle

- Robotic Vehicle - 1.png
- Robotic Vehicle - 2.png
- Robotic Vehicle - 3.png
- Robotic Vehicle - 4.png

Move or copy them into:

public/images/projects/autonomous-rover/

Rename them according to viewpoint:

- autonomous-rover-front.png
- autonomous-rover-rear.png
- autonomous-rover-top.png
- autonomous-rover-three-quarter.png

Inspect the images and map the names accurately.

## Interior visualization

- interior-1.jpeg
- interior-2.png
- interior-3.png
- interior-4.png
- interior-5.png
- interior-6.png

Move or copy them into:

public/images/projects/interior-visualization/

Use descriptive names after inspecting each image, such as:

- rustic-interior-daylight.png
- rustic-interior-evening.png
- contemporary-bedroom-wide.png
- contemporary-bedroom-detail.png
- contemporary-bedroom-angle.png
- modern-living-room.png

Do not infer a name without visually inspecting the corresponding image.

## Exterior visualization

- Exterior-1.png
- Exterior-2.png
- Exterior-3.png
- Exterior-4.png
- Exterior-5.png
- Exterior-6.png

Move or copy them into:

public/images/projects/exterior-visualization/

Use descriptive filenames after inspection, such as:

- modern-villa-day.png
- modern-villa-night.png
- contemporary-residence.png
- residential-development.png
- architectural-entrance.png
- corporate-exterior.png

Inspect and map them correctly.

## Portrait

Use:

public/source-assets/arman-shaikh.jpg

Copy it to:

public/images/arman-shaikh.jpg

If the portrait is not present, keep the portrait component and layout ready, but do not use a fake person, generated portrait, stock photograph or placeholder face.

Display a clear development note indicating that the portrait is missing.

# 8. Image handling

Use next/image for every local project image.

Requirements:

- Explicit dimensions or fill with stable aspect ratio
- Responsive sizes
- Accurate alt text
- Priority only for hero media
- Lazy loading below the fold
- No layout shifts
- No broken image states
- High visual quality
- Do not crop important subject details
- Use object-position deliberately
- Preserve the original render composition

Create an accessible full-screen lightbox for project galleries.

Lightbox requirements:

- Keyboard navigation
- Previous and next controls
- Escape to close
- Focus trapping
- Visible close button
- Image count
- No inaccessible hover-only controls

# 9. Routes

Create or update the following routes:

/
 /work
 /work/rode-microphone
 /work/autonomous-rover
 /work/interior-visualization
 /work/exterior-visualization
 /work/product-animation
 /work/environment
 /work/cgi
 /work/architectural-animation
 /work/anamorphic
 /work/commercial
 /about
 /process
 /contact

Also create:

- not-found.tsx
- sitemap.ts
- robots.ts

Every route must work when opened directly and after a browser refresh.

Do not reproduce the old portfolio’s broken direct-route behaviour.

# 10. Global navigation

Desktop navigation:

- ARMAN.
- Work
- About
- Process
- Contact
- ArtStation
- Start a Project

Behaviour:

- Transparent over the opening hero
- Compact solid or blurred state after scrolling
- Active route indication
- ArtStation opens in a new tab
- Start a Project links to /contact
- Keyboard accessible
- Visible focus states
- Minimum practical touch targets

Mobile navigation:

- Compact header
- Full-screen menu
- Large links
- Contact details
- ArtStation link
- Pune, India label
- Escape-key closing
- Focus trapping
- Scroll locking
- Reduced motion support

# 11. Homepage structure

Build the homepage in this sequence.

## Section 1 — Hero

Use a full-height hero.

Desktop layout:

- Text on the left
- Dark RØDE microphone render on the right
- The microphone can slightly overlap the grid
- Do not place it inside a small card
- Add restrained product-detail annotations
- Keep the interface minimal

Hero copy:

ARMAN SHAIKH

3D ARTIST
& GENERALIST

Products. Spaces. Stories.
Brought to life in 3D.

Supporting copy:

With more than four years of professional industry experience, I create high-quality product visualizations, CGI advertisements, architectural visuals, immersive environments and cinematic animations.

Primary CTA:
Explore Selected Work

Secondary CTA:
Play Showreel

Metadata:

PUNE, INDIA
4+ YEARS OF EXPERIENCE
AVAILABLE FOR CREATIVE PROJECTS

Use one dark RØDE microphone image as the primary hero asset.

Create a subtle slow scale or parallax effect, but do not distort the render.

## Section 2 — Introductory profile

Section label:

01 / PROFILE

Heading:

FROM FIRST
CONCEPT TO
FINAL FRAME.

Copy:

I’m Arman Shaikh, a 3D Artist and Generalist based in Pune, Maharashtra, India.

My work spans the complete 3D production pipeline—from concept development and modeling to texturing, lighting, animation, rendering and final compositing.

I create product visualizations, CGI advertisements, architectural visuals, immersive environments and cinematic animations for commercial and creative applications.

Facts:

BASED IN
Pune, Maharashtra, India

EXPERIENCE
4+ Years

CURRENT ROLE
3D Generalist

CURRENT STUDIO
Designimation Studio

## Section 3 — Objects, Spaces, Motion

Create three large, visually distinct panels.

Panel 1:

OBJECTS

Product visualization, hard-surface modeling, material development and product animation.

Use a RØDE microphone or robotic vehicle image.

CTA:
Explore Product Work

Panel 2:

SPACES

Architectural visualization, immersive environments, interior lighting and exterior storytelling.

Use an interior or exterior render.

CTA:
Explore Architectural Work

Panel 3:

MOTION

Product animation, CGI advertisements, commercial films and anamorphic visuals.

Use a YouTube thumbnail or click-to-load muted preview.

CTA:
Explore Motion Work

On mobile, show these as stacked sections rather than a cramped three-column row.

## Section 4 — RØDE microphone featured project

Section label:

02 / PRODUCT VISUALIZATION

Heading:

DETAIL,
MATERIAL
AND CONTROL.

Project title:

RØDE MICROPHONE
PRODUCT VISUALIZATION STUDY

Description:

A detailed product visualization study focused on hard-surface form, material realism, fine mesh detail, controlled studio lighting and premium commercial presentation.

Important:

Do not claim that this work was commissioned, approved or produced for RØDE unless that is explicitly added later.

Describe it as a visualization study.

Capabilities:

- Product Visualization
- Hard-Surface Modeling
- Material Development
- Lighting
- Rendering

Use:

- Dark full-product image as the opening visual
- Macro grille detail as a full-width detail
- Controls close-up
- Light-background full-product image

Interaction:

- Dark-to-light comparison
- Image mask reveals
- Macro-detail transitions
- Gallery link to the project page

CTA:
View Case Study

## Section 5 — Robotic vehicle project

Section label:

03 / CONCEPT VISUALIZATION

Heading:

ENGINEERED
FOR AN
UNSEEN WORLD.

Project title:

AUTONOMOUS ROVER
PRODUCT CONCEPT

Description:

A futuristic robotic vehicle visualization exploring industrial form, mobility, surface design and environmental presentation.

Capabilities:

- Concept Visualization
- Hard-Surface Modeling
- Product Design
- Environment Integration
- Rendering

Use the four supplied views as a natural scroll-controlled sequence.

Do not fake an actual 3D model.

The sequence must also work as a normal static gallery when reduced motion is enabled.

CTA:
Explore the Rover

## Section 6 — Showreel

Section label:

04 / SHOWREEL

Heading:

THE FULL
PICTURE,
IN MOTION.

Copy:

A curated showreel featuring product visualization, CGI, architectural animation, environments and commercial motion work.

Showreel YouTube ID:
5EYPrzdNaF0

Thumbnail:

https://i.ytimg.com/vi/5EYPrzdNaF0/maxresdefault.jpg

Fallback thumbnail:

https://i.ytimg.com/vi/5EYPrzdNaF0/hqdefault.jpg

Player:

https://www.youtube-nocookie.com/embed/5EYPrzdNaF0

Do not load the iframe until the visitor clicks Play.

Open the showreel in a cinematic modal.

Include:

- Play Showreel
- Close button
- Escape-key closing
- Focus trapping
- 16:9 player
- No autoplay with sound before interaction

## Section 7 — Interior visualization

Section label:

05 / INTERIOR VISUALIZATION

Heading:

LIGHT THAT
SHAPES
THE SPACE.

Project title:

INTERIOR WORLDS

Description:

A collection of interior visualization studies exploring daylight, artificial lighting, furniture, materials, atmosphere and spatial composition.

Present the project as three chapters:

Chapter 1:
Sunlit Rustic Interior

Focus:
Natural light, atmosphere, aged materials and volumetric depth.

Chapter 2:
Contemporary Bedroom

Focus:
Interior lighting, furniture visualization, material balance and night ambience.

Chapter 3:
Contemporary Living Space

Focus:
Spatial composition, daylight, décor visualization and architectural presentation.

Use a warm background transition in this section.

CTA:
Explore Interior Worlds

## Section 8 — Motion categories

Section label:

06 / MOTION WORK

Heading:

VISUALS
BUILT TO
MOVE.

Copy:

Product films, CGI advertisements, architectural animation, environments, anamorphic content and commercial motion.

Display six category cards:

- Product Animation
- Environment
- CGI
- Architectural Animation
- Anamorphic
- Commercial

Each category should use a real YouTube thumbnail.

Do not load iframes in the category grid.

CTA:
View All Motion Work

## Section 9 — Exterior visualization

Section label:

07 / EXTERIOR VISUALIZATION

Heading:

ARCHITECTURE
IN CONTEXT.

Project title:

BUILT ENVIRONMENTS

Description:

Architectural exterior studies combining structure, landscape, lighting, human activity and environmental storytelling.

Capabilities:

- Exterior Visualization
- Architectural Modeling
- Environment Creation
- Lighting
- Landscape Integration

Where matching day and night images of the same structure exist, create an accessible before-and-after comparison.

Requirements:

- Keyboard accessible range control
- Touch support
- Proper labels
- Static fallback for reduced motion
- Do not force a comparison between unrelated buildings

CTA:
Explore Built Environments

## Section 10 — Capabilities

Section label:

08 / CAPABILITIES

Heading:

COMPLETE
3D PRODUCTION.

Intro:

From initial concept to final delivery, I contribute across the complete 3D production pipeline.

Group the skills as follows.

CREATE

- Concept Development
- 3D Modeling
- Product Visualization
- Architectural Visualization
- Environment Creation

SURFACE

- Texturing
- Material Creation
- Look Development

ILLUMINATE

- Lighting
- Rendering
- Visual Composition

MOVE

- Product Animation
- Architectural Animation
- CGI & VFX
- Motion Graphics
- Post-Production

Do not use skill percentages or progress bars.

## Section 11 — Software

Heading:

TOOLS BEHIND
THE WORK.

Display large typographic labels:

BLENDER
AUTODESK 3DS MAX
UNREAL ENGINE 5
ADOBE AFTER EFFECTS
SPLINE

Supporting copy:

A flexible production toolkit for modeling, visualization, real-time environments, animation and post-production.

Avoid a generic grid of small glowing software cards.

## Section 12 — Professional journey

Section label:

09 / EXPERIENCE

Heading:

BUILT THROUGH
REAL PRODUCTION.

Create an editorial vertical timeline using the exact journey below.

Freelance 3D Artist

January 2022 – October 2022

Started my professional journey as a freelance 3D artist, delivering product visualizations, CGI content and animation projects for clients across multiple industries while building a strong foundation in professional 3D production workflows.

NITS Vadodara

3D Artist

October 2022 – April 2023

Worked on commercial visualization projects, creating high-quality 3D assets, environments, lighting setups and animations while collaborating with cross-functional creative teams.

Clever Minds

Senior 3D Artist

April 2023 – September 2025

Led the development of premium product visualizations, CGI advertisements, architectural animations and creative marketing content. Collaborated closely with designers, marketers and clients to deliver visually engaging commercial projects.

Designimation Studio

3D Generalist

October 2025 – Present

Currently working as a 3D Generalist, contributing across the complete 3D production pipeline—from concept development and modeling to texturing, lighting, animation, rendering and final compositing.

I create high-quality product visualizations, CGI advertisements, architectural renderings, immersive environments and cinematic animations, ensuring every project meets both creative and technical excellence.

Visually emphasize the present role.

Do not display fake company logos unless real logo assets are supplied.

## Section 13 — About preview

Use Arman’s portrait when available.

Heading:

CREATIVITY,
BUILT WITH
TECHNICAL PRECISION.

Copy:

I’m Arman Shaikh, a 3D Artist and Generalist based in Pune, Maharashtra, India.

With more than four years of professional industry experience, I create high-quality product visualizations, CGI advertisements, architectural visuals, immersive environments and cinematic animations.

CTA:
More About Arman

Secondary CTA:
View ArtStation

## Section 14 — Contact

Section label:

10 / CONTACT

Heading:

HAVE AN IDEA?

LET’S TURN IT
INTO A VISUAL
EXPERIENCE.

Copy:

For product visualization, CGI, architectural animation, environment creation or creative collaboration, get in touch directly.

Details:

ARMAN SHAIKH
3D ARTIST & GENERALIST
PUNE, MAHARASHTRA, INDIA

armanshaikh3d@gmail.com
+91 87887 49294

Actions:

- Start a Project
- Send Email
- Call
- View ArtStation

# 12. Work archive page

Create /work with two primary modes:

STILLS
MOTION

The initial state can display all work.

Stills:

- RØDE Microphone
- Autonomous Rover
- Interior Worlds
- Built Environments

Motion:

- Product Animation
- Environment
- CGI
- Architectural Animation
- Anamorphic
- Commercial

Filters:

- All
- Product
- CGI
- Architecture
- Environment
- Motion

Use large editorial cards and varied aspect ratios.

Do not use small repetitive portfolio tiles.

# 13. Still-project pages

## /work/rode-microphone

Title:
RØDE Microphone

Subtitle:
Product Visualization Study

Description:

A detailed product visualization study focused on hard-surface form, material realism, fine mesh detail, controlled studio lighting and premium commercial presentation.

Include:

- Full-product hero
- Dark and light versions
- Macro grille detail
- Control-panel detail
- Capability list
- Full-screen gallery
- Next project link

Do not imply an official commercial relationship with RØDE.

## /work/autonomous-rover

Title:
Autonomous Rover

Subtitle:
Product Concept Visualization

Description:

A futuristic robotic vehicle visualization exploring industrial form, mobility, surface design and environmental presentation.

Include:

- Environmental hero
- Front and rear views
- Top view
- Three-quarter view
- Scroll or drag sequence
- Static gallery fallback
- Capability list

## /work/interior-visualization

Title:
Interior Worlds

Subtitle:
Architectural Visualization Collection

Description:

A collection of interior visualization studies exploring daylight, artificial lighting, furniture, materials, atmosphere and spatial composition.

Include:

- Sunlit rustic interior
- Evening rustic interior
- Contemporary bedroom
- Bedroom details
- Contemporary living room
- Warm gallery transitions

## /work/exterior-visualization

Title:
Built Environments

Subtitle:
Exterior Visualization Collection

Description:

Architectural exterior studies combining structure, landscape, lighting, human activity and environmental storytelling.

Include:

- Day and night villa comparison
- Residential architecture
- Entrance visualization
- Development exterior
- Corporate or industrial visualization
- Landscape integration

# 14. Motion data

Create structured TypeScript data using this exact mapping.

Product Animation:

1. Product Animation Short
   https://youtu.be/3ECPPMq79T4
   YouTube ID: 3ECPPMq79T4

2. Clothing Ad
   https://youtu.be/wvDYkauiQGY
   YouTube ID: wvDYkauiQGY

3. Product Animation 1
   https://youtu.be/zsoERsQpmlc
   YouTube ID: zsoERsQpmlc

4. Product Animation 2
   https://youtu.be/hVaUZF9qQqc
   YouTube ID: hVaUZF9qQqc

5. New Product Animation
   https://youtu.be/EGFMMMTbtE8
   YouTube ID: EGFMMMTbtE8

6. Logo Reveal
   https://youtu.be/k2Wy3gsv3ys
   YouTube ID: k2Wy3gsv3ys

Environment:

1. Environment Short 1
   https://youtu.be/WJXiwL-TS3M
   YouTube ID: WJXiwL-TS3M

2. Environment Video
   https://youtu.be/0dX5h1LmQto
   YouTube ID: 0dX5h1LmQto

3. Environment 1
   https://youtu.be/eOhYayPizpU
   YouTube ID: eOhYayPizpU

4. Environment 2
   https://youtu.be/Tn2z5bySFdA
   YouTube ID: Tn2z5bySFdA

5. Environment 3
   https://youtu.be/Atq1uj9ieJk
   YouTube ID: Atq1uj9ieJk

CGI:

1. Ad CGI
   https://youtu.be/ZuYhijAJkkU
   YouTube ID: ZuYhijAJkkU

2. CGI Short
   https://youtu.be/RylcX8bW50Y
   YouTube ID: RylcX8bW50Y

3. CGI 1
   https://youtu.be/0zvx0yjbBMc
   YouTube ID: 0zvx0yjbBMc

4. CGI 2
   https://youtu.be/7NfhxXTGzXI
   YouTube ID: 7NfhxXTGzXI

5. CGI 3
   https://youtu.be/u_ZWQbeOgVY
   YouTube ID: u_ZWQbeOgVY

Architectural Animation:

1. New Architectural Animation
   https://youtu.be/8ZvlSd-FlPg
   YouTube ID: 8ZvlSd-FlPg

2. Architectural Animation
   https://youtu.be/HehREnVoj5U
   YouTube ID: HehREnVoj5U

3. Architectural Animation 2
   https://youtu.be/-3WO4o6iwZo
   YouTube ID: -3WO4o6iwZo

Anamorphic:

1. Anamorphic Video 2
   https://youtu.be/vv0LO-S68HM
   YouTube ID: vv0LO-S68HM

2. Anamorphic Video
   https://youtu.be/wVL2QRKuRds
   YouTube ID: wVL2QRKuRds

Commercial:

1. Commercial 1
   https://youtu.be/GpDcQhduvOo
   YouTube ID: GpDcQhduvOo

Total motion videos:
22

Create six motion-category pages.

Each category page should contain:

- Category title
- Short category introduction
- Featured first video
- Remaining videos in an editorial grid
- Click-to-load YouTube player
- Previous and next category navigation
- Contact CTA

Use thumbnails:

https://i.ytimg.com/vi/{VIDEO_ID}/maxresdefault.jpg

Fallback:

https://i.ytimg.com/vi/{VIDEO_ID}/hqdefault.jpg

Embed:

https://www.youtube-nocookie.com/embed/{VIDEO_ID}

Do not load 22 iframes on the initial page.

Only create the iframe after user interaction.

# 15. About page content

Use this refined biography:

Hi, I’m Arman Shaikh, a 3D Artist and Generalist based in Pune, Maharashtra, India.

With more than four years of professional industry experience, I specialize in creating high-quality 3D product visualizations, CGI advertisements, architectural visualizations, immersive environments and cinematic animations.

My work spans the complete 3D production pipeline—from concept development and modeling to texturing, lighting, animation, rendering and post-production.

I primarily work with Blender, Autodesk 3ds Max and Unreal Engine 5, supported by Adobe After Effects and Spline. This combination allows me to move between modeling, visualization, animation, real-time environments and final compositing.

Whether the goal is a product launch, architectural walkthrough, commercial CGI film or real-time interactive experience, I focus on creating visuals that communicate clearly, tell compelling stories and leave a lasting impression.

I’m passionate about innovation and continuous learning, and I regularly explore new tools, workflows and visual techniques. Every project is an opportunity to transform an idea into a polished and engaging visual experience.

About-page heading:

CREATIVITY,
BUILT WITH
TECHNICAL PRECISION.

Include:

- Large portrait
- Biography
- Software
- Skills
- Experience timeline
- Showreel
- Contact CTA

Do not use a circular portrait crop.

# 16. Process page

Heading:

FROM IDEA
TO FINAL
DELIVERY.

Intro:

Every project moves through a considered production process that balances creative direction, visual quality and technical execution.

Stages:

01 — Concept Development

Understanding the objective, audience, visual direction, references and intended final experience.

02 — Modeling

Building accurate products, architectural spaces, environments and supporting 3D assets.

03 — Texturing and Materials

Developing surfaces, physical properties and visual detail to give every object and environment its own character.

04 — Lighting and Look Development

Shaping atmosphere, depth, composition and visual focus through controlled lighting and look development.

05 — Animation

Bringing products, cameras, environments and graphic elements to life through purposeful movement.

06 — Rendering

Producing high-quality final frames while balancing realism, visual quality and technical optimization.

07 — Post-Production

Refining colour, effects, compositing and final delivery using Adobe After Effects and supporting tools.

Create visual process transitions using cropped details from the supplied work.

Do not fabricate behind-the-scenes screenshots, wireframes or node graphs.

# 17. Contact page

Heading:

LET’S BUILD
THE NEXT
VISUAL EXPERIENCE.

Copy:

For product visualization, CGI, architectural animation, environment creation, commercial content or creative collaboration, share the project requirements below.

Contact information:

Arman Shaikh
3D Artist & Generalist
Pune, Maharashtra, India

Email:
armanshaikh3d@gmail.com

Phone:
+91 87887 49294

ArtStation:
https://www.artstation.com/hod_arman

Form fields:

- Name
- Email
- Company or Studio
- Project Type
- Budget Range, optional
- Timeline, optional
- Project Details

Project Type options:

- Product Visualization
- Product Animation
- CGI Advertisement
- Architectural Visualization
- Architectural Animation
- Environment Creation
- Commercial Project
- Other

Submit label:
Start the Conversation

Use FormSubmit only when the existing project already has it configured safely.

Otherwise create an accessible client-side demo state and clearly document where the final form endpoint should be connected.

Do not expose secrets.

# 18. Motion system

Use GSAP consistently.

Create reusable animation utilities.

Use:

- Masked typography reveals
- Artwork clip-path reveals
- Subtle image parallax
- Navigation compression
- Section colour transitions
- Thumbnail-to-player transitions
- Gallery image reveals
- Timeline line drawing
- Small metadata staggers
- Page-transition overlay
- Subtle pointer movement on desktop only

RØDE section:

- Dark-to-light transition
- Macro grille reveal
- Controlled product-detail annotations

Rover section:

- Scroll-controlled image sequence using four real renders
- No fake 3D rotation
- Static fallback

Interior section:

- Warm background transition
- Slow parallax
- Full-width image reveals

Exterior section:

- Accessible day/night comparison where applicable
- Subtle architectural-grid overlay

Avoid:

- Scroll hijacking
- Long loaders
- Fake loading percentages
- Particles
- Mouse trails
- Excessive custom cursor effects
- Strong image tilting
- Continuous animation
- Animating every paragraph
- Autoplay sound

All animations must respect prefers-reduced-motion.

Use gsap.context() and clean up animations and listeners.

# 19. Responsive design

Design mobile intentionally.

Desktop:

- Large editorial layouts
- Full-width artwork
- Asymmetric compositions
- Controlled parallax
- Large typography

Tablet:

- Simplified asymmetry
- Two-column layouts
- Reduced motion

Mobile:

- Single-column storytelling
- Edge-to-edge imagery
- No custom cursor
- No hover-only information
- Native scrolling
- Reduced animation
- Visible project metadata
- Large touch targets
- Touch-friendly image comparison
- Full-screen video player
- Optimized images

Test at:

- 375px
- 430px
- 768px
- 1024px
- 1280px
- 1440px
- 1920px

# 20. Accessibility

Implement:

- Semantic HTML
- Skip-to-content link
- Logical heading hierarchy
- Keyboard navigation
- Visible focus indicators
- Accessible mobile menu
- Focus trapping in overlays
- Escape-key modal closing
- Descriptive image alt text
- Accessible lightbox
- Accessible image comparison
- Form labels
- Error and success announcements
- Reduced-motion support
- No hover-only essential information
- No autoplay sound
- Adequate contrast

# 21. SEO

Use Next.js metadata.

Homepage:

Title:
Arman Shaikh — 3D Artist & Generalist

Description:
Portfolio of Arman Shaikh, a 3D Artist and Generalist based in Pune, specializing in product visualization, CGI, architectural visualization, environments and cinematic animation.

Work:

Title:
Selected Work — Arman Shaikh

Description:
Explore product visualization, CGI, architectural visualization, environment design and animation work by 3D Artist Arman Shaikh.

About:

Title:
About Arman Shaikh — 3D Artist & Generalist

Description:
Learn about Arman Shaikh, a Pune-based 3D Artist and Generalist with more than four years of professional industry experience.

Contact:

Title:
Contact Arman Shaikh

Description:
Contact Arman Shaikh for product visualization, CGI, architectural animation, environments and creative 3D projects.

Create:

- Dynamic project metadata
- Open Graph metadata
- Twitter metadata
- Canonical URLs
- Sitemap
- Robots file
- Favicon
- Social-sharing fallback

Do not use “award-winning” or fake client claims.

# 22. Suggested project architecture

Use approximately:

src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── work/
│   │   ├── page.tsx
│   │   ├── rode-microphone/
│   │   │   └── page.tsx
│   │   ├── autonomous-rover/
│   │   │   └── page.tsx
│   │   ├── interior-visualization/
│   │   │   └── page.tsx
│   │   ├── exterior-visualization/
│   │   │   └── page.tsx
│   │   ├── product-animation/
│   │   │   └── page.tsx
│   │   ├── environment/
│   │   │   └── page.tsx
│   │   ├── cgi/
│   │   │   └── page.tsx
│   │   ├── architectural-animation/
│   │   │   └── page.tsx
│   │   ├── anamorphic/
│   │   │   └── page.tsx
│   │   └── commercial/
│   │       └── page.tsx
│   ├── about/
│   │   └── page.tsx
│   ├── process/
│   │   └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   ├── sitemap.ts
│   ├── robots.ts
│   └── not-found.tsx
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── home/
│   ├── work/
│   ├── gallery/
│   ├── video/
│   ├── motion/
│   ├── forms/
│   └── ui/
├── content/
│   ├── artist.ts
│   ├── still-projects.ts
│   ├── motion-projects.ts
│   ├── experience.ts
│   ├── skills.ts
│   └── software.ts
├── hooks/
├── lib/
└── styles/

Keep content separate from presentation.

# 23. Data types

Create strong TypeScript types.

type ArtistProfile = {
  name: string;
  title: string;
  location: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  artstation: string;
  experienceSummary: string;
  biography: string[];
  software: string[];
  skills: string[];
};

type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  aspectRatio?: string;
};

type StillProject = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  capabilities: string[];
  cover: ImageAsset;
  images: ImageAsset[];
  accent: string;
};

type MotionVideo = {
  title: string;
  youtubeId: string;
};

type MotionCategory = {
  slug: string;
  title: string;
  description: string;
  videos: MotionVideo[];
  accent: string;
};

Do not duplicate content across JSX files.

# 24. Performance

Target:

- Lighthouse Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+

These are development targets, not claims.

Requirements:

- Optimize local images
- Lazy-load below-the-fold artwork
- Do not preload all galleries
- Do not load YouTube iframes before interaction
- Minimize client components
- Use dynamic imports for heavy interaction
- Avoid layout shift
- Limit font weights
- Clean up GSAP listeners
- Avoid hydration errors
- Avoid console errors
- Keep mobile performance strong

# 25. Code quality

Requirements:

- Strict TypeScript
- No any unless documented and unavoidable
- Small focused components
- No giant homepage component
- No duplicated data
- No placeholder lorem ipsum
- No fake metrics
- No invented project facts
- No fake awards
- No fake clients
- No broken routes
- No broken media
- No unused dependencies
- No unused components
- No commented-out dead code
- No excessive abstraction
- No inline styles except controlled dynamic values

# 26. Implementation order

Phase 1:

- Audit the existing project
- Back up or preserve useful architecture
- Install only necessary dependencies
- Create content data
- Move and rename supplied assets
- Configure fonts
- Create design tokens

Phase 2:

Build the complete static responsive interface:

- Navigation
- Homepage
- Work archive
- Still-project pages
- Motion-category pages
- About
- Process
- Contact
- Footer
- 404 page

Do not add advanced animation yet.

Phase 3:

- Add image galleries
- Add lightbox
- Add video thumbnails
- Add lazy YouTube players
- Add comparison component
- Add portrait
- Add contact form states

Phase 4:

- Add GSAP motion
- Add restrained smooth scrolling if appropriate
- Add reduced-motion fallbacks
- Add page transitions
- Add section transitions

Phase 5:

Run:

npm run lint
npm run build

Fix every error and warning.

Test:

- Every direct route
- Browser refresh on every route
- Mobile navigation
- Keyboard navigation
- Video playback
- Thumbnail fallback
- Gallery controls
- Lightbox
- Day/night comparison
- Contact form states
- Reduced motion
- Responsive layouts
- Console errors
- Hydration errors

# 27. Final acceptance criteria

The update is complete only when:

- The existing project builds successfully
- All old incorrect content is removed
- Arman is presented as a 3D Artist and Generalist
- His four-plus years of experience are accurately represented
- His professional journey is complete
- All supplied images are used intentionally
- All 22 videos are correctly categorized
- The RØDE project does not imply an official brand relationship
- The homepage clearly communicates Objects, Spaces and Motion
- The portfolio includes both still and motion work
- Every direct route works
- Videos are lazy-loaded
- Galleries are accessible
- Mobile is fully designed
- Reduced-motion mode works
- No content is fabricated
- There are no TypeScript errors
- There are no build errors
- There are no console errors
- The final website feels custom, cinematic and professionally art-directed

After implementation, provide:

1. A summary of the redesign
2. A list of updated and created routes
3. A list of installed and removed dependencies
4. A list of moved and renamed assets
5. A list of reusable components
6. Instructions for editing content
7. Instructions for adding a new still project
8. Instructions for adding a new motion video
9. Any missing asset or content warnings
10. Vercel deployment instructions

Begin by auditing the existing repository, then implement the complete update without asking for confirmation after every phase.