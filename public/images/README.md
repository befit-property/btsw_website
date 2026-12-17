# Photography

The homepage is wired for real photography but ships without photos: every image
slot currently renders a branded, art-directed placeholder (tone wash, light orb,
silhouette, cinematic grade and film grain) so the layout and motion work today.

## Adding a photo

1. Put the file here, e.g. `public/images/hero-robotics.jpg`.
   Use landscape JPG/WebP, at least 2000px on the long edge for gallery and
   showcase frames, 1200px for cards. Next.js generates AVIF/WebP sizes on the fly.
2. In `src/lib/content.ts`, add `src` to the matching `media` entry:

   ```ts
   { src: "/images/hero-robotics.jpg", tone: "leaf", alt: "Students building a robot", caption: "STEM & Robotics" }
   ```

3. Keep the `alt` text accurate to the photo.

## Shot list (by slot in `src/lib/content.ts`)

| Slot | Count | Suggested subject |
| --- | --- | --- |
| `heroTiles` | 9 (3 columns × 3) | Portrait crops of students in each pillar — robotics, fashion craft, AI, strategy games, leadership |
| `programs[].media` | 4 | One per pillar: Magnet School, Cash On Campus, Junior Skill Hut, Simulation & Games |
| `philosophy.media` | 2 | A student leading a session; a student at a whiteboard |
| `tracks[].media` | 5 | One per competition track (AI, Gaming & Strategy, Design & Art, Creative Writing, Public Speaking) |
| `featuredSimulation.media` | 1 | Students negotiating — Lagos Hustle Arena |
| `galleryFrames` | 6 | Wide, cinematic moments: robotics bench, craft studio, tournament, AI lab, pitch day, venture exhibition |
| `schoolPrograms[].media` | 3 | Business lab, trade workshop, applied technology lab |
| `testimonialPortrait` | 1 | A student portrait |
