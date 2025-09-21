# Images Directory

This directory contains images and assets for the Samsung Galaxy Store app.

## Required Images

To complete the setup, you'll need to add the following image assets:

### App Icons
- **icon.png** (1024x1024) - App icon for all platforms
- **adaptive-icon.png** (1024x1024) - Android adaptive icon
- **favicon.png** (32x32) - Web favicon

### Splash Screen
- **splash.png** (1242x2436) - iOS splash screen
- **splash.png** (1080x1920) - Android splash screen

### Product Images
- **s24-ultra-*.jpg** - Galaxy S24 Ultra product images
- **s24-plus-*.jpg** - Galaxy S24+ product images
- **s24-*.jpg** - Galaxy S24 product images
- **z-fold5-*.jpg** - Galaxy Z Fold5 product images
- **z-flip5-*.jpg** - Galaxy Z Flip5 product images
- **a55-*.jpg** - Galaxy A55 product images

### Accessory Images
- **buds2-pro-*.jpg** - Galaxy Buds2 Pro images
- **watch6-classic-*.jpg** - Galaxy Watch6 Classic images
- **tab-s9-ultra-*.jpg** - Galaxy Tab S9 Ultra images
- **wireless-charger-*.jpg** - Wireless charger images
- **s24-clear-case-*.jpg** - Phone case images

## Image Specifications

- **Format**: PNG for icons, JPG for product photos
- **Quality**: High resolution for crisp display on all devices
- **Optimization**: Compressed for optimal app performance
- **Responsive**: Multiple sizes for different screen densities

## Sources

- Product images should be obtained from official Samsung sources
- Ensure proper licensing for all images used
- Consider using placeholder images for development

## Usage

Images are referenced in the product data files and loaded dynamically:

```typescript
images: ['s24-ultra-1.jpg', 's24-ultra-2.jpg', 's24-ultra-3.jpg']
```
