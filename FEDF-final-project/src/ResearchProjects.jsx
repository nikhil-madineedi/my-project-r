import React, { useEffect, useState, useRef } from "react";

const ResearchProjects = ({ onHomeClick, onLogout, onSettingsClick }) => {
  const [projects, setProjects] = useState([]);
  const [query, setQuery] = useState("");

  const [mode, setMode] = useState("list");
  const [editingProjectId, setEditingProjectId] = useState(null);

  const [title, setTitle] = useState("");
  const [rtype, setRtype] = useState("");
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("in progress");

  const [attachment, setAttachment] = useState(null);
  const fileInputRef = useRef(null);

  const [toast, setToast] = useState({ show: false, message: "" });

  useEffect(() => {
    const existing = JSON.parse(localStorage.getItem("projects") || "[]");

    if (existing.length === 0) {
      const sampleProjects = [
        {
          id: 1,
          title: "AI-Based Research Assistant",
          type: "Machine Learning",
          start: "2025-01-10",
          end: "2025-12-20",
          description:
            "Building an AI assistant that summarizes academic papers and generates insights.",
          status: "in progress",
          issues: 2,
          attachmentName: null,
        },
        {
          id: 2,
          title: "Climate Change Impact Study",
          type: "Environmental Science",
          start: "2023-01-01",
          end: "2024-06-30",
          description:
            "Analyzing temperature and rainfall data to identify long-term environmental patterns.",
          status: "completed",
          issues: 0,
          attachmentName: null,
        },
        {
          id: 3,
          title: "Blockchain-Enabled Record System",
          type: "FinTech",
          start: "2024-03-15",
          end: "2025-03-15",
          description:
            "Developing a decentralized academic record-keeping system using blockchain.",
          status: "in review",
          issues: 1,
          attachmentName: null,
        },
      ];
      localStorage.setItem("projects", JSON.stringify(sampleProjects));
      setProjects(sampleProjects);
    } else {
      setProjects(existing);
    }
  }, []);

  useEffect(() => {
    if (toast.show) {
      const t = setTimeout(() => setToast({ show: false, message: "" }), 3000);
      return () => clearTimeout(t);
    }
  }, [toast.show]);

  useEffect(() => {
    return () => {
      if (attachment && attachment.url) URL.revokeObjectURL(attachment.url);
    };
  }, [attachment]);

  const saveProjects = (list) => {
    setProjects(list);
    localStorage.setItem("projects", JSON.stringify(list));
  };

  const clearForm = () => {
    setTitle("");
    setRtype("");
    setStart("");
    setEnd("");
    setDescription("");
    setStatus("in progress");
    if (attachment && attachment.url) URL.revokeObjectURL(attachment.url);
    setAttachment(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const goToList = () => {
    clearForm();
    setEditingProjectId(null);
    setMode("list");
  };

  const openCreateMode = () => {
    clearForm();
    setEditingProjectId(null);
    setMode("create");
  };

  const openEditMode = (project) => {
    setTitle(project.title || "");
    setRtype(project.type || "");
    setStart(project.start || "");
    setEnd(project.end || "");
    setDescription(project.description || "");
    setStatus(project.status || "in progress");
    if (attachment && attachment.url) URL.revokeObjectURL(attachment.url);
    setAttachment(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    setEditingProjectId(project.id);
    setMode("edit");
  };

  const handleDeleteProject = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this project?");
    if (!confirmDelete) return;

    const updated = projects.filter((p) => p.id !== id);
    saveProjects(updated);

    if (mode === "edit" && editingProjectId === id) {
      goToList();
    }

    setToast({ show: true, message: "Project deleted" });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!title || !rtype || !start || !end) {
      alert("Please fill all required fields (title, type, start, end).");
      return;
    }

    let attachmentName = null;
    if (attachment && attachment.file) {
      attachmentName = attachment.file.name;
    }

    if (mode === "create") {
      const newProj = {
        id: Date.now(),
        title,
        type: rtype,
        start,
        end,
        description,
        status,
        issues: 0,
        attachmentName,
      };
      const existing = [...projects];
      existing.unshift(newProj);
      saveProjects(existing);
      setToast({ show: true, message: "Project created successfully" });
      goToList();
    } else if (mode === "edit" && editingProjectId != null) {
      const updated = projects.map((p) =>
        p.id === editingProjectId
          ? {
              ...p,
              title,
              type: rtype,
              start,
              end,
              description,
              status,
              attachmentName: attachmentName ?? p.attachmentName,
            }
          : p
      );
      saveProjects(updated);
      setToast({ show: true, message: "Project updated successfully" });
      goToList();
    }
  };

  const handleFormDeleteButton = () => {
    if (mode === "edit" && editingProjectId != null) {
      handleDeleteProject(editingProjectId);
    } else {
      clearForm();
      setToast({ show: true, message: "Draft cleared" });
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (attachment && attachment.url) URL.revokeObjectURL(attachment.url);
    const url = URL.createObjectURL(file);
    setAttachment({ file, url });
  };

  const triggerFileSelect = () => {
    if (fileInputRef.current) fileInputRef.current.click();
  };

  const removeAttachment = () => {
    if (attachment && attachment.url) URL.revokeObjectURL(attachment.url);
    setAttachment(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleProfileClick = () => {
    if (onSettingsClick) onSettingsClick();
  };
  const handleProfileKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleProfileClick();
    }
  };

  const filtered = projects.filter((p) => {
    const q = query.toLowerCase();
    return (
      (p.title || "").toLowerCase().includes(q) ||
      (p.type || "").toLowerCase().includes(q)
    );
  });

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.left}>
          <span role="img" aria-label="bolt" style={styles.logoIcon}>
            ⚡
          </span>
          <div style={styles.brand}>
            <div style={styles.brandTitle}>synergy dashboard</div>
          </div>
        </div>

        <div style={styles.right}>
          <div
            style={styles.profile}
            onClick={handleProfileClick}
            onKeyDown={handleProfileKeyDown}
            role={onSettingsClick ? "button" : undefined}
            tabIndex={onSettingsClick ? 0 : undefined}
            title={onSettingsClick ? "Open settings" : undefined}
            aria-label="Profile - open settings"
          >
            <div style={styles.avatar}>G</div>
            <div style={styles.profileText}>
              <div style={styles.profileName}>Guest user</div>
              <div style={styles.profileSubtitle}>KL University</div>
            </div>
          </div>

          <div style={styles.actionPills}>
            <button
              onClick={onHomeClick}
              style={{ ...styles.pill, ...styles.homePill }}
            >
              home
            </button>
            <button
              onClick={onLogout}
              style={{ ...styles.pill, ...styles.logoutPill }}
            >
              logout
            </button>
          </div>
        </div>
      </header>

      <main style={styles.main}>
        {mode === "list" && (
          <>
            <div style={styles.topSection}>
              <h1 style={styles.pageTitle}>research / projects</h1>
              <div style={styles.searchBar}>
                <input
                  type="text"
                  placeholder="search projects..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  style={styles.searchInput}
                />
                <button
                  onClick={openCreateMode}
                  style={styles.newResearchButton}
                >
                  ➕ New Research
                </button>
              </div>
            </div>

            <div style={styles.projectsGrid}>
              {filtered.length === 0 ? (
                <p style={{ color: "#777" }}>
                  No projects yet. Click "New Research" to add one.
                </p>
              ) : (
                filtered.map((p) => (
                  <div key={p.id} style={styles.projectCard}>
                    <div style={styles.cardHeader}>
                      <h3 style={styles.cardTitle}>{p.title}</h3>
                      <span
                        style={{
                          ...styles.statusTag,
                          backgroundColor:
                            p.status === "completed"
                              ? "#d4edda"
                              : p.status === "in review"
                              ? "#fff3cd"
                              : "#e9ecef",
                          color:
                            p.status === "completed"
                              ? "#155724"
                              : p.status === "in review"
                              ? "#856404"
                              : "#333",
                        }}
                      >
                        {p.status}
                      </span>
                    </div>

                    <p style={styles.cardDescription}>{p.description}</p>

                    <div style={styles.cardFooter}>
                      <span style={styles.deadline}>🗓 {p.end}</span>
                      <span style={styles.issues}>issues: {p.issues}</span>
                    </div>

                    {p.attachmentName && (
                      <div style={styles.attachmentInfo}>
                        📎 {p.attachmentName}
                      </div>
                    )}

                    <div style={{ display: "flex", gap: 10, marginTop: 15 }}>
                      <button
                        onClick={() => openEditMode(p)}
                        style={styles.editButton}
                      >
                        ✏ Edit
                      </button>
                      <button
                        onClick={() => handleDeleteProject(p.id)}
                        style={styles.deleteButton}
                      >
                        ❌ Delete
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {(mode === "create" || mode === "edit") && (
          <>
            <h2 onClick={goToList} style={styles.breadcrumb}>
              research / projects →{" "}
              {mode === "create" ? "create project" : "edit project"}
            </h2>

            <form onSubmit={handleFormSubmit} style={styles.form}>
              <div style={styles.row}>
                <input
                  placeholder="Research Title"
                  style={styles.inputLarge}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
                <input
                  placeholder="Research Type"
                  style={styles.input}
                  value={rtype}
                  onChange={(e) => setRtype(e.target.value)}
                />
                <input
                  type="date"
                  style={styles.inputSmall}
                  value={start}
                  onChange={(e) => setStart(e.target.value)}
                />
                <input
                  type="date"
                  style={styles.inputSmall}
                  value={end}
                  onChange={(e) => setEnd(e.target.value)}
                />
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={styles.label}>Status</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  style={{ ...styles.inputSmall, maxWidth: 200 }}
                >
                  <option value="in progress">in progress</option>
                  <option value="in review">in review</option>
                  <option value="completed">completed</option>
                </select>
              </div>

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows="4"
                placeholder="Enter research description..."
                style={styles.textarea}
              ></textarea>

              <div style={styles.bottomRow}>
                <div style={styles.roleBox}>
                  <label style={styles.label}>Team Members</label>
                  {["Yash", "Team lead", "Member"].map((member, i) => (
                    <div key={i} style={styles.member}>
                      <input type="checkbox" defaultChecked={i === 0} />
                      <span>{member}</span>
                    </div>
                  ))}
                </div>

                <div style={styles.buttons}>
                  <input
                    ref={fileInputRef}
                    type="file"
                    style={{ display: "none" }}
                    onChange={handleFileChange}
                  />

                  {!attachment ? (
                    <button
                      type="button"
                      onClick={triggerFileSelect}
                      style={styles.attachButton}
                    >
                      Upload File
                    </button>
                  ) : (
                    <div style={styles.attachmentPreview}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                        }}
                      >
                        {attachment.file.type.startsWith("image/") ? (
                          <img
                            src={attachment.url}
                            alt="preview"
                            style={styles.previewImage}
                          />
                        ) : (
                          <div style={styles.fileIcon}>📄</div>
                        )}

                        <div style={{ textAlign: "left" }}>
                          <div style={{ fontWeight: 600 }}>
                            {attachment.file.name}
                          </div>
                          <div style={{ fontSize: 12, color: "#666" }}>
                            {Math.round(attachment.file.size / 1024)} KB
                          </div>
                        </div>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          gap: 8,
                          marginTop: 8,
                        }}
                      >
                        <button
                          type="button"
                          onClick={removeAttachment}
                          style={styles.removeAttachmentButton}
                        >
                          Remove
                        </button>
                        <button
                          type="button"
                          onClick={triggerFileSelect}
                          style={styles.changeAttachmentButton}
                        >
                          Change
                        </button>
                      </div>
                    </div>
                  )}

                  {mode === "edit" && (
                    <div style={{ fontSize: 12, color: "#555", marginTop: 6 }}>
                      Existing file name (if any) will be kept unless you
                      upload a new one.
                    </div>
                  )}

                  <div style={styles.actionButtons}>
                    <button type="submit" style={styles.createButton}>
                      {mode === "create" ? "Create" : "Update"}
                    </button>
                    <button
                      type="button"
                      onClick={handleFormDeleteButton}
                      style={styles.deleteButton}
                    >
                      {mode === "create" ? "Clear" : "Delete"}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </>
        )}
      </main>

      {toast.show && <div style={styles.toast}>{toast.message}</div>}
    </div>
  );
};

export default ResearchProjects;

const styles = {
  page: {
    fontFamily: "Inter, Arial, sans-serif",
    backgroundColor: "#f4f6f9",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },

  header: {
    backgroundColor: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 28px",
    boxShadow: "0 1px 0 rgba(0,0,0,0.06)",
    gap: 20,
    position: "sticky",
    top: 0,
    zIndex: 50,
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: 14,
  },
  logoIcon: { fontSize: 20, lineHeight: 1 },
  brand: { display: "flex", flexDirection: "column" },
  brandTitle: { fontWeight: 700, fontSize: 18, textTransform: "lowercase" },

  right: { display: "flex", alignItems: "center", gap: 18, marginLeft: "auto" },

  profile: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    cursor: "pointer",
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: "#ffcf9a",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    color: "#4b2e05",
    boxShadow: "0 2px 6px rgba(0,0,0,0.06)",
    fontSize: 14,
  },
  profileText: { display: "flex", flexDirection: "column", lineHeight: 1 },
  profileName: { fontWeight: 700, fontSize: 14 },
  profileSubtitle: { fontSize: 12, color: "#6c6f76" },

  actionPills: { display: "flex", gap: 10, alignItems: "center" },
  pill: {
    padding: "8px 14px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
    textTransform: "lowercase",
    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
  },
  homePill: { background: "#6c757d", color: "#fff" },
  logoutPill: { background: "#e74c3c", color: "#fff" },

  main: { padding: "28px 44px" },

  topSection: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  pageTitle: { fontSize: "1.8em", color: "#333", textTransform: "lowercase" },
  searchBar: { display: "flex", gap: "10px" },
  searchInput: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    width: "250px",
  },
  newResearchButton: {
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: 600,
  },
  projectsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "20px",
  },
  projectCard: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  cardHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitle: { margin: 0, color: "#007bff", fontSize: "1.2em" },
  cardDescription: { color: "#555", marginTop: "10px" },
  cardFooter: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "15px",
    fontSize: "0.9em",
    color: "#666",
  },
  deadline: {},
  issues: {},
  statusTag: {
    padding: "4px 10px",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
    textTransform: "lowercase",
  },
  attachmentInfo: {
    marginTop: 10,
    fontSize: 12,
    color: "#444",
  },
  editButton: {
    backgroundColor: "#ffc107",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  deleteButton: {
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: 600,
  },

  breadcrumb: {
    fontSize: "1.1em",
    color: "#7b68ee",
    cursor: "pointer",
    marginBottom: 18,
    textTransform: "lowercase",
  },

  form: {
    background: "#fff",
    borderRadius: 12,
    padding: 26,
    boxShadow: "0 4px 10px rgba(0,0,0,0.06)",
  },
  row: { display: "flex", gap: 15, marginBottom: 18 },
  inputLarge: {
    flex: 2,
    padding: 10,
    border: "1px solid #e6e6e6",
    borderRadius: 8,
  },
  input: {
    flex: 1.2,
    padding: 10,
    border: "1px solid #e6e6e6",
    borderRadius: 8,
  },
  inputSmall: {
    flex: 1,
    padding: 10,
    border: "1px solid #e6e6e6",
    borderRadius: 8,
  },
  textarea: {
    width: "100%",
    padding: 12,
    border: "1px solid #e6e6e6",
    borderRadius: 8,
    resize: "vertical",
    marginBottom: 18,
  },

  bottomRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 30,
  },
  roleBox: {
    flex: 1,
    border: "1px solid #eee",
    borderRadius: 8,
    padding: 14,
    background: "#fafafa",
  },
  label: { fontWeight: "700", marginBottom: 10, display: "block" },
  member: { display: "flex", alignItems: "center", gap: 10, padding: "5px 0" },

  buttons: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: 12,
  },
  attachButton: {
    background: "#d9f7e5",
    color: "#28a745",
    border: "none",
    borderRadius: 8,
    padding: "10px 18px",
    cursor: "pointer",
    fontWeight: 600,
  },

  attachmentPreview: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: 8,
    background: "#fff",
    border: "1px solid #eee",
    padding: 10,
    borderRadius: 8,
    minWidth: 220,
  },
  previewImage: {
    width: 64,
    height: 64,
    objectFit: "cover",
    borderRadius: 6,
    border: "1px solid #ddd",
  },
  fileIcon: {
    width: 64,
    height: 64,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
    border: "1px solid #ddd",
    fontSize: 28,
  },
  removeAttachmentButton: {
    background: "#fff",
    color: "#dc3545",
    border: "1px solid #dc3545",
    borderRadius: 6,
    padding: "6px 10px",
    cursor: "pointer",
    fontSize: 13,
  },
  changeAttachmentButton: {
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: 6,
    padding: "6px 10px",
    cursor: "pointer",
    fontSize: 13,
  },

  actionButtons: { display: "flex", gap: 10, marginTop: 6 },
  createButton: {
    background: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "10px 22px",
    cursor: "pointer",
    fontWeight: 700,
  },

  toast: {
    position: "fixed",
    right: 20,
    bottom: 20,
    background: "#222",
    color: "#fff",
    padding: "12px 18px",
    borderRadius: 8,
    boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
    zIndex: 9999,
  },
};