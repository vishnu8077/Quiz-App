# Quiz Web App

A modern, responsive quiz application built with HTML, CSS, and JavaScript. Features a clean design, timer functionality, and basic anti-cheat measures.

## Features

### Core Quiz Features
- ✅ Multiple-choice questions with single correct answer
- ✅ 10 sample questions covering various topics
- ✅ One question at a time with Next button navigation
- ✅ Progress indicator showing current question and completion percentage
- ✅ Final score screen with detailed results

### Timer Functionality
- ✅ 10-minute countdown timer
- ✅ Auto-submit when time expires
- ✅ Visual timer with color changes as time runs low

### Anti-Cheat Measures
- ✅ Tab/window change detection - terminates quiz if user switches tabs
- ✅ Right-click disabled during quiz
- ✅ Copy-paste prevention (Ctrl+C, Ctrl+V, Ctrl+X, Ctrl+A)
- ✅ Developer tools shortcuts disabled (F12, Ctrl+Shift+I, etc.)
- ✅ Text selection limited to question text only
- ✅ Print functionality disabled

### Design Features
- ✅ Modern card-style layout with glassmorphism effects
- ✅ Responsive design that works on desktop, tablet, and mobile
- ✅ Smooth animations and hover effects
- ✅ Soft color scheme with gradient backgrounds
- ✅ Clean typography and intuitive user interface

## Files Structure

```
Quiz app/
├── index.html          # Main HTML structure
├── style.css           # CSS styles and responsive design
├── script.js           # JavaScript logic and functionality
└── README.md           # This documentation file
```

## How to Run

### Method 1: Direct File Opening
1. Download all files to a folder on your computer
2. Open `index.html` in any modern web browser
3. The quiz will load and be ready to use

### Method 2: Local Server (Recommended)
1. Download all files to a folder
2. Open terminal/command prompt in that folder
3. Start a local server:

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Using Node.js:**
```bash
npx http-server
```

**Using PHP:**
```bash
php -S localhost:8000
```

4. Open your browser and go to `http://localhost:8000`

## Usage Instructions

1. **Start the Quiz**: Click "Start Quiz" on the welcome screen
2. **Answer Questions**: Select your answer by clicking on an option
3. **Navigate**: Click "Next Question" to proceed (or "Submit Quiz" for the last question)
4. **Timer**: Keep an eye on the countdown timer - quiz auto-submits when time runs out
5. **Results**: View your score, percentage, and time taken on the results screen
6. **Restart**: Click "Take Quiz Again" to restart with a fresh timer

## Quiz Rules

- ⏱️ **Time Limit**: 10 minutes total
- 📝 **Questions**: 10 multiple-choice questions
- 🚫 **No Cheating**: Don't switch tabs, minimize window, or use keyboard shortcuts
- 📱 **Responsive**: Works on all device sizes
- 🔄 **Retry**: Can take the quiz multiple times

## Technical Details

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Technologies Used
- **HTML5**: Semantic markup and structure
- **CSS3**: Flexbox, Grid, animations, and responsive design
- **Vanilla JavaScript**: ES6+ features, classes, and modern syntax
- **No Dependencies**: Pure HTML, CSS, and JavaScript

### Security Features
- Tab change detection using Page Visibility API
- Window blur detection
- Keyboard shortcut prevention
- Right-click context menu disabled
- Text selection restrictions
- Developer tools access prevention

## Customization

### Adding More Questions
Edit the `questions` array in `script.js`:

```javascript
questions = [
    {
        question: "Your question here?",
        options: ["Option 1", "Option 2", "Option 3", "Option 4"],
        correct: 2  // Index of correct option (0-based)
    },
    // Add more questions...
];
```

### Changing Timer Duration
Modify the `timeLeft` variable in `script.js`:

```javascript
this.timeLeft = 600; // Change 600 to desired seconds (600 = 10 minutes)
```

### Styling Customization
Edit `style.css` to change:
- Colors and gradients
- Fonts and typography
- Card styles and shadows
- Animation effects
- Responsive breakpoints

## Troubleshooting

### Common Issues

**Quiz doesn't start:**
- Check browser console for JavaScript errors
- Ensure all files are in the same folder
- Try refreshing the page

**Timer not working:**
- Make sure JavaScript is enabled in your browser
- Check if there are any console errors

**Styling issues:**
- Clear browser cache and refresh
- Check if CSS file is loading properly

**Anti-cheat too strict:**
- The anti-cheat is designed to prevent cheating
- Don't switch tabs or minimize the window during the quiz
- Use only the provided interface elements

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please check the troubleshooting section above or review the code comments for implementation details.

