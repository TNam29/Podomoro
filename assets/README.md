# Assets README

This directory contains all static assets for the Task Timer application.

## Required Assets

The following assets should be added before building for production:

### App Icons

1. **icon.png** (1024x1024px)
   - Main app icon
   - PNG format, no transparency needed
   - Square shape

2. **adaptive-icon.png** (1024x1024px)
   - Android adaptive icon foreground
   - PNG format with transparency
   - Should work with various background colors

3. **favicon.png** (48x48px)
   - Web favicon
   - PNG format

### Splash Screen

4. **splash.png** (1284x2778px recommended)
   - App loading screen
   - PNG format
   - Will be resized for different screens

### Notification Assets

5. **notification-icon.png** (96x96px)
   - Android notification icon
   - PNG format, monochrome
   - Transparent background

6. **notification-sound.wav** (optional)
   - Custom notification sound
   - WAV format
   - Short duration (1-2 seconds)

## Placeholder Assets

For development, you can use emoji or simple colored backgrounds:

### Quick Setup (For Development)

You can create placeholder assets using any image editor or online tools:

1. Create solid color images with the required dimensions
2. Use emoji as app icons (screenshot and scale)
3. Or use online tools like:
   - https://www.canva.com/
   - https://www.figma.com/
   - https://easyappicon.com/

### Color Scheme

The app uses these primary colors:
- Work Mode: #FF6B6B (red-orange)
- Break Mode: #4ECDC4 (turquoise)
- Background: #F8F9FA (light gray)
- Primary Text: #2C3E50 (dark blue-gray)

## Asset Generation

For production builds, consider using:

1. **Expo Asset Generator**: 
   ```bash
   npx expo-optimize
   ```

2. **Online Tools**:
   - [App Icon Generator](https://appicon.co/)
   - [Expo Asset Tools](https://docs.expo.dev/guides/app-icons/)

## Notes

- All assets should be optimized for mobile (compressed)
- Use PNG for transparency, JPEG for photos
- Follow platform guidelines:
  - iOS: [Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
  - Android: [Material Design](https://material.io/design)

## License

Assets should be either:
- Created by you
- Licensed for commercial use
- Public domain

Always check license requirements before using third-party assets.
