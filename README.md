# 🎹 Web Synthesizer Peony

A beautiful, interactive web-based synthesizer built with vanilla JavaScript, HTML, and CSS. Play piano keys directly in your browser with customizable waveforms and volume control.

## 📋 Table of Contents

- [Features](#features)
- [Demo](#demo)
- [Getting Started](#getting-started)
- [How to Use](#how-to-use)
- [Project Structure](#project-structure)
- [Technology Stack](#technology-stack)
- [Keyboard Controls](#keyboard-controls)
- [Waveform Options](#waveform-options)
- [Browser Compatibility](#browser-compatibility)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- **Interactive Piano Keyboard**: Click on keys or use your keyboard to play notes
- **Multiple Waveforms**: Choose between Sine, Square, Sawtooth, and Triangle waves
- **Volume Control**: Adjustable volume slider for dynamic sound control
- **Responsive Design**: Modern dark theme with smooth animations
- **Real-time Audio**: Uses the Web Audio API for high-quality sound synthesis
- **Keyboard Shortcuts**: Quick access to 8 notes using keyboard keys (A, S, D, F, G, H, J, K)
- **Visual Feedback**: Keys highlight when pressed or clicked
- **Smooth Sound Envelope**: Gradual fade-out for natural note release

## 🎮 Demo

Simply open `index.html` in your web browser to start playing! No installation required.

## 🚀 Getting Started

### Prerequisites

- A modern web browser with Web Audio API support (Chrome, Firefox, Safari, Edge)
- No additional dependencies or build tools required

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/subinita01/Web-Synthesizer-peony.git
   cd Web-Synthesizer-peony
   ```

2. **Open in browser**
   - Double-click `index.html` or
   - Use a local server (recommended for best experience):
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js
     npx http-server
     ```
   - Navigate to `http://localhost:8000`

## 🎵 How to Use

### Playing Notes

1. **Mouse/Touch**: Click on any piano key to play the note
2. **Keyboard**: Press keys A, S, D, F, G, H, J, K to play notes
   - Release the key or mouse to stop the note

### Controls

- **Waveform Selector**: Choose the sound character
  - **Sine**: Smooth, pure tone
  - **Square**: Bright, hollow sound
  - **Sawtooth**: Buzzy, harsh tone
  - **Triangle**: Between sine and square

- **Volume Slider**: Adjust output volume from 0% to 100%

### Notes Available

The synthesizer covers one octave (C4 to C5):
- White keys: C, D, E, F, G, A, B (and C5)
- Black keys: C#, D#, F#, G#, A#

## 📁 Project Structure

```
Web-Synthesizer-peony/
├── index.html      # HTML structure and UI
├── style.css       # Styling and keyboard layout
├── script.js       # Audio synthesis logic
└── README.md       # This file
```

### File Descriptions

#### `index.html`
- Semantic HTML5 structure
- Contains control elements (waveform dropdown, volume slider)
- Dynamically generates keyboard keys via JavaScript
- References external stylesheet and script

#### `style.css` (26.3% of codebase)
- Dark theme styling (#1a1a2e background)
- Piano keyboard layout with proper proportions
- Responsive control layout with flexbox
- Visual feedback with hover and active states
- Custom styling for white and black keys

#### `script.js` (56.9% of codebase)
- Web Audio API implementation
- Note frequency definitions for accurate pitch
- Keyboard event handling
- Mouse/touch event listeners
- Dynamic DOM generation for piano keys
- Audio context and oscillator management

## 🔧 Technology Stack

| Technology | Usage | Percentage |
|-----------|-------|-----------|
| **JavaScript** | Audio synthesis, event handling, DOM manipulation | 56.9% |
| **CSS** | Styling, layout, animations | 26.3% |
| **HTML** | Structure and semantic markup | 16.8% |

### APIs Used

- **Web Audio API**: For sound synthesis and playback
- **DOM API**: For dynamic element creation and event handling
- **Keyboard Events**: For real-time keyboard input handling

## ⌨️ Keyboard Controls

| Key | Note | Frequency |
|-----|------|-----------|
| A   | C4   | 261.63 Hz |
| S   | D4   | 293.66 Hz |
| D   | E4   | 329.63 Hz |
| F   | F4   | 349.23 Hz |
| G   | G4   | 392.00 Hz |
| H   | A4   | 440.00 Hz |
| J   | B4   | 493.88 Hz |
| K   | C5   | 523.25 Hz |

## 🎼 Waveform Options

### Sine Wave
- **Character**: Pure, smooth, rounded tone
- **Best for**: Lead melodies, calm music
- **Harmonics**: Fundamental frequency only

### Square Wave
- **Character**: Bright, hollow, woody sound
- **Best for**: Retro video game sounds, leads
- **Harmonics**: Odd harmonics (1st, 3rd, 5th, etc.)

### Sawtooth Wave
- **Character**: Buzzy, harsh, cutting tone
- **Best for**: Bass, aggressive leads
- **Harmonics**: All harmonics present

### Triangle Wave
- **Character**: Between sine and square; warmer than square
- **Best for**: Mellow tones, strings simulation
- **Harmonics**: Odd harmonics with less intensity

## 🌐 Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome | ✅ Full | Recommended |
| Firefox | ✅ Full | Full support |
| Safari | ✅ Full | iOS 14.5+ |
| Edge | ✅ Full | Full support |
| Opera | ✅ Full | Full support |
| Internet Explorer | ❌ No | Not supported |

**Note**: The Web Audio API is required. Older browsers may show an error message instead of playing audio.

## 🎨 Customization

### Change Color Scheme

Edit `style.css`:
```css
body {
  background: #1a1a2e;  /* Change background color */
  color: #eee;          /* Change text color */
}
```

### Add More Keys

Edit `script.js` and add notes to the `notes` array:
```javascript
const notes = [
  { note: 'B3',  freq: 246.94, type: 'white', key: 'z' },
  // ... existing notes
];
```

### Modify Key Bindings

Change the `key` property in the `notes` array:
```javascript
{ note: 'C4',  freq: 261.63, type: 'white', key: 'a' }  // Press 'A' key
```

## 🚦 Known Limitations

- Only supports one octave of notes
- No ability to save or record compositions
- Simple keyboard layout (no black key keyboard shortcuts in current version)
- No MIDI support
- No effects or filters (reverb, delay, etc.)

## 🔮 Future Enhancements

- [ ] Multi-octave keyboard with octave switching
- [ ] Recording and playback functionality
- [ ] Effects processing (reverb, delay, EQ)
- [ ] MIDI device support
- [ ] Preset waveform combinations
- [ ] Polyphonic effects
- [ ] Touch keyboard for mobile devices
- [ ] Tempo and rhythm tools

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License. Feel free to use, modify, and distribute it as you wish.

## 🎵 Inspiration & Notes

- Named "Peony" for its elegant and sophisticated appearance
- Implements accurate musical frequencies using the equal temperament tuning system
- Uses exponential decay for natural sound envelope

## 📞 Support

If you encounter any issues or have suggestions:
- Open an [Issue](https://github.com/subinita01/Web-Synthesizer-peony/issues)
- Check existing discussions for common problems
- Review browser console for error messages

---

**Happy Synthesizing! 🎹**

Made with ❤️ by [subinita01](https://github.com/subinita01)