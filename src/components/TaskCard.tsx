import React from "react";
import { IonCard, IonAvatar, IonIcon } from "@ionic/react";
import {
  checkboxOutline,
  chatbubbleOutline,
  stopwatchOutline,
} from "ionicons/icons";
import { Task } from "../types";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Props {
  task: Task;
  onClick: () => void;
}

const TaskCard: React.FC<Props> = ({ task, onClick }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.3 : 1,
    cursor: "grab",
    backgroundColor: "#EAF2F5",
    padding: "16px",
    borderRadius: "12px",
    marginBottom: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
    border: "1px solid #f3f4f6",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column" as const,
    touchAction: "none",
  };

  const completedChecklist = task.checklist
    ? task.checklist.filter((c) => c.isCompleted).length
    : 0;
  const totalChecklist = task.checklist ? task.checklist.length : 0;

  const getLabelStyle = (label: string) => {
    switch (label) {
      case "Feature":
        return { bg: "#D2E2F3", text: "#587BB2" };
      case "Bug":
        return { bg: "#E5D3DC", text: "#95223C" };
      case "Issue":
        return { bg: "#F0E1D8", text: "#A98267" };
      default:
        return { bg: "#f4f5f8", text: "#666666" };
    }
  };
  const labelStyle = getLabelStyle(task.label);

  const progressPercent =
    totalChecklist > 0 ? (completedChecklist / totalChecklist) * 100 : 0;

  const progressBarColor = progressPercent === 100 ? "#01A16C" : "#3E82F0";

  return (
    <IonCard
      ref={setNodeRef}
      style={{
        ...style,
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
        margin: "0 0 16px 0",
        backgroundColor: "#EAF2F5",
        cursor: "grab",
      }}
      {...listeners}
      {...attributes}
      onClick={onClick}
    >
      <div ref={setNodeRef} {...attributes} {...listeners} onClick={onClick}>
        {/* Gambar */}
        {task.coverImage && (
          <div
            style={{
              width: "100%",
              height: "250px",
              backgroundColor: "#f3f4f6",
            }}
          >
            <img
              src={task.coverImage}
              alt="Cover"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: "6px",
              }}
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
        )}

        <div style={{ padding: "16px" }}>
          {/* Label */}
          <span
            style={{
              backgroundColor: labelStyle.bg,
              color: labelStyle.text,
              border: `0.2px solid ${labelStyle.text}`,
              padding: "4px 10px",
              borderRadius: "12px",
              fontSize: "11px",
              fontWeight: "bold",
              marginBottom: "12px",
            }}
          >
            {task.label}
          </span>

          {/* Garis Progress */}
          {task.checklist && task.checklist.length > 0 && (
            <div
              style={{
                height: "4px",
                backgroundColor: "#c3d4ff",
                marginTop: "12px",
                marginBottom: "12px",
                borderRadius: "2px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${progressPercent}%`,
                  backgroundColor: progressBarColor,
                  transition: "width 0.3s ease",
                }}
              ></div>
            </div>
          )}

          {/* Judul */}
          <div
            style={{
              fontSize: "14px",
              fontWeight: "500",
              color: "#333",
              marginTop: "12px",
              marginBottom: "16px",
              lineHeight: "1.4",
            }}
          >
            {task.title}
          </div>

          {/* Footer */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "12px",
                color: "#9ca3af",
                fontSize: "12px",
                alignItems: "center",
              }}
            >
              {/* Due Date */}
              {task.dueDate && (
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    backgroundColor: "#B9DCE7",
                    color: "#23758A",
                    padding: "4px 8px",
                    borderRadius: "6px",
                    fontWeight: "bold",
                  }}
                >
                  <IonIcon icon={stopwatchOutline} />{" "}
                  {new Date(task.dueDate).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                  })}
                </span>
              )}

              {/* Checklist */}
              {totalChecklist > 0 && (
                <span
                  style={{ display: "flex", alignItems: "center", gap: "4px" }}
                >
                  <IonIcon icon={checkboxOutline} /> {completedChecklist}/
                  {totalChecklist}
                </span>
              )}

              {/* Attachments */}
              {task.attachments && task.attachments.length > 0 && (
                <span
                  style={{ display: "flex", alignItems: "center", gap: "4px" }}
                >
                  <IonIcon icon={chatbubbleOutline} /> {task.attachments.length}
                </span>
              )}
            </div>

            {/* Avatar */}
            <div style={{ display: "flex" }}>
              {task.assignees?.map((user, index) => (
                <IonAvatar
                  key={user.id}
                  style={{
                    width: "24px",
                    height: "24px",
                    marginLeft: index !== 0 ? "-8px" : "0",
                    border: "2px solid white",
                    zIndex: 10 - index,
                  }}
                >
                  <img src={user.avatarUrl} alt={user.name} />
                </IonAvatar>
              ))}
            </div>
          </div>
        </div>
      </div>
    </IonCard>
  );
};

export default TaskCard;
