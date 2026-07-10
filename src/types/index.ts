// src/types/index.ts

export interface Subtask {
  id: string;
  title: string;
  isCompleted: boolean;
}

export interface Assignee {
  id: string;
  name: string;
  avatarUrl: string;
}

export type TaskLabel = "Feature" | "Bug" | "Issue" | "Undefined";
export type TaskPriority = "Low" | "Medium" | "High";
export type BoardName = "Northern Light" | "Southern Light";

export interface Task {
  id: string;
  title: string;
  description: string;
  assignees: Assignee[];
  dueDate: string;
  label: TaskLabel;
  priority?: TaskPriority;
  checklist: Subtask[];
  attachments: string[];
  columnId: string;
  coverImage?: string;
  board?: BoardName;
  isCompleted: boolean;
}

export interface Column {
  id: string;
  title: string;
}
