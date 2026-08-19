# Todo List App

A beautiful, feature-rich todo list application built with vanilla HTML, CSS, and JavaScript. Manage your tasks efficiently with a clean, modern UI.

## Features

- ✅ Add, complete, and delete tasks
- 🎨 Modern gradient UI with smooth animations
- 🔍 Filter tasks (All, Active, Completed)
- 📊 Real-time statistics (Total & Completed count)
- 💾 Persistent storage using LocalStorage
- 📱 Fully responsive design for all devices
- ⚡ No dependencies - pure vanilla JavaScript
- 🎯 Task timestamps and visual feedback
- 🗑️ Clear all completed tasks at once

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- No external dependencies required

### Installation

1. Clone the repository
   ```bash
   git clone <repository-url>
   cd todo-app
   ```

2. Open `index.html` in your browser - that's it!

## Usage

1. Type a task in the input field
2. Click the "+" button or press Enter to add it
3. Click the checkbox to mark tasks as complete
4. Use filter buttons to view All, Active, or Completed tasks
5. Click the trash icon to delete individual tasks
6. Click "Clear Completed" to remove all finished tasks

## Project Structure

```
todo-app/
├── index.html       # HTML structure with Font Awesome icons
├── styles.css       # Beautiful CSS with animations and gradients
├── script.js        # Task management logic with LocalStorage
└── README.md        # This file
```

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Gradient backgrounds, flexbox, animations, responsive design
- **JavaScript ES6** - Task CRUD operations, filtering, persistence
- **LocalStorage** - Data persistence across sessions
- **Font Awesome 6** - Icon library

## Branches

Development branches:
- `main` - Production-ready code
- `develop` - Development branch
- `feature/forecast` - Future features
- `feature/dark-mode` - Dark mode theme
- `bugfix/api-error` - Bug fixes

## Data Persistence

Tasks are automatically saved to your browser's LocalStorage, so they persist even after closing the browser.

## License

MIT License - feel free to use for personal or educational purposes.

## Future Enhancements

- [ ] Dark mode toggle
- [ ] Due dates and reminders
- [ ] Task categories/tags
- [ ] Drag-and-drop reordering
- [ ] Priority levels
- [ ] Export to JSON/CSV
- [ ] Local backup feature
