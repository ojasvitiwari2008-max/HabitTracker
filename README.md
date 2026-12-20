# HabitTracker – Smart Habit Tracker

A mobile habit-tracking application built using **React Native, Expo, TypeScript, and AsyncStorage**. HabitTracker helps users create habits, track daily progress, and maintain consistency through a simple and responsive interface.

## Features

- **Add Habits:** Create new habits with custom names and categories.
- **Track Progress:** Mark habits as completed.
- **Delete Habits:** Remove habits you no longer need.
- **Undo Deletion:** Restore a recently deleted habit.
- **Local Data Persistence:** Save habits using AsyncStorage.
- **Progress Tracking:** Monitor completed habits and daily progress.
- **Empty State:** Display a helpful interface when no habits exist.
- **Responsive UI:** Designed for mobile screens.

## Technology Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and testing environment |
| TypeScript | Type safety and maintainable code |
| React Hooks | State and lifecycle management |
| AsyncStorage | Local data persistence |
| React Native Components | Reusable user interface |

## Project Structure

```text
mobile/
├── src/
│   ├── components/
│   ├── screens/
│   ├── theme/
│   ├── types/
│   └── utils/
├── App.tsx
├── app.json
├── index.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js and npm
- Expo Go installed on your Android or iOS device
- Git

### Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the mobile directory:

```bash
cd HabitTracker/mobile
```

Install dependencies:

```bash
npm install
```

Start the Expo development server:

```bash
npx expo start
```

Scan the QR code using Expo Go to run the application.

## Type Checking

Run the following command to check TypeScript errors:

```bash
npm run typecheck
```

## Data Storage

HabitTracker uses AsyncStorage to store habit information locally on the device. This allows users to retain their habits even after closing and reopening the application.

## Future Improvements

- Habit reminders and notifications.
- Weekly and monthly progress analytics.
- Habit streak tracking.
- Cloud synchronization.
- User authentication.

## Author

Developed as part of a mobile application development internship project.

**Project:** HabitTracker – Smart Habit Tracker  
**Domain:** Mobile Application Development  
**Technologies:** React Native, Expo, TypeScript, AsyncStorage


## 📱 Application Screenshots

The HabitTracker application provides a clean and user-friendly interface for managing daily habits, tracking progress, and maintaining consistency.

### 1. Home Screen
Displays daily progress, total habits, completed habits, and the list of today's habits.

![Home Screen](screenshots/home.png)

### 2. Add New Habit
Allows users to create habits, set priorities, and choose categories such as Health, Mindfulness, Learning, Fitness, Productivity, and Sleep.

![Add Habit Screen](screenshots/add-habit.png)

### 3. Empty State
Displays a helpful message and an option to add the first habit when no habits are available.

![Empty State](screenshots/empty-state.png)

### 4. Habit Tracking
Users can mark habits as completed, view completion progress, and manage their daily activities.

![Habit Tracking Screen](screenshots/completed-habit.png)