// src/store/useBoardStore.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Task, Column } from "../types";

interface BoardState {
  columns: Column[];
  tasks: Task[];
  addColumn: (title: string) => void;
  moveTask: (taskId: string, newColumnId: string) => void;
  addTask: (newTask: Task) => void;
  updateTask: (taskId: string, updatedTask: Partial<Task>) => void;
  deleteTask: (taskId: string) => void;
  deleteColumn: (columnId: string) => void;
}

export const useBoardStore = create<BoardState>()(
  persist(
    (set) => ({
      columns: [
        { id: "todo", title: "To Do" },
        { id: "doing", title: "Doing" },
        { id: "review", title: "Review" },
        { id: "done", title: "Done" },
        { id: "rework", title: "Rework" },
      ],
      tasks: [],

      moveTask: (activeId: string, overId: string) => {
        set((state) => {
          const activeIndexFlat = state.tasks.findIndex(
            (t) => t.id === activeId,
          );
          if (activeIndexFlat === -1) return state;

          const activeTask = { ...state.tasks[activeIndexFlat] };
          let newTasks = state.tasks.filter((t) => t.id !== activeId);

          const isOverColumn = state.columns.some((col) => col.id === overId);

          if (isOverColumn) {
            activeTask.columnId = overId;
            newTasks.push(activeTask);
            return { tasks: newTasks };
          }

          const overIndexFlat = newTasks.findIndex((t) => t.id === overId);
          if (overIndexFlat === -1) return state;

          const overTask = newTasks[overIndexFlat];
          const targetColumnId = overTask.columnId;

          const isSameColumn =
            state.tasks[activeIndexFlat].columnId === targetColumnId;

          activeTask.columnId = targetColumnId;

          if (isSameColumn) {
            const oldColumnTasks = state.tasks.filter(
              (t) => t.columnId === targetColumnId,
            );
            const oldIndexInCol = oldColumnTasks.findIndex(
              (t) => t.id === activeId,
            );
            const newIndexInCol = oldColumnTasks.findIndex(
              (t) => t.id === overId,
            );

            const insertModifier = oldIndexInCol < newIndexInCol ? 1 : 0;

            newTasks.splice(overIndexFlat + insertModifier, 0, activeTask);
          } else {
            newTasks.splice(overIndexFlat, 0, activeTask);
          }

          return { tasks: newTasks };
        });
      },

      addTask: (newTask) =>
        set((state) => ({
          tasks: [...state.tasks, newTask],
        })),

      updateTask: (taskId, updatedTask) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === taskId ? { ...task, ...updatedTask } : task,
          ),
        })),

      deleteTask: (taskId) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== taskId),
        })),

      addColumn: (title: string) => {
        const newColumn = {
          id: `col-${Date.now()}`,
          title: title,
        };
        set((state) => ({
          columns: [...state.columns, newColumn],
        }));
      },

      deleteColumn: (columnId: string) => {
        set((state) => ({
          columns: state.columns.filter((col) => col.id !== columnId),
          tasks: state.tasks.filter((task) => task.columnId !== columnId),
        }));
      },
    }),
    {
      name: "kanban-storage",
    },
  ),
);
