# Fonts Directory

This directory contains custom fonts for the Samsung Galaxy Store app.

## Required Fonts

To complete the setup, you'll need to add the following Samsung fonts:

1. **SamsungSharpSans-Bold.ttf** - Bold variant of Samsung's custom font
2. **SamsungSharpSans-Medium.ttf** - Medium variant of Samsung's custom font

## Font Sources

- Samsung fonts are proprietary and should be obtained through official Samsung channels
- For development purposes, you can use system fonts or similar alternatives
- Consider using Inter, Roboto, or SF Pro as fallbacks

## Usage

Fonts are loaded in `App.tsx` and can be used throughout the app:

```typescript
fontFamily: 'SamsungSharpSans'
fontFamily: 'SamsungSharpSans-Medium'
```

## Fallback Fonts

If Samsung fonts are not available, the app will fall back to system fonts:
- iOS: San Francisco (SF Pro)
- Android: Roboto
- Web: System default
