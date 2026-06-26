# Task Manager — Pritech Technical Task

A simple React Native mobile app for managing personal tasks. Built with **Expo SDK 54**, **TypeScript**, and **Expo Router**.

## What it does

- View an **overview** of your tasks on the Home screen (counts by status + progress bar)
- Browse all tasks on the **All Tasks** screen
- **Add** new tasks with title, description, status, and created date
- **Expand** a task card to see details and actions
- **Mark** tasks as completed or pending
- **Delete** a single task or multiple selected tasks
- **Search** tasks by title and **filter** by status (All / Pending / Completed)
- **Share** selected tasks as plain text
- Persist tasks **locally** on the device with AsyncStorage
- Seed **sample tasks** from a public API on first launch, then everything is local.

## Tech stack

| Layer | Choice |
|-------|--------|
| Framework | React Native 0.81 + Expo ~54 |
| Language | TypeScript |
| Navigation | Expo Router (tab navigation) |
| Storage | `@react-native-async-storage/async-storage` |
| API | [JSONPlaceholder](https://jsonplaceholder.typicode.com/todos?_limit=5) (initial seed only) |

## Requirements

- [Node.js](https://nodejs.org/) 20.19+ (only if running from source)
- [npm](https://www.npmjs.com/) (only if running from source)
- **Option A:** [Expo Go](https://expo.dev/go) on your phone (**SDK 54**), or an Android/iOS simulator
- **Option B:** An **Android phone** to install the standalone APK (see below)

## Install on Android (APK)

You can run the app **without Expo Go** by installing a pre-built Android APK from Expo.

1. Open the build page:  
   [Download Android build — Pritech Technical Task](https://expo.dev/accounts/liridonberkollis-team/projects/pritech-technical-task/builds/5d9dbfa1-7792-402a-bd1d-30cb48503723)
2. On the build details page, download the **`.apk`** file (Android installable).
3. Transfer the APK to your Android phone (or download directly on the device).
4. Install the app. If prompted, allow installation from unknown sources for your browser or file manager.
5. Open **Task Manager** from your home screen.

The APK is a standalone build of this project — no dev server or Expo Go required. Task data is stored locally on the device, same as when running through Expo Go.

## Setup & run locally

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd pritech-technical-task
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

   To clear the Metro cache (useful if the bundler behaves oddly):

   ```bash
   npx expo start -c
   ```

4. **Open the app**

   - **Phone:** Scan the QR code with Expo Go app (be sure to have the same Wi‑Fi as your computer)
   - **Android emulator:** Press `a` in the terminal, or run `npm run android`
   - **iOS simulator (macOS):** Press `i` in the terminal, or run `npm run ios`
   - **Web:** Press `w` in the terminal, or run `npm run web`

> **Note:** This project targets **Expo SDK 54**. Use a matching version of Expo Go on your device.

## How to use the app

### Tabs

| Tab | Screen | Purpose |
|-----|--------|---------|
| Home | Overview | Task counts, progress bar, empty state when no tasks |
| Add Task | Form | Create a task (title & description required) |
| All Tasks | List | Search, filter, expand, delete, multi-select, share |

### Task list actions

- **Tap** a card to expand/collapse details (title, description, date, status)
- **Long-press** a card to enter selection mode (checkboxes appear)
- Use **Select All** to select filtered tasks, then **Delete** or **Share**
- Tap **Cancel** to exit selection mode

### Validation

On Add Task, **title** and **description** cannot be blank. Errors appear inline under the field.

## Sample API data

On the **first app launch** (empty storage), the app fetches 5 todos from JSONPlaceholder and saves them locally. After that:

- All tasks are read/written from **AsyncStorage**
- The API is **not** called again (a `sampleTasksSeeded` flag prevents re-fetching)

To get fresh sample data for a demo, clear the app’s storage:

- **Standalone APK (Android):** Settings → Apps → Task Manager → Storage → Clear storage
- **Expo Go (Android):** App info → Clear storage
- **Expo Go (iOS):** Delete and reinstall Expo Go, or erase app data
- Then reopen the app

## Project structure

```
src/
├── app/
│   ├── _layout.tsx           # Root layout, seeds sample tasks on startup
│   └── (tabs)/
│       ├── _layout.tsx       # Tab navigation
│       ├── index.tsx         # Home / overview
│       ├── add-task.tsx      # Create task form
│       └── all-tasks.tsx     # Task list, search, filter, selection
├── components/
│   ├── DateComponent.tsx
│   ├── MicroGridComponent.tsx
│   ├── MicroTaskStatusCard.tsx
│   ├── TaskProgressCard.tsx
│   ├── TaskStatusSummaryCard.tsx
│   └── TaskStatusSummaryGrid.tsx
├── storage/
│   └── tasks.ts              # Task type, AsyncStorage CRUD, API seeding
├── styles/
│   └── global.ts             # Colors and shared styles
└── utils/
    └── taskFormatters.ts     # Date formatting, share text helpers
```

## Task model

Each task has:

| Field | Description |
|-------|-------------|
| `title` | Task title |
| `description` | Short description |
| `status` | `PENDING` or `COMPLETED` |
| `date` | Created date |

## What was implemented

### Required

- Task list screen with expandable task details
- Add new task
- Mark task completed / not completed
- Delete task(s)
- Basic input validation
- Clean, simple UI
- Handle Empty states
- Fetch data from a public API (JSONPlaceholder seed)

### Bonus

- Search tasks by title
- Filter tasks by status
- Local storage (AsyncStorage)
- Tab navigation between screens

### Additional polish

- Home overview with status summary cards and progress bar
- Empty states on Home and All Tasks
- Multi-select delete (long-press + Select All)
- Delete only filterd tasks
- Share selected tasks as formatted text
- Shared global styles and formatter utilities

## Screenshots / recording

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start Expo dev server |
| `npm run android` | Start and open on Android |
| `npm run ios` | Start and open on iOS simulator |
| `npm run web` | Start and open in browser |
| `npm run lint` | Run ESLint (requires setup via `npx expo lint`) |

## License

See [LICENSE](LICENSE).
