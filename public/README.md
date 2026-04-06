# Public Assets Folder

This folder contains static assets for your portfolio.

## Folder Structure

```
public/
├── images/          # Project screenshots, photos, etc.
├── icons/           # Icons and small graphics
├── favicon.svg      # Site favicon
└── resume.pdf       # Your resume (optional)
```

## Usage

### With Parcel

Parcel automatically serves files from the public folder. Reference them in your code:

**In HTML:**
```html
<link rel="icon" type="image/svg+xml" href="/public/favicon.svg" />
<img src="/public/images/profile.jpg" alt="Profile" />
```

**In React Components:**
```jsx
<img src="/public/images/project1.png" alt="Project" />
```

**Or import directly:**
```jsx
import profileImg from '../public/images/profile.jpg';
<img src={profileImg} alt="Profile" />
```

## Recommended Assets

1. **favicon.svg** - Already included, customize the letter/design
2. **images/profile.jpg** - Your profile photo for About section
3. **images/project1.png, project2.png, etc.** - Project screenshots
4. **resume.pdf** - Downloadable resume
5. **icons/** - Any custom icons you need

## Image Optimization Tips

- Use WebP format for photos (better compression)
- Keep images under 500KB
- Optimize before adding (use tools like TinyPNG)
- Use appropriate dimensions (e.g., 1200x800 for project screenshots)
