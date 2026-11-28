// Makes the web versions of the photos in originals/ (originals are never modified).
// Run with: npm run photos
import sharp from 'sharp';

const src = './originals/';
const out = './src/assets/photos/';

// Hero: full colour, as shot.
await sharp(src + 'devoxx-be-stage-hands.png').rotate().jpeg({ quality: 92 }).toFile(out + 'hero-devoxx-belgium-color.jpg');

// Community: black and white with a slight contrast lift.
await sharp(src + 'audience-heart.jpg').rotate().grayscale().linear(1.08, -6).jpeg({ quality: 92 }).toFile(out + 'community-audience.jpg');

// Gallery: black and white. Add a line per photo; the file name is what you use in src/content/gallery.yaml.
const gallery = [
  ['spring-io-2026.jpg', 'spring-io-2026.jpg'],
  ['devoxx-podium-wave.jpg', 'podium-wave.jpg'],
  ['devoxx-gr-corner-talks.jpg', 'corner-talks.jpg'],
  ['devoxx-be-heart.png', 'stage-heart.jpg'],
  ['portrait-bw.jpg', 'portrait.jpg'],
];
for (const [from, to] of gallery) {
  await sharp(src + from).rotate().grayscale().linear(1.06, -4).jpeg({ quality: 90 }).toFile('./src/assets/gallery/' + to);
}

// Blog covers: black and white, into src/assets/projects/ (referenced by `image:` in articles.yaml).
for (const name of ['cover-trivago', 'cover-graalvm-25-5', 'cover-voxxed-amsterdam']) {
  await sharp(src + name + '.png').grayscale().jpeg({ quality: 90 }).toFile('./src/assets/projects/' + name + '.jpg');
}

console.log('Photos written to', out, 'and ./src/assets/gallery/');
