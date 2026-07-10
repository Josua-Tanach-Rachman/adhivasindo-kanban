# Adhivasindo TaskFlow

A modern, responsive, and fully interactive Kanban Board application built with React, Ionic Framework, and Zustand. Designed to streamline task management with an intuitive Drag-and-Drop interface and rich task details.

## Key Features

- **Drag and Drop Interface:** Smoothly move tasks between columns using `@dnd-kit/core`, fully optimized for both desktop mouse and mobile touch sensors.
- **Smart Filtering & Search:** Find specific tasks instantly using the global search bar, or apply complex filters based on Assignee, Label, Due Date, and Priority.
- **Rich Task Modal:**
  - Inline editing for Titles and Descriptions.
  - Interactive Subtasks checklist with a dynamic, real-time progress bar.
  - Cover image attachments and customizable priority labels.
- **Collapsible Columns:** Minimize columns to save screen space, complete with vertical text orientation.
- **Responsive Design:** A fully fluid UI that adapts perfectly from large desktop monitors down to mobile screens.
- **Local Persistence:** Your board data is securely saved in your browser's LocalStorage using Zustand persist middleware.

## Tech Stack

- **Frontend:** React 18, TypeScript
- **UI Component Library:** Ionic React (`@ionic/react`)
- **State Management:** Zustand
- **Drag & Drop:** dnd-kit (`@dnd-kit/core`, `@dnd-kit/sortable`)
- **Icons:** Ionicons

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine.

### Prerequisites

Make sure you have Node.js and npm installed.

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Josua-Tanach-Rachman/adhivasindo-kanban.git

   ```

2. Navigate into the project directory:

   ```bash
   cd adhivasindo-kanban

   ```

3. Install the dependencies:

   ```bash
   npm install

   ```

4. Start the development server:
   ```bash
   npm run dev
   # OR if using Ionic CLI
   ionic serve
   ```

## Application Flow

1. Create a List: Add new columns to categorize your workflow (e.g., To Do, Doing, Review, Done).

2. Add Tasks: Create cards within columns and assign labels, priorities, and deadlines.

3. Manage Subtasks: Break down complex tasks into checklists and watch the progress bar fill up.

4. Organize: Drag and drop cards across the board to update their status visually.
