# Habit Tracker - Next.js + shadcn/ui

A modern habit tracking application built with Next.js 14, TypeScript, and shadcn/ui components. Track your daily habits, build streaks, and maintain consistency in your routine.

## ✨ Features

- **📝 Add New Habits**: Create habits with custom names and start dates
- **✅ Daily Tracking**: Mark habits as complete for each day
- **🔥 Streak Counter**: See your current streak for each habit
- **🗑️ Delete Habits**: Remove habits you no longer want to track
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **💾 Local Storage**: Your data is saved locally in your browser
- **🎨 Modern UI**: Clean, intuitive interface with shadcn/ui components

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **State Management**: React Hooks
- **Storage**: Browser localStorage

## 📁 Project Structure

```
habit-tracking/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # shadcn/ui components
│   ├── HabitItem.tsx     # Individual habit component
│   ├── HabitsList.tsx    # Habits list component
│   └── AddHabitForm.tsx  # Add habit form
├── hooks/                # Custom React hooks
│   └── useHabits.ts      # Habits management hook
├── lib/                  # Utilities
│   └── utils.ts          # shadcn/ui utilities
├── types/                # TypeScript types
│   └── habit.ts          # Habit interfaces
└── package.json          # Dependencies
```

## 🎨 shadcn/ui Components Used

- **Button**: Primary actions and form buttons
- **Card**: Habit items and form containers
- **Checkbox**: Mark habits as complete
- **Dialog**: Confirmation modals
- **Input**: Form inputs
- **Label**: Form labels

## 📖 How to Use

### Adding a New Habit
1. Click the "+" button in the header
2. Enter a habit name (e.g., "Drink 8 glasses of water")
3. Select a start date
4. Click "Create Habit"

### Tracking Daily Progress
- Check the checkbox next to a habit to mark it as complete for today
- Uncheck to mark it as incomplete
- Your current streak is displayed with the habit

### Managing Habits
- Click the trash icon to delete a habit
- Confirm deletion when prompted

## 🔧 Development

### Available Scripts

```bash
# Development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

### Adding shadcn/ui Components

To add new shadcn/ui components:

```bash
npx shadcn@latest add [component-name]
```

### Customizing Theme

The app uses shadcn/ui's default theme. To customize:

1. Edit `app/globals.css` for CSS variables
2. Modify `tailwind.config.js` for theme extensions
3. Update component variants in `components/ui/`

## 🎯 Key Features Implemented

- ✅ Main screen with habit list and checkboxes
- ✅ Add new habit screen with form inputs
- ✅ Confirmation modal for cancel flow
- ✅ Strikethrough effect for completed habits
- ✅ Streak calculation and display
- ✅ Local storage persistence
- ✅ Responsive design
- ✅ Accessibility features
- ✅ TypeScript support
- ✅ Modern React patterns

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform

## 🤝 Contributing

This is a learning project, but contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
- Styling with [Tailwind CSS](https://tailwindcss.com/)

---

**Happy habit building! 🚀** 