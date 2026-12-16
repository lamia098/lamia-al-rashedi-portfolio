# Lamia Al-Rashedi Portfolio

Build a personal portfolio website for "Lamia Al-Rashedi | لمياء الرشيدي".
Arabic is the primary language (RTL layout), with her English name shown alongside. Use "IBM Plex Sans Arabic" or "Tajawal" for Arabic and "Playfair Display" for English headings.

DESIGN STYLE (calm, cool, elegant — NOT retro, NOT pixel art):
- Soft glassmorphism + minimal editorial feel, lots of white space, rounded corners (24px), subtle shadows.
- Color palette (dusty rose gradient, calm and cool): Deep rose #8E3B5F, Mauve rose #B5657F, Soft rose #D99AAE, Blush #F2D4DE, Background cream-pink #FCF5F7, Text #3A2530.
- Smooth gradients from deep rose to blush on hero, buttons and section dividers.
- Background: a very subtle animated "neural network" of soft pink dots and thin connecting lines slowly moving (low opacity, must not distract).
- Gentle fade-up animations on scroll, soft hover glow on cards. No harsh or neon colors.
- Fully responsive (great on mobile).

SECTIONS:
1. Hero: Large name "لمياء الرشيدي" with "Lamia Al-Rashedi" below it, subtitle with typing animation cycling: "Generative AI" → "ذكاء اصطناعي توليدي" → "Cybersecurity Enthusiast". Two buttons: "شهاداتي" (scrolls to certificates) and "LinkedIn".
2. About me (نبذة عني): A glass card with a short bio: متخصصة في الذكاء الاصطناعي التوليدي (GenAI)، شغوفة ببناء حلول ذكية، ومهتمة بمجال الأمن السيبراني. Include a placeholder circular avatar with initials "LR" that can be replaced later.
3. Interests (اهتماماتي): Two large elegant cards with soft icons: "Generative AI — الذكاء الاصطناعي التوليدي" and "Cybersecurity — الأمن السيبراني". Plus small floating tags: LLMs, Prompt Engineering, AI Agents, Machine Learning, Ethical Hacking, Data Privacy.
4. Certificates (شهاداتي): A gallery grid of elegant framed certificate cards (image, title, issuer). Use 1 placeholder card for now saying "شهادة قريباً". Clicking a certificate opens it full-screen in a lightbox. Make it easy to add more certificates later.
5. Projects (مشاريعي): 3 placeholder project cards (title, short description, tags, link button) that can be edited later.
6. Contact (تواصل معي): A soft gradient section with a big LinkedIn button linking to https://www.linkedin.com/in/lamia-alrashedi-160981381 and an email placeholder.
7. Footer: "© 2026 Lamia Al-Rashedi" with a small rose-colored heart.

Add a sticky glass navbar with links to all sections and smooth scrolling.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/fada0166-9e0f-4ad8-a8ec-5e88b5484a00).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
