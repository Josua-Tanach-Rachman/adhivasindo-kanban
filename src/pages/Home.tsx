import React, { useState } from "react";
import {
  IonContent,
  IonPage,
  IonIcon,
  IonAvatar,
  IonPopover,
} from "@ionic/react";
import {
  lockClosedOutline,
  chevronDownOutline,
  personAddOutline,
  funnelOutline,
  searchOutline,
  addOutline,
} from "ionicons/icons";
import {
  DndContext,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragStartEvent,
  DragOverlay,
  DragOverEvent,
  TouchSensor,
} from "@dnd-kit/core";
import { useBoardStore } from "../store/useBoardStore";
import BoardColumn from "../components/BoardColumn";
import TaskModal from "../components/TaskModal";
import { Task } from "../types";
import TaskCard from "../components/TaskCard";
import { AVAILABLE_USERS } from "../utils/constants";

const Home: React.FC = () => {
  const columns = useBoardStore((state) => state.columns);
  const tasks = useBoardStore((state) => state.tasks);
  const moveTask = useBoardStore((state) => state.moveTask);

  const [searchText, setSearchText] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeColumnId, setActiveColumnId] = useState("todo");
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const [activeId, setActiveId] = useState<string | null>(null);

  const [filterAssignee, setFilterAssignee] = useState("");
  const [filterLabel, setFilterLabel] = useState("");
  const [filterDueDate, setFilterDueDate] = useState("");
  const [filterPriority, setFilterPriority] = useState("");

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250,
        tolerance: 5,
      },
    }),
  );

  const filteredTasks = tasks.filter((task) => {
    const matchSearch =
      searchText === "" ||
      task.title?.toLowerCase().includes(searchText.toLowerCase()) ||
      task.assignees?.some((a) =>
        a.name.toLowerCase().includes(searchText.toLowerCase()),
      );

    const matchAssignee = filterAssignee
      ? task.assignees?.some((a) => a.id === filterAssignee)
      : true;

    const matchLabel = filterLabel ? task.label === filterLabel : true;
    const matchDueDate = filterDueDate ? task.dueDate === filterDueDate : true;

    const matchPriority = filterPriority
      ? task.priority === filterPriority
      : true;

    return (
      matchSearch &&
      matchAssignee &&
      matchLabel &&
      matchDueDate &&
      matchPriority
    );
  });

  const handleOpenModalForCreate = (columnId: string) => {
    setSelectedTask(null);
    setActiveColumnId(columnId);
    setIsModalOpen(true);
  };

  const handleOpenModalForEdit = (task: Task) => {
    setSelectedTask(task);
    setActiveColumnId(task.columnId);
    setIsModalOpen(true);
  };

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(String(event.active.id));
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    if (active.id !== over.id) {
      moveTask(String(active.id), String(over.id));
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    setActiveId(null);

    if (!over) return;
    if (active.id !== over.id) {
      moveTask(String(active.id), String(over.id));
    }
  };

  return (
    <IonPage>
      <IonContent scrollY={false} style={{ "--background": "#ffffff" }}>
        <div
          style={{ display: "flex", flexDirection: "column", height: "100%" }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "16px 24px",
              borderBottom: "1px solid #f3f4f6",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flex: "1 1 500px",
                gap: "24px",
                overflowX: "auto",
                scrollbarWidth: "none",
              }}
            >
              {/* Kiri */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  flexShrink: 0,
                }}
              >
                {/* Logo */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "18px",
                    color: "#374151",
                  }}
                >
                  <IonIcon
                    icon={lockClosedOutline}
                    style={{ fontSize: "16px" }}
                  />
                  <span>Adhivasindo</span>
                  <IonIcon
                    icon={chevronDownOutline}
                    style={{ fontSize: "16px" }}
                  />
                </div>

                {/* Avatar & Invite */}
                <div
                  style={{ display: "flex", alignItems: "center", gap: "16px" }}
                >
                  <div style={{ display: "flex", alignItems: "center" }}>
                    {[1, 2, 3, 4].map((num) => (
                      <IonAvatar
                        key={num}
                        style={{
                          width: "30px",
                          height: "30px",
                          marginLeft: num !== 1 ? "-10px" : "0",
                          border: "2px solid white",
                          zIndex: 10 - num,
                        }}
                      >
                        <img
                          src={`https://i.pravatar.cc/150?img=${num + 20}`}
                          alt="team"
                        />
                      </IonAvatar>
                    ))}
                    <div
                      style={{
                        width: "30px",
                        height: "30px",
                        borderRadius: "50%",
                        backgroundColor: "#4f83ff",
                        color: "white",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "12px",
                        fontWeight: "bold",
                        marginLeft: "-10px",
                        border: "2px solid white",
                        zIndex: 5,
                      }}
                    >
                      +2
                    </div>
                  </div>
                  <button
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      backgroundColor: "#f3f4f6",
                      border: "none",
                      padding: "8px 12px",
                      borderRadius: "6px",
                      color: "#374151",
                      fontWeight: "500",
                      cursor: "pointer",
                    }}
                  >
                    <IonIcon icon={personAddOutline} /> Invite
                  </button>
                </div>
              </div>

              {/* Kanan */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  flexShrink: 0,
                }}
              >
                {/* FIlter */}
                <button
                  id="filter-popover-trigger"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    background: "transparent",
                    border: "none",
                    color: "#374151",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                >
                  <IonIcon icon={funnelOutline} /> Filter
                </button>

                {/* Export Import */}
                <button
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    background: "transparent",
                    border: "none",
                    color: "#374151",
                    fontWeight: "500",
                    cursor: "pointer",
                  }}
                >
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
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="7 11 10 8 13 11" />
                    <line x1="10" y1="8" x2="10" y2="16" />
                    <polyline points="11 13 14 16 17 13" />
                    <line x1="14" y1="8" x2="14" y2="16" />
                  </svg>
                  Export / Import
                </button>
              </div>
            </div>

            {/* Searchbar */}
            <div style={{ flex: "1 1 250px", maxWidth: "100%" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: "#f3f4f6",
                  borderRadius: "8px",
                  padding: "8px 12px",
                  width: "100%",
                  boxSizing: "border-box",
                }}
              >
                <IonIcon
                  icon={searchOutline}
                  style={{
                    color: "#9ca3af",
                    fontSize: "18px",
                    marginRight: "8px",
                  }}
                />
                <input
                  type="text"
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  placeholder="Search Tasks"
                  style={{
                    border: "none",
                    background: "transparent",
                    outline: "none",
                    width: "100%",
                    fontSize: "14px",
                    color: "#374151",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Board */}
          <div
            style={{
              flex: "1",
              display: "flex",
              overflowX: "auto",
              overflowY: "auto",
              padding: "24px",
              gap: "24px",
              height: "100%",
              alignItems: "flex-start",
            }}
          >
            <DndContext
              sensors={sensors}
              collisionDetection={closestCorners}
              onDragStart={handleDragStart}
              onDragOver={handleDragOver}
              onDragEnd={handleDragEnd}
            >
              <div
                style={{
                  display: "flex",
                  padding: "24px",
                  alignItems: "flex-start",
                  boxSizing: "border-box",
                  width: "max-content",
                  minHeight: "100%",
                  gap: "16px",
                }}
              >
                {/* Kolom Kolom */}
                {columns.map((column) => {
                  const columnTasks = filteredTasks.filter(
                    (task) => task.columnId === column.id,
                  );

                  return (
                    <BoardColumn
                      key={column.id}
                      column={column}
                      tasks={columnTasks}
                      onAddClick={handleOpenModalForCreate}
                      onTaskClick={handleOpenModalForEdit}
                    />
                  );
                })}

                {/* Add Column */}
                <div
                  onClick={() => {
                    const title = window.prompt("Enter list title:");
                    if (title) useBoardStore.getState().addColumn(title);
                  }}
                  style={{
                    minWidth: "280px",
                    height: "60px",
                    backgroundColor: "#F6FAFD",
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    color: "#1f2937",
                    fontWeight: "500",
                    fontSize: "14px",
                    gap: "8px",
                    border: "1px solid #e4eaf3",
                    flexShrink: 0,
                    marginRight: "24px",
                  }}
                >
                  <IonIcon icon={addOutline} style={{ fontSize: "18px" }} />
                  Add new List
                </div>
              </div>
              <DragOverlay>
                {activeId
                  ? (() => {
                      const activeTask = tasks.find((t) => t.id === activeId);
                      if (!activeTask) return null;

                      return (
                        <div
                          style={{
                            cursor: "grabbing",
                            transform: "scale(1.04)",
                            boxShadow:
                              "0 20px 25px -5px rgba(0, 0, 0, 0.15), 0 10px 10px -5px rgba(0, 0, 0, 0.05)",
                            borderRadius: "12px",
                            width: "266px",
                          }}
                        >
                          <TaskCard task={activeTask} onClick={() => {}} />
                        </div>
                      );
                    })()
                  : null}
              </DragOverlay>
            </DndContext>
          </div>
        </div>
      </IonContent>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialColumnId={activeColumnId}
        taskToEdit={selectedTask}
      />

      <IonPopover
        trigger="filter-popover-trigger"
        triggerAction="click"
        alignment="end"
      >
        <IonContent>
          <div style={{ padding: "16px", width: "250px" }}>
            <div
              style={{
                fontSize: "14px",
                fontWeight: "bold",
                marginBottom: "16px",
                color: "#374151",
              }}
            >
              Filter Tasks
            </div>

            <div style={{ marginBottom: "12px" }}>
              <label
                style={{
                  fontSize: "12px",
                  color: "#6b7280",
                  display: "block",
                  marginBottom: "4px",
                }}
              >
                Assignee
              </label>
              <select
                value={filterAssignee}
                onChange={(e) => setFilterAssignee(e.target.value)}
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                  color: "#374151",
                  backgroundColor: "#fff",
                }}
              >
                <option value="">All Assignees</option>
                {AVAILABLE_USERS.map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ marginBottom: "12px" }}>
              <label
                style={{
                  fontSize: "12px",
                  color: "#6b7280",
                  display: "block",
                  marginBottom: "4px",
                }}
              >
                Label
              </label>
              <select
                value={filterLabel}
                onChange={(e) => setFilterLabel(e.target.value)}
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                  color: "#374151",
                  backgroundColor: "#fff",
                }}
              >
                <option value="">All Labels</option>
                <option value="Feature">Feature</option>
                <option value="Bug">Bug</option>
                <option value="Issue">Issue</option>
                <option value="Undefined">Undefined</option>
              </select>
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  fontSize: "12px",
                  color: "#6b7280",
                  display: "block",
                  marginBottom: "4px",
                }}
              >
                Due Date
              </label>
              <input
                type="date"
                value={filterDueDate}
                onChange={(e) => setFilterDueDate(e.target.value)}
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                  color: "#374151",
                  backgroundColor: "#fff",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  fontSize: "12px",
                  color: "#6b7280",
                  display: "block",
                  marginBottom: "4px",
                }}
              >
                Priority
              </label>
              <select
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
                style={{
                  width: "100%",
                  padding: "8px",
                  borderRadius: "6px",
                  border: "1px solid #d1d5db",
                  color: "#374151",
                  backgroundColor: "#fff",
                }}
              >
                <option value="">All Priorities</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <button
              onClick={() => {
                setFilterAssignee("");
                setFilterLabel("");
                setFilterDueDate("");
                setFilterPriority("");
              }}
              style={{
                width: "100%",
                padding: "8px",
                backgroundColor: "#fee2e2",
                color: "#ef4444",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Clear Filters
            </button>
          </div>
        </IonContent>
      </IonPopover>
    </IonPage>
  );
};

export default Home;
