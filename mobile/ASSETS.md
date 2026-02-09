# Assets Setup (Optional)

The app will work without custom assets, but you can add them for a polished look.

## 📁 Required Asset Sizes

Create an `assets` folder in the root directory and add these images:

### 1. App Icon (`icon.png`)
- **Size**: 1024x1024 px
- **Format**: PNG with transparency
- **Purpose**: App icon on home screen

### 2. Splash Screen (`splash.png`)
- **Size**: 1284x2778 px (iPhone 13 Pro Max)
- **Format**: PNG
- **Background**: #4CAF50 (green)
- **Purpose**: Loading screen

### 3. Adaptive Icon - Android (`adaptive-icon.png`)
- **Size**: 1024x1024 px
- **Format**: PNG with transparency
- **Purpose**: Android adaptive icon

### 4. Favicon (`favicon.png`)
- **Size**: 48x48 px
- **Format**: PNG
- **Purpose**: Web browser tab icon

## 🎨 Quick Setup

### Option 1: Use Default Expo Assets
Run this command to generate default assets:
```bash
npx expo install expo-asset
```

### Option 2: Create Simple Assets

Create a simple icon using an online tool:
- [Canva](https://www.canva.com) - Free design tool
- [Figma](https://www.figma.com) - Professional design
- [App Icon Generator](https://appicon.co/) - Generate all sizes

### Option 3: Add to app.json

Once you have the assets, update `app.json`:

```json
{
  "expo": {
    "icon": "./assets/icon.png",
    "splash": {
      "image": "./assets/splash.png",
      "resizeMode": "contain",
      "backgroundColor": "#4CAF50"
    },
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#4CAF50"
      }
    },
    "web": {
      "favicon": "./assets/favicon.png"
    }
  }
}
```

## 🚀 For Now

The app will work perfectly without these assets. They're only needed when:
- Publishing to App Store / Play Store
- You want a custom branded experience

You can add them later when you're ready to deploy!
