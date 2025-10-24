# AutoPilot - Quick Start Guide

## 🚀 Getting Started

Your AutoPilot app is now running at: http://localhost:3001

## 📱 App Flow

### 1. First Launch (Onboarding)
```
Welcome Screen
    ↓
Vehicle Input (Year/Make/Model)
    ↓
Confirmation
    ↓
Dashboard
```

### 2. Main App Navigation
```
┌─────────────────────────────────────┐
│  Header (Logo + Vehicle + Settings) │
├─────────────────────────────────────┤
│                                     │
│         MAIN CONTENT AREA           │
│                                     │
│    (Dashboard, Maintenance, etc)    │
│                                     │
├─────────────────────────────────────┤
│  🏠 Home  🔧 Maint  🛠️ Repair  💬 AI │
│      Bottom Navigation Bar          │
└─────────────────────────────────────┘
```

## 🎯 Quick Actions

### Dashboard
- View next maintenance due
- Check common problems
- Ask AI a quick question
- See vehicle health score

### Maintenance
- Browse scheduled maintenance tasks
- Mark tasks as complete
- View instructions for DIY repairs
- Check service history

### Repair
- Search for specific problems
- Browse by category
- View detailed troubleshooting steps
- Get difficulty and cost estimates

### AI Chat
- Ask vehicle-specific questions
- Get instant responses
- Use suggested questions
- View conversation history

### Settings
- Manage multiple vehicles
- Toggle notifications
- Clear chat history
- Sign out

## 🔧 Sample Data Included

### Maintenance Tasks (8 items)
- Oil Change (every 3,000-5,000 miles)
- Tire Rotation (every 5,000-7,500 miles)
- Air Filter Replacement (every 15,000-30,000 miles)
- Brake Inspection (every 12,000 miles)
- Battery Check (every 6 months)
- Coolant Flush (every 30,000 miles)
- Transmission Fluid (every 60,000 miles)
- Spark Plugs (every 30,000 miles)

### Common Problems (4 detailed)
1. **Engine Light On**
   - Loose Gas Cap
   - Faulty Oxygen Sensor
   - Bad Catalytic Converter
   - Misfiring Spark Plug

2. **Squeaky Brakes**
   - Worn Brake Pads
   - Glazed Brake Rotors
   - Missing Brake Hardware

3. **Battery Issues**
   - Dead Battery
   - Corroded Terminals
   - Faulty Alternator

4. **Fluid Leaks**
   - Oil Leak

### Problem Categories (6)
- ⚙️ Engine Issues
- 🛑 Brake Noise
- 🔩 Suspension Clunks
- ⚡ Electrical Faults
- 💧 Fluid Leaks
- ⚠️ Dashboard Warning Lights

## 💻 Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## 🎨 Component Overview

### Shared Components
- **Header**: Logo, vehicle name, settings button
- **BottomNav**: Persistent navigation bar

### Page Components
- **Welcome**: Onboarding welcome screen
- **VehicleInput**: Vehicle selection form
- **Confirmation**: Confirm vehicle selection
- **Dashboard**: Main overview page
- **Maintenance**: Maintenance tracking
- **Repair**: Problem browsing
- **ProblemDetail**: Detailed troubleshooting
- **AIChat**: Chat interface
- **Settings**: App settings and vehicle management

## 📊 Data Storage

All data is stored in browser's localStorage:

```javascript
localStorage.currentVehicle  // Active vehicle
localStorage.vehicles        // All vehicles array
localStorage.maintenanceRecords // Completed maintenance
localStorage.chatHistory     // AI chat messages
```

## 🎯 Key Features

✨ **No Backend Required** - Everything runs in the browser
🔒 **Privacy First** - All data stays on your device
📱 **Mobile Responsive** - Works on all screen sizes
💾 **Persistent Data** - Survives page refreshes
🎨 **Modern UI** - Clean, professional design
⚡ **Fast Performance** - React with optimizations

## 🐛 Troubleshooting

### App won't start?
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
npm start
```

### Port already in use?
The app will automatically try port 3001 if 3000 is taken.

### Data not persisting?
- Check browser localStorage is enabled
- Clear browser cache if issues persist
- Use "Sign Out" to reset all data

### Styling issues?
- Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
- Clear browser cache

## 📝 Customization Tips

### Add More Vehicle Makes/Models
Edit: `src/components/Onboarding/VehicleInput.js`
```javascript
const makes = ['Your', 'Makes', 'Here'];
const modelsByMake = {
  YourMake: ['Model1', 'Model2']
};
```

### Add More Problems
Edit: `src/data/problemsData.js`
```javascript
export const problemsDatabase = {
  'your-problem': {
    id: 'your-problem',
    title: 'Your Problem',
    // ... more fields
  }
};
```

### Change Color Scheme
Edit: `src/index.css` and component CSS modules
```css
/* Primary color used throughout */
--primary-color: #667eea;
```

## 🎓 Learning Resources

- React Documentation: https://react.dev
- React Router: https://reactrouter.com
- CSS Modules: https://github.com/css-modules/css-modules

## 🙏 Credits

Built with:
- React 18
- React Router v6
- CSS Modules
- LocalStorage API

---

**Happy Coding!** 🚗💨
