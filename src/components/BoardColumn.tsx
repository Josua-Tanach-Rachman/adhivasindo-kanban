import React, { useState } from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  IonIcon,
  IonPopover,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
} from "@ionic/react";
import { ellipsisVertical, trashOutline } from "ionicons/icons";
import { Column, Task } from "../types";
import TaskCard from "./TaskCard";
import { useBoardStore } from "../store/useBoardStore";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

interface Props {
  column: Column;
  tasks: Task[];
  onAddClick: (columnId: string) => void;
  onTaskClick: (task: Task) => void;
}

const BoardColumn: React.FC<Props> = ({
  column,
  tasks,
  onAddClick,
  onTaskClick,
}) => {
  const { setNodeRef } = useDroppable({ id: column.id });
  const deleteColumn = useBoardStore((state) => state.deleteColumn);

  const [isCollapsed, setIsCollapsed] = useState(false);

  const handleDeleteColumnAction = () => {
    const confirmDelete = window.confirm(
      `Apakah kamu yakin ingin menghapus kolom "${column.title}" beserta seluruh task di dalamnya?`,
    );
    if (confirmDelete) {
      deleteColumn(column.id);
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={{
        position: "relative",
        minWidth: isCollapsed ? "60px" : "300px",
        maxWidth: isCollapsed ? "60px" : "300px",
        marginRight: "24px",
        display: "flex",
        flexDirection: "column",
        backgroundColor: isCollapsed ? "#f3f4f6" : "transparent",
        borderRadius: "12px",
        transition:
          "min-width 0.3s ease, max-width 0.3s ease, background-color 0.3s ease",
        alignItems: isCollapsed ? "center" : "stretch",
        padding: isCollapsed ? "16px 0" : "0",
      }}
    >
      {/* Kolom */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: isCollapsed ? "0" : "20px",
          width: "100%",
        }}
      >
        {/* Judul */}
        {!isCollapsed && (
          <h3
            style={{
              fontSize: "18px",
              fontWeight: "bold",
              margin: 0,
              color: "#1f2937",
            }}
          >
            {column.title}
          </h3>
        )}
        {!isCollapsed && (
          <>
            <button
              onClick={() => onAddClick(column.id)}
              style={{
                marginLeft: "10px",
                backgroundColor: "#eef2ff",
                color: "#4f83ff",
                border: "none",
                borderRadius: "6px",
                width: "28px",
                height: "28px",
                fontSize: "20px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              +
            </button>

            <IonIcon
              id={`kebab-trigger-${column.id}`}
              icon={ellipsisVertical}
              style={{
                marginLeft: "10px",
                color: "#9ca3af",
                cursor: "pointer",
                fontSize: "18px",
                padding: "4px",
              }}
            />

            <IonPopover
              trigger={`kebab-trigger-${column.id}`}
              triggerAction="click"
              dismissOnSelect={true}
              style={{ "--width": "150px" }}
            >
              <IonContent style={{ "--background": "#ffffff" }}>
                <IonList lines="none" style={{ padding: "4px 0" }}>
                  <IonItem
                    button
                    onClick={handleDeleteColumnAction}
                    style={{
                      "--color": "#ef4444",
                      fontSize: "14px",
                      fontWeight: "500",
                    }}
                  >
                    <IonIcon
                      icon={trashOutline}
                      slot="start"
                      style={{ fontSize: "16px", marginRight: "8px" }}
                    />
                    <IonLabel>Delete List</IonLabel>
                  </IonItem>
                </IonList>
              </IonContent>
            </IonPopover>
          </>
        )}

        <div
          onClick={() => setIsCollapsed(!isCollapsed)}
          style={{
            position: isCollapsed ? "absolute" : "static",
            top: isCollapsed ? "16px" : "auto",
            right: isCollapsed ? "16px" : "auto",
            marginLeft: isCollapsed ? "0" : "auto",
            cursor: "pointer",
            padding: "4px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#9ca3af",
          }}
        >
          {isCollapsed ? (
            // Expand
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 3 21 3 21 9" />
              <polyline points="9 21 3 21 3 15" />
              <line x1="21" y1="3" x2="14" y2="10" />
              <line x1="3" y1="21" x2="10" y2="14" />
            </svg>
          ) : (
            // Collapse
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="4 14 10 14 10 20" />
              <polyline points="20 10 14 10 14 4" />
              <line x1="14" y1="10" x2="21" y2="3" />
              <line x1="3" y1="21" x2="10" y2="14" />
            </svg>
          )}
        </div>
      </div>

      {/* Judul Vertikal */}
      {isCollapsed && (
        <div
          style={{
            writingMode: "vertical-rl",
            textOrientation: "mixed",
            fontSize: "16px",
            fontWeight: "bold",
            color: "#6b7280",
            letterSpacing: "2px",
            marginTop: "48px",
            height: "100%",
            display: "flex",
            alignItems: "center",
          }}
        >
          {column.title.toUpperCase()}
        </div>
      )}

      {/* Card */}
      {!isCollapsed && (
        <SortableContext
          items={tasks.map((task) => task.id)}
          strategy={verticalListSortingStrategy}
        >
          <div style={{ minHeight: "500px" }}>
            {tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onClick={() => onTaskClick(task)}
              />
            ))}
          </div>
        </SortableContext>
      )}
    </div>
  );
};

export default BoardColumn;
