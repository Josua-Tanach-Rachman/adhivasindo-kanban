import React, { useState, useEffect, useRef } from "react";
import {
  IonModal,
  IonContent,
  IonRow,
  IonCol,
  IonIcon,
  IonAvatar,
  IonCheckbox,
  IonSelect,
  IonSelectOption,
  IonItem,
  IonPopover,
  IonLabel,
  IonList,
  useIonToast,
  IonGrid,
} from "@ionic/react";
import {
  checkmarkOutline,
  closeOutline,
  imageOutline,
  pencilOutline,
  addOutline,
  trashOutline,
  chevronDownOutline,
} from "ionicons/icons";
import { Task, TaskLabel, TaskPriority, Subtask } from "../types";
import { useBoardStore } from "../store/useBoardStore";
import Separator from "./Separator";
import { AVAILABLE_USERS } from "../utils/constants";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialColumnId: string;
  taskToEdit?: Task | null;
}

const TaskModal: React.FC<Props> = ({
  isOpen,
  onClose,
  initialColumnId,
  taskToEdit,
}) => {
  const addTask = useBoardStore((state) => state.addTask);
  const updateTask = useBoardStore((state) => state.updateTask);
  const deleteTask = useBoardStore((state) => state.deleteTask);
  const columns = useBoardStore((state) => state.columns);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [label, setLabel] = useState<TaskLabel>("Undefined");
  const [columnId, setColumnId] = useState(initialColumnId);
  const [priority, setPriority] = useState<TaskPriority | "">("");
  const [coverImage, setCoverImage] = useState<string>("");

  const [checklist, setChecklist] = useState<Subtask[]>([]);
  const [newSubtaskTitle, setNewSubtaskTitle] = useState("");

  const [isEditingTitle, setIsEditingTitle] = useState(false);

  const [board, setBoard] = useState<string>("Northern Light");

  const [assigneeIds, setAssigneeIds] = useState<string[]>([]);

  const [isAddingSubtask, setIsAddingSubtask] = useState(false);

  const [isCompleted, setIsCompleted] = useState(false);

  const [isEditingDesc, setIsEditingDesc] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [uploadedFile, setUploadedFile] = useState<File | null>(null);

  const toggleAssignee = (userId: string) => {
    setAssigneeIds((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId],
    );
  };

  useEffect(() => {
    if (isOpen) {
      setIsEditingTitle(false);

      if (taskToEdit) {
        setTitle(taskToEdit.title);
        setDescription(taskToEdit.description);
        setDueDate(taskToEdit.dueDate);
        setLabel(taskToEdit.label);
        setColumnId(taskToEdit.columnId);
        setPriority(taskToEdit.priority || "");
        setCoverImage(taskToEdit.coverImage || "");
        setChecklist(taskToEdit.checklist || []);
        setBoard(taskToEdit.board || "Northern Light");
        setAssigneeIds(
          taskToEdit.assignees ? taskToEdit.assignees.map((a) => a.id) : [],
        );
        setIsCompleted(taskToEdit.isCompleted || false);
      } else {
        setTitle("");
        setDescription("");
        setDueDate("");
        setLabel("Undefined");
        setColumnId(initialColumnId);
        setPriority("");
        setCoverImage("");
        setChecklist([]);
        setBoard("Northern Light");
        setAssigneeIds([]);
        setIsCompleted(false);
      }
      setNewSubtaskTitle("");
    }
  }, [isOpen, initialColumnId, taskToEdit]);

  const completedChecklist = checklist
    ? checklist.filter((c) => c.isCompleted).length
    : 0;
  const totalChecklist = checklist ? checklist.length : 0;

  const progressPercent =
    totalChecklist === 0 ? 100 : (completedChecklist / totalChecklist) * 100;

  const handleAddSubtask = () => {
    if (!newSubtaskTitle.trim()) return;
    setChecklist([
      ...checklist,
      { id: `sub-${Date.now()}`, title: newSubtaskTitle, isCompleted: false },
    ]);
    setNewSubtaskTitle("");
  };

  const handleSave = () => {
    if (!title.trim()) {
      alert("Judul task tidak boleh kosong!");
      return;
    }

    const taskData = {
      title,
      description,
      dueDate,
      label,
      columnId,
      coverImage,
      checklist,
      board: board as any,
      priority: priority === "" ? undefined : (priority as TaskPriority),
      assignees: AVAILABLE_USERS.filter((u) =>
        assigneeIds.includes(u.id),
      ) as any,
      isCompleted,
    };

    if (taskToEdit) {
      updateTask(taskToEdit.id, taskData);
      presentToast({
        message: "Task successfully updated!",
        duration: 2000,
        position: "top",
        color: "success",
        icon: checkmarkOutline,
      });
    } else {
      addTask({
        ...taskData,
        id: `task-${Date.now()}`,
        attachments: [],
      });

      presentToast({
        message: "New task created!",
        duration: 2000,
        position: "top",
        color: "success",
        icon: checkmarkOutline,
      });
    }
    onClose();
  };

  const handleDelete = () => {
    if (
      taskToEdit &&
      window.confirm("Apakah kamu yakin ingin menghapus task ini?")
    ) {
      deleteTask(taskToEdit.id);
      presentToast({
        message: "Task deleted!",
        duration: 2000,
        position: "top",
        color: "danger",
        icon: trashOutline,
      });
      onClose();
    }
  };

  const [presentToast] = useIonToast();

  const handleBoxClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setUploadedFile(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      setUploadedFile(files[0]);
    }
  };

  const styles: { [key: string]: React.CSSProperties } = {
    sectionTitle: {
      fontSize: "18px",
      fontWeight: "bold",
      color: "#1f2937",
      marginBottom: "16px",
      display: "block",
    },
    label: {
      fontSize: "14px",
      fontWeight: "bold",
      color: "#4b5563",
      display: "block",
      marginBottom: "8px",
    },
    inputContainer: {
      backgroundColor: "#f3f4f6",
      borderRadius: "8px",
      padding: "10px 14px",
      display: "flex",
      alignItems: "center",
    },
    input: {
      border: "none",
      background: "transparent",
      outline: "none",
      width: "100%",
      fontSize: "14px",
      color: "#374151",
    },
    select: {
      border: "none",
      background: "transparent",
      outline: "none",
      width: "100%",
      fontSize: "14px",
      color: "#374151",
      appearance: "none",
    },
    buttonGhost: {
      padding: "8px 20px",
      borderRadius: "6px",
      color: "#4b5563",
      fontWeight: "bold",
      background: "#f3f4f6",
      border: "none",
      cursor: "pointer",
    },
    buttonSolid: {
      padding: "8px 24px",
      borderRadius: "6px",
      color: "white",
      fontWeight: "bold",
      backgroundColor: "#3b82f6",
      border: "none",
      cursor: "pointer",
    },
  };

  return (
    <IonModal
      isOpen={isOpen}
      onDidDismiss={onClose}
      style={{
        "--width": "600px",
        "--max-width": "95vw",
        "--height": "85vh",
        "--max-height": "95vh",
        "--border-radius": "12px",
      }}
    >
      <style>{`
        .custom-select {
          width: 100%;
          max-width: 100% !important;
        }
        
        .custom-select::part(icon) {
          position: absolute;
          right: 0px;
        }
        
        .custom-select::part(text) {
          flex: 1;
          text-align: left;
        }
      `}</style>

      <IonContent style={{ "--background": "#ffffff" }}>
        {/* Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            padding: "20px 32px",
            borderBottom: "1px solid #f3f4f6",
          }}
        >
          <button
            onClick={() => setIsCompleted(!isCompleted)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "6px",
              backgroundColor: isCompleted ? "#d1fae5" : "#f3f4f6",
              color: isCompleted ? "#16a34a" : "#374151",
              border: "none",
              padding: "6px 12px",
              borderRadius: "6px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.2s ease",
            }}
          >
            <IonIcon
              icon={checkmarkOutline}
              style={{
                fontSize: "16px",
                color: isCompleted ? "#16a34a" : "#374151",
              }}
            />
            {isCompleted ? "Completed" : "Mark Complete"}
          </button>
          <button
            onClick={onClose}
            style={{
              backgroundColor: "#f9fafb",
              border: "1px solid #e5e7eb",
              borderRadius: "6px",
              padding: "6px",
              display: "flex",
              cursor: "pointer",
            }}
          >
            <IonIcon
              icon={closeOutline}
              style={{ color: "#6b7280", fontSize: "18px" }}
            />
          </button>
        </div>

        <div style={{ padding: "32px" }}>
          {/* Image */}
          {coverImage ? (
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "200px",
                borderRadius: "12px",
                marginBottom: "8px",
                overflow: "hidden",
              }}
            >
              <img
                src={coverImage}
                alt="Cover"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCoverImage("");
                }}
                style={{
                  position: "absolute",
                  top: "12px",
                  right: "12px",
                  backgroundColor: "#ffffff",
                  color: "#ef4444",
                  border: "none",
                  padding: "6px 12px",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                }}
              >
                <IonIcon icon={trashOutline} style={{ fontSize: "16px" }} />
                Remove
              </button>
            </div>
          ) : (
            <div
              onClick={() => {
                const url = window.prompt("Masukkan URL Gambar Cover:");
                if (url) setCoverImage(url);
              }}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                width: "100%",
                height: "200px",
                backgroundColor: "#ffffff",
                border: "1px solid #e5e7eb",
                borderRadius: "12px",
                cursor: "pointer",
              }}
            >
              <IonIcon
                icon={imageOutline}
                style={{
                  fontSize: "48px",
                  color: "#9ca3af",
                }}
              />
              <span
                style={{
                  color: "#4f83ff",
                  fontWeight: "500",
                  fontSize: "14px",
                }}
              >
                Add Cover Image
              </span>
            </div>
          )}

          <Separator margin="20px 0" />

          {/* Form */}
          <div style={{ maxWidth: "100%", margin: "0 auto" }}>
            {/* Title */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "10px",
                minHeight: "40px",
                width: "100%",
              }}
            >
              {isEditingTitle ? (
                <input
                  autoFocus
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  onBlur={() => setIsEditingTitle(false)}
                  onKeyDown={(e) =>
                    e.key === "Enter" && setIsEditingTitle(false)
                  }
                  placeholder="Task Title"
                  style={{
                    fontSize: "22px",
                    fontWeight: "bold",
                    border: "none",
                    outline: "none",
                    color: "#1f2937",
                    backgroundColor: "transparent",
                    borderBottom: "2px solid #3b82f6",
                    width: "100%",
                    flex: 1,
                  }}
                />
              ) : (
                <>
                  <span
                    onClick={() => setIsEditingTitle(true)}
                    style={{
                      fontSize: "22px",
                      fontWeight: "bold",
                      color: title ? "#1f2937" : "#9ca3af",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      maxWidth: "90%",
                      cursor: "pointer",
                    }}
                  >
                    {title || "Untitled Task"}
                  </span>

                  <IonIcon
                    icon={pencilOutline}
                    style={{
                      color: "#1f2937",
                      fontSize: "20px",
                      cursor: "pointer",
                      padding: "4px",
                      flexShrink: 0,
                    }}
                    onClick={() => setIsEditingTitle(true)}
                  />
                </>
              )}
            </div>

            {/* Assignee */}
            <IonRow style={{ marginBottom: "16px" }}>
              <IonCol
                size="12"
                size-md="6"
                style={{ paddingBottom: "16px", paddingRight: "16px" }}
              >
                <span style={styles.label}>Assignee</span>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    height: "44px",
                  }}
                >
                  {/* Avatar */}
                  {(() => {
                    const selectedUsers = AVAILABLE_USERS.filter((u) =>
                      assigneeIds.includes(u.id),
                    );
                    const maxVisible = 3;
                    const visibleUsers = selectedUsers.slice(0, maxVisible);
                    const extraCount = selectedUsers.length - maxVisible;

                    return (
                      <>
                        {visibleUsers.map((user, index) => (
                          <IonAvatar
                            key={user.id}
                            style={{
                              width: "32px",
                              height: "32px",
                              marginLeft: index !== 0 ? "-8px" : "0",
                              border: "2px solid white",
                              zIndex: 10 - index,
                            }}
                          >
                            <img src={user.avatarUrl} alt={user.name} />
                          </IonAvatar>
                        ))}

                        {extraCount > 0 && (
                          <div
                            style={{
                              width: "32px",
                              height: "32px",
                              borderRadius: "50%",
                              backgroundColor: "#4f83ff",
                              color: "white",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontSize: "10px",
                              fontWeight: "bold",
                              marginLeft: "-8px",
                              border: "2px solid white",
                              zIndex: 5,
                            }}
                          >
                            +{extraCount}
                          </div>
                        )}
                      </>
                    );
                  })()}

                  <button
                    id="assignee-popover-trigger"
                    type="button"
                    style={{
                      width: "32px",
                      height: "32px",
                      borderRadius: "50%",
                      backgroundColor: "#f3f4f6",
                      border: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginLeft: "8px",
                      color: "#6b7280",
                      cursor: "pointer",
                    }}
                  >
                    <IonIcon icon={addOutline} />
                  </button>

                  {/* Popover Daftar Orang */}
                  <IonPopover
                    trigger="assignee-popover-trigger"
                    triggerAction="click"
                    style={{ "--width": "200px" }}
                  >
                    <IonContent style={{ "--background": "#ffffff" }}>
                      <IonList lines="none" style={{ padding: "4px 0" }}>
                        {AVAILABLE_USERS.map((user) => {
                          const isAssigned = assigneeIds.includes(user.id);
                          return (
                            <IonItem
                              button
                              key={user.id}
                              onClick={() => toggleAssignee(user.id)}
                              style={{ fontSize: "14px" }}
                            >
                              <IonAvatar
                                slot="start"
                                style={{
                                  width: "24px",
                                  height: "24px",
                                  marginRight: "8px",
                                }}
                              >
                                <img src={user.avatarUrl} alt={user.name} />
                              </IonAvatar>
                              <IonLabel
                                style={{
                                  color: isAssigned ? "#4f83ff" : "#374151",
                                  fontWeight: isAssigned ? "600" : "400",
                                }}
                              >
                                {user.name}
                              </IonLabel>
                              {isAssigned && (
                                <IonIcon
                                  icon={checkmarkOutline}
                                  slot="end"
                                  style={{ color: "#4f83ff", fontSize: "16px" }}
                                />
                              )}
                            </IonItem>
                          );
                        })}
                      </IonList>
                    </IonContent>
                  </IonPopover>
                </div>
              </IonCol>

              {/* Due Date */}
              <IonCol
                size="12"
                size-md="6"
                style={{ paddingBottom: "16px", paddingRight: "16px" }}
              >
                <span style={styles.label}>Due Date</span>
                <div style={{ ...styles.inputContainer, height: "44px" }}>
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    style={{
                      ...styles.input,
                      colorScheme: "light",
                      color: "#374151",
                    }}
                  />
                </div>
              </IonCol>
            </IonRow>

            {/* Board */}
            <IonRow style={{ marginBottom: "16px" }}>
              <IonCol
                size="12"
                size-md="6"
                style={{ paddingBottom: "16px", paddingRight: "16px" }}
              >
                <span style={styles.label}>Board</span>
                <IonItem
                  lines="none"
                  style={{
                    "--background": "#f3f4f6",
                    "--border-radius": "8px",
                    "--min-height": "44px",
                    "--padding-start": "14px",
                    "--inner-padding-end": "14px",
                  }}
                >
                  <IonSelect
                    className="custom-select"
                    value={board}
                    onIonChange={(e) => setBoard(e.detail.value)}
                    interface="popover"
                    toggleIcon={chevronDownOutline}
                    style={{
                      width: "100%",
                      fontSize: "14px",
                      color: "#374151",
                    }}
                  >
                    <IonSelectOption value="Northern Light">
                      Northern Light
                    </IonSelectOption>
                    <IonSelectOption value="Southern Light">
                      Southern Light
                    </IonSelectOption>
                  </IonSelect>
                </IonItem>
              </IonCol>

              {/* Column */}
              <IonCol
                size="12"
                size-md="6"
                style={{ paddingBottom: "16px", paddingRight: "16px" }}
              >
                <span style={styles.label}>Column</span>
                <IonItem
                  lines="none"
                  style={{
                    "--background": "#f3f4f6",
                    "--border-radius": "8px",
                    "--min-height": "44px",
                    "--padding-start": "14px",
                    "--inner-padding-end": "14px",
                  }}
                >
                  <IonSelect
                    className="custom-select"
                    value={columnId}
                    onIonChange={(e) => setColumnId(e.detail.value)}
                    interface="popover"
                    toggleIcon={chevronDownOutline}
                    style={{
                      width: "100%",
                      fontSize: "14px",
                      color: "#374151",
                    }}
                  >
                    {columns.map((col) => (
                      <IonSelectOption key={col.id} value={col.id}>
                        {col.title}
                      </IonSelectOption>
                    ))}
                  </IonSelect>
                </IonItem>
              </IonCol>
            </IonRow>

            {/* Label */}
            <IonRow style={{ marginBottom: "40px" }}>
              <IonCol
                size="12"
                size-md="6"
                style={{ paddingBottom: "16px", paddingRight: "16px" }}
              >
                <span style={styles.label}>Label</span>
                <IonItem
                  lines="none"
                  style={{
                    "--background": "#f3f4f6",
                    "--border-radius": "8px",
                    "--min-height": "44px",
                    "--padding-start": "14px",
                    "--inner-padding-end": "14px",
                  }}
                >
                  <IonSelect
                    className="custom-select"
                    value={label}
                    onIonChange={(e) => setLabel(e.detail.value as TaskLabel)}
                    interface="popover"
                    toggleIcon={chevronDownOutline}
                    style={{
                      width: "100%",
                      fontSize: "14px",
                      color: "#374151",
                    }}
                  >
                    <IonSelectOption value="Feature">Feature</IonSelectOption>
                    <IonSelectOption value="Bug">Bug</IonSelectOption>
                    <IonSelectOption value="Issue">Issue</IonSelectOption>
                    <IonSelectOption value="Undefined">
                      Undefined
                    </IonSelectOption>
                  </IonSelect>
                </IonItem>
              </IonCol>

              {/* Priority */}
              <IonCol
                size="12"
                size-md="6"
                style={{ paddingBottom: "16px", paddingRight: "16px" }}
              >
                <span style={styles.label}>Priority</span>
                <IonItem
                  lines="none"
                  style={{
                    "--background": "#f3f4f6",
                    "--border-radius": "8px",
                    "--min-height": "44px",
                    "--padding-start": "14px",
                    "--inner-padding-end": "14px",
                  }}
                >
                  <IonSelect
                    className="custom-select"
                    value={priority}
                    onIonChange={(e) => setPriority(e.detail.value)}
                    interface="popover"
                    toggleIcon={chevronDownOutline}
                    style={{
                      width: "100%",
                      fontSize: "14px",
                      color: "#374151",
                    }}
                  >
                    <IonSelectOption value="">None (Optional)</IonSelectOption>
                    <IonSelectOption value="Low">Low</IonSelectOption>
                    <IonSelectOption value="Medium">Medium</IonSelectOption>
                    <IonSelectOption value="High">High</IonSelectOption>
                  </IonSelect>
                </IonItem>
              </IonCol>
            </IonRow>

            <Separator />

            {/* Description */}
            <div style={{ marginBottom: "40px" }}>
              <span style={styles.sectionTitle}>Description</span>
              {isEditingDesc ? (
                <textarea
                  autoFocus
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  onBlur={() => setIsEditingDesc(false)}
                  placeholder="Add a more detailed description..."
                  style={{
                    width: "100%",
                    minHeight: "120px",
                    padding: "16px",
                    backgroundColor: "#ffffff",
                    border: "1px solid #4f83ff",
                    borderRadius: "8px",
                    color: "#374151",
                    fontSize: "14px",
                    outline: "none",
                    resize: "vertical",
                    fontFamily: "inherit",
                    boxSizing: "border-box",
                  }}
                />
              ) : (
                <div
                  onClick={() => setIsEditingDesc(true)}
                  style={{
                    width: "100%",
                    minHeight: "60px",
                    padding: "16px",
                    backgroundColor: "#f3f4f6",
                    borderRadius: "8px",
                    cursor: "pointer",
                    display: "flex",
                    gap: "12px",
                    color: description ? "#374151" : "#9ca3af",
                    fontSize: "14px",
                    boxSizing: "border-box",
                  }}
                >
                  <IonIcon
                    icon={pencilOutline}
                    style={{
                      fontSize: "16px",
                      marginTop: "2px",
                      color: "#6b7280",
                    }}
                  />

                  <span
                    style={{
                      whiteSpace: "pre-wrap",
                      lineHeight: "1.5",
                      wordBreak: "break-word",
                      overflowWrap: "break-word",
                      flex: 1,
                      overflow: "hidden",
                      height: "60px",
                    }}
                  >
                    {description || ""}
                  </span>
                </div>
              )}
            </div>

            <Separator />

            {/* Attachments */}
            <div style={{ marginBottom: "40px" }}>
              <span style={styles.sectionTitle}>Attachments</span>
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                style={{
                  backgroundColor: "#f3f4f6",
                  borderRadius: "8px",
                  padding: "24px",
                  textAlign: "center",
                  color: "#6b7280",
                  fontSize: "12px",
                }}
              >
                <input
                  type="file"
                  hidden
                  ref={fileInputRef}
                  onChange={handleFileChange}
                />
                <IonIcon
                  icon={imageOutline}
                  style={{
                    fontSize: "16px",
                    verticalAlign: "middle",
                    marginRight: "6px",
                  }}
                />
                Drag & Drop files here{" "}
                <span style={{ color: "#c4cad1", padding: "0 5px" }}> or </span>
                <span onClick={handleBoxClick} className="hover-underline">
                  browse from device
                </span>
              </div>
            </div>

            <Separator />

            {/* Check List */}
            <div style={{ marginBottom: "40px" }}>
              <span style={styles.sectionTitle}>Check List</span>
              <div
                style={{
                  fontSize: "12px",
                  color: "#6b7280",
                  marginBottom: "8px",
                }}
              >
                {completedChecklist}/{totalChecklist}
              </div>

              {/* Progress Bar */}
              <div
                style={{
                  height: "2px",
                  backgroundColor: "#e5e7eb",
                  marginBottom: "24px",
                  width: "100%",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${progressPercent}%`,
                    backgroundColor: "#3b82f6",
                    transition: "width 0.3s ease",
                  }}
                ></div>
              </div>

              {/* List Subtask */}
              {checklist.map((sub) => (
                <div
                  key={sub.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    marginBottom: "12px",
                  }}
                >
                  <IonCheckbox
                    checked={sub.isCompleted}
                    onIonChange={(e) => {
                      setChecklist(
                        checklist.map((c) =>
                          c.id === sub.id
                            ? { ...c, isCompleted: e.detail.checked }
                            : c,
                        ),
                      );
                    }}
                    style={{ marginRight: "12px", "--size": "18px" }}
                  />
                  <span
                    style={{
                      textDecoration: sub.isCompleted ? "line-through" : "none",
                      color: sub.isCompleted ? "#9ca3af" : "#374151",
                      fontSize: "14px",
                      flex: 1,
                    }}
                  >
                    {sub.title}
                  </span>
                  <IonIcon
                    icon={trashOutline}
                    color="danger"
                    style={{ cursor: "pointer" }}
                    onClick={() =>
                      setChecklist(checklist.filter((c) => c.id !== sub.id))
                    }
                  />
                </div>
              ))}

              <div style={{ marginTop: "16px" }}>
                {isAddingSubtask ? (
                  <div
                    style={{ display: "flex", gap: "8px", marginBottom: "8px" }}
                  >
                    <input
                      type="text"
                      autoFocus
                      value={newSubtaskTitle}
                      onChange={(e) => setNewSubtaskTitle(e.target.value)}
                      placeholder="What needs to be done?"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleAddSubtask();
                          setIsAddingSubtask(false);
                        } else if (e.key === "Escape") {
                          setIsAddingSubtask(false);
                          setNewSubtaskTitle("");
                        }
                      }}
                      onBlur={() => {
                        if (!newSubtaskTitle.trim()) {
                          setIsAddingSubtask(false);
                        }
                      }}
                      style={{
                        ...styles.input,
                        backgroundColor: "#ffffff",
                        padding: "12px",
                        border: "1px solid #4f83ff",
                        borderRadius: "6px",
                        flex: 1,
                      }}
                    />

                    {/* Add Button*/}
                    <button
                      onClick={() => {
                        if (newSubtaskTitle.trim()) handleAddSubtask();
                        setIsAddingSubtask(false);
                      }}
                      style={{
                        backgroundColor: "#4f83ff",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        padding: "0 16px",
                        cursor: "pointer",
                        fontWeight: "500",
                      }}
                    >
                      Add
                    </button>

                    {/* Cancel */}
                    <button
                      onClick={() => {
                        setIsAddingSubtask(false);
                        setNewSubtaskTitle("");
                      }}
                      style={{
                        backgroundColor: "transparent",
                        color: "#9ca3af",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "24px",
                        padding: "0 8px",
                      }}
                    >
                      <IonIcon icon={closeOutline} />
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setIsAddingSubtask(true)}
                    style={{
                      width: "100%",
                      backgroundColor: "#f3f4f6",
                      color: "#374151",
                      border: "none",
                      borderRadius: "6px",
                      padding: "12px",
                      fontWeight: "500",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "6px",
                    }}
                  >
                    <IonIcon icon={addOutline} style={{ fontSize: "18px" }} />
                    Add Subtask
                  </button>
                )}
              </div>
            </div>

            <Separator />

            {/* Activity */}
            <div style={{ marginBottom: "40px" }}>
              <span style={styles.sectionTitle}>Activity</span>
            </div>

            <Separator />

            {/* Footer */}
            <div style={{ marginTop: "40px", paddingTop: "20px" }}>
              <IonGrid className="ion-no-padding">
                <IonRow className="ion-justify-content-between">
                  <IonCol
                    size="12"
                    size-md="auto"
                    style={{ marginBottom: "12px" }}
                  >
                    {taskToEdit && (
                      <button
                        onClick={handleDelete}
                        style={{
                          ...styles.buttonGhost,
                          color: "#ef4444",
                          backgroundColor: "#fee2e2",
                          width: "100%",
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        Delete Task
                      </button>
                    )}
                  </IonCol>

                  <IonCol size="12" size-md="auto">
                    <div style={{ display: "flex", gap: "12px" }}>
                      <button
                        onClick={onClose}
                        style={{
                          ...styles.buttonGhost,
                          flex: 1,
                          display: "flex",
                          justifyContent: "center",
                        }}
                      >
                        Discard
                      </button>

                      <button
                        onClick={handleSave}
                        disabled={!title.trim()}
                        style={{
                          ...styles.buttonSolid,
                          flex: 1,
                          display: "flex",
                          justifyContent: "center",
                          backgroundColor: title.trim() ? "#3b82f6" : "#9ca3af",
                          cursor: title.trim() ? "pointer" : "not-allowed",
                          opacity: title.trim() ? 1 : 0.7,
                        }}
                      >
                        Save
                      </button>
                    </div>
                  </IonCol>
                </IonRow>
              </IonGrid>
            </div>
          </div>
        </div>
      </IonContent>
    </IonModal>
  );
};

export default TaskModal;
