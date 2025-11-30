# Waste Wise Kids - Static Website

This folder contains the complete static HTML/CSS/JavaScript conversion of the original Vite React project.

## Files

- **index.html** - Main HTML file with all page content
- **style.css** - Complete stylesheet (converted from Tailwind CSS)
- **script.js** - Vanilla JavaScript for interactivity (carousel, mobile menu, etc.)

## Features Included

### JavaScript Functionality
- ✅ **Carousel/Slider** - Auto-rotating carousel with manual controls (arrow buttons, keyboard navigation, indicator dots)
- ✅ **Mobile Menu** - Responsive hamburger menu that toggles on mobile devices
- ✅ **Smooth Scroll** - Smooth scrolling for anchor links
- ✅ **Newsletter Form** - Email validation and subscription handling
- ✅ **Lazy Loading** - Image lazy loading support (native browser lazy-loading)
- ✅ **Accessibility** - Keyboard navigation and focus management

### CSS Features
- ✅ **Responsive Design** - Mobile-first approach with media queries
- ✅ **Animations** - Bounce, pulse, and spin animations
- ✅ **Gradients** - Multi-color gradients throughout
- ✅ **Custom Colors** - Woosley brand colors defined as CSS variables
- ✅ **Hover Effects** - Interactive hover states on buttons and links

## Sections

1. **Header** - Navigation with logo, menu items, and CTA button
2. **Hero Section** - Auto-rotating carousel with 3 slides
3. **Waste Wise Kids Section** - About the organization with image
4. **Education Section** - Key statistics and mission
5. **Knowledge Section** - Purple-themed section with background image
6. **Get Involved Section** - Call-to-action section with background image
7. **Gallery Section** - Masonry-style photo gallery
8. **Footer** - Links, newsletter signup, and copyright info

## How to Use

### Local Development
Simply open `index.html` in a web browser. All assets load from external CDNs (Google Fonts, optimized images).

### Deployment
1. Copy all three files to your web server
2. Ensure the directory structure keeps the files together
3. The website is completely self-contained and doesn't require a build process

### Customization
- **Colors**: Edit the CSS variables in `style.css` (`:root` selector at the top)
- **Content**: Update text directly in `index.html`
- **Images**: Replace image URLs in `index.html` with your own
- **Fonts**: Modify the Google Fonts link in the `<head>` section

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile, etc.)

## No Dependencies

This is a pure HTML/CSS/JavaScript website with no build tools, frameworks, or npm packages required. It loads fonts from Google Fonts CDN and uses images from optimized CDNs.

## Responsiveness

The website is fully responsive with breakpoints at:
- Mobile: 0-639px
- Tablet: 640px-1023px  
- Desktop: 1024px+

## Notes

- All interactive features work without JavaScript frameworks (vanilla JS only)
- The carousel auto-advances every 5 seconds and pauses on hover
- Mobile menu automatically closes when a link is clicked
- Newsletter form validates email addresses before submission
