# 🖼️ pixedit-desktop
 
> Desktop photo viewer and editor — rotate, crop, adjust brightness/contrast, and convert between formats. Ported from a web app to a native desktop experience with Electron.
 
---
 
## ✨ Features
 
- **View** photos in a clean, distraction-free interface
- **Rotate & flip** images freely
- **Crop** to any selection
- **Adjust** brightness, contrast, saturation and other parameters
- **Convert** between popular formats (JPG, PNG, WebP, etc.)
- Works **offline** as a native desktop app — no browser needed
## 🖥️ Built With
 
- [Electron](https://www.electronjs.org/) — cross-platform desktop shell
- HTML / CSS / JavaScript — original web app core
## 🚀 Getting Started
 
### Prerequisites
 
- [Node.js](https://nodejs.org/) v18+
- npm or yarn
### Installation
 
```bash
git clone https://github.com/yourusername/pixedit-desktop.git
cd pixedit-desktop
npm install
```
 
### Run in development
 
```bash
npm start
```
 
### Build for distribution
 
```bash
npm run build
```
 
Built packages will appear in the `dist/` folder.
 
## 📦 Download
 
Check the [Releases](../../releases) page for prebuilt binaries for Windows, macOS and Linux.
 
## 🗂️ Project Structure
 
```
pixedit-desktop/
├── main.js          # Electron main process
├── preload.js       # Preload script (context bridge)
├── src/
│   ├── index.html   # App UI
│   ├── main.js    # Image editing logic
│   └── styles.css   # Styles
└── package.json
```
 
## 🔄 From Web to Desktop
 
This app started as a browser-based photo editor. The core editing logic stayed untouched — Electron wraps it in a native window with access to the local file system, so users can open and save files directly without upload/download friction.
 
Key changes made during the port:
- File open/save dialogs via Electron's `dialog` API
- Removed server-side dependencies
- Added app menu and keyboard shortcuts
- Packaged with `electron-builder`
## 📄 License
 
MIT
 