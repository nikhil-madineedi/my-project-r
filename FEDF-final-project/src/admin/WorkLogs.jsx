import React, { useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "worklogs";

export default function WorkLogs({ onHomeClick, onLogout, onSettingsClick }) {
  const [logs, setLogs] = useState([]);
  const [formData, setFormData] = useState({
    date: "",
    task: "",
    hours: "",
    notes: "",
  });

  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [sortAsc, setSortAsc] = useState(false);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [editing, setEditing] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  useEffect(() => {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!existing || existing.length === 0) {
      const samples = [
        {
          id: 1,
          date: "2025-11-01",
          task: "Implemented AI-based report generator",
          hours: 4,
          notes: "Used Python and TensorFlow for model evaluation.",
        },
        {
          id: 2,
          date: "2025-11-03",
          task: "Team meeting with supervisor",
          hours: 2,
          notes: "Discussed progress and next milestones.",
        },
        {
          id: 3,
          date: "2025-11-05",
          task: "Frontend Integration",
          hours: 3,
          notes: "Integrated charts into dashboard UI.",
        },
      ];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(samples));
      setLogs(samples);
    } else {
      const normalized = existing.map((l) => ({
        ...l,
        id: Number(l.id),
        hours: Number(l.hours),
      }));
      setLogs(normalized);
    }
  }, []);

  const persist = (next) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setLogs(next);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddLog = () => {
    if (!formData.task.trim()) {
      alert("Please enter a task name.");
      return;
    }
    if (!formData.hours || Number(formData.hours) <= 0) {
      alert("Please enter a valid hours value (> 0).");
      return;
    }
    const newLog = {
      id: Date.now(),
      date: formData.date || new Date().toISOString().slice(0, 10),
      task: formData.task.trim(),
      hours: Number(formData.hours),
      notes: formData.notes || "",
    };
    const updated = [...logs, newLog];
    persist(updated);
    setFormData({ date: "", task: "", hours: "", notes: "" });
    setSelectedIds(new Set());
  };

  const handleDeleteLog = (id) => {
    if (!confirm("Delete this entry?")) return;
    const updated = logs.filter((l) => l.id !== id);
    persist(updated);
    setSelectedIds((s) => {
      const copy = new Set(s);
      copy.delete(id);
      return copy;
    });
  };

  const handleBulkDelete = () => {
    if (selectedIds.size === 0) {
      alert("Select at least one row to delete.");
      return;
    }
    if (!confirm(`Delete ${selectedIds.size} selected entries?`)) return;
    const updated = logs.filter((l) => !selectedIds.has(l.id));
    persist(updated);
    setSelectedIds(new Set());
  };

  const openEdit = (log) => {
    setEditing({ ...log });
  };
  const closeEdit = () => setEditing(null);
  const saveEdit = () => {
    if (!editing.task.trim()) {
      alert("Task must not be empty.");
      return;
    }
    if (!editing.hours || Number(editing.hours) <= 0) {
      alert("Hours must be > 0.");
      return;
    }
    const updated = logs.map((l) => (l.id === editing.id ? { ...editing, hours: Number(editing.hours) } : l));
    persist(updated);
    closeEdit();
  };

  const exportCSV = (rows) => {
    if (!rows || rows.length === 0) {
      alert("No rows to export.");
      return;
    }
    const header = ["Date", "Task", "Hours", "Notes"];
    const csv = [
      header.join(","),
      ...rows.map((r) =>
        [
          r.date,
          `"${String(r.task).replace(/"/g, '""')}"`,
          String(r.hours),
          `"${String(r.notes || "").replace(/"/g, '""')}"`,
        ].join(",")
      ),
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `worklogs_export_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const visible = useMemo(() => {
    const filtered = logs.filter((l) => {
      if (fromDate && l.date < fromDate) return false;
      if (toDate && l.date > toDate) return false;
      if (search && !l.task.toLowerCase().includes(search.toLowerCase()) && !String(l.notes || "").toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
    filtered.sort((a, b) => {
      if (a.date === b.date) return 0;
      return sortAsc ? (a.date > b.date ? 1 : -1) : (a.date > b.date ? -1 : 1);
    });
    return filtered;
  }, [logs, fromDate, toDate, search, sortAsc]);

  const totalHoursVisible = useMemo(() => visible.reduce((s, r) => s + Number(r.hours || 0), 0), [visible]);

  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      const copy = new Set(prev);
      if (copy.has(id)) copy.delete(id);
      else copy.add(id);
      return copy;
    });
  };
  const selectAllVisible = () => {
    if (visible.length === 0) return;
    const all = new Set(visible.map((r) => r.id));
    setSelectedIds(all);
  };
  const clearSelection = () => setSelectedIds(new Set());

  const rowIsSelected = (id) => selectedIds.has(id);

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.left}>
          <span role="img" aria-label="bolt" style={styles.logoIcon}>⚡</span>
          <div style={styles.brand}>
            <div style={styles.brandTitle}>synergy dashboard</div>
          </div>
        </div>

        <div style={styles.right}>
          <div style={styles.profile}>
            <div style={styles.avatar}>G</div>
            <div style={styles.profileText}>
              <div style={styles.profileName}>Guest user</div>
              <div style={styles.profileSubtitle}>KL University</div>
            </div>
          </div>

          <div style={styles.actionPills}>
            <button onClick={onHomeClick} style={{ ...styles.pill, ...styles.homePill }}>home</button>
            <button onClick={onLogout} style={{ ...styles.pill, ...styles.logoutPill }}>logout</button>
          </div>
        </div>
      </header>

      <main style={styles.container}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 12 }}>
          <div>
            <h1 style={styles.heading}>Work Logs</h1>
            <p style={styles.subtext}>Track your daily project activities</p>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <div style={{ fontSize: 14, color: "#333" }}>Total hours (visible): <strong>{totalHoursVisible}</strong></div>
            <button style={styles.exportBtn} onClick={() => exportCSV(visible)}>Export CSV</button>
            <button style={styles.bulkBtn} onClick={handleBulkDelete} disabled={selectedIds.size === 0}>
              Delete Selected ({selectedIds.size})
            </button>
          </div>
        </div>

        <div style={styles.formContainer}>
          <input type="date" name="date" value={formData.date} onChange={handleChange} style={styles.input} />
          <input type="text" name="task" placeholder="Task" value={formData.task} onChange={handleChange} style={styles.input} />
          <input type="number" name="hours" placeholder="Hours" value={formData.hours} onChange={handleChange} style={styles.input} />
          <input type="text" name="notes" placeholder="Notes" value={formData.notes} onChange={handleChange} style={styles.input} />
          <button onClick={handleAddLog} style={styles.addButton}>➕ Add Work Log</button>
        </div>

        <div style={styles.filterRow}>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <label style={styles.filterLabel}>From</label>
            <input type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} style={styles.filterInput} />
            <label style={styles.filterLabel}>To</label>
            <input type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} style={styles.filterInput} />
            <button style={styles.smallBtn} onClick={() => { setFromDate(""); setToDate(""); }}>Clear</button>
          </div>

          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input placeholder="Search task or notes..." value={search} onChange={(e) => setSearch(e.target.value)} style={styles.searchInput} />
            <button style={styles.smallBtn} onClick={() => setSortAsc((s) => !s)}>{sortAsc ? "Sort: Old→New" : "Sort: New→Old"}</button>
            <button style={styles.smallBtn} onClick={selectAllVisible}>Select all visible</button>
            <button style={styles.smallBtn} onClick={clearSelection}>Clear selection</button>
          </div>
        </div>

        <div style={styles.logsContainer}>
          <h2 style={styles.subheading}>📅 Logged Entries</h2>
          {visible.length === 0 ? (
            <p style={{ color: "#666" }}>No work logs found.</p>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}></th>
                    <th style={styles.th}>Date</th>
                    <th style={styles.th}>Task</th>
                    <th style={styles.th}>Hours</th>
                    <th style={styles.th}>Notes</th>
                    <th style={styles.th}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((log) => (
                    <tr key={log.id} style={styles.tr}>
                      <td style={styles.td}>
                        <input type="checkbox" checked={rowIsSelected(log.id)} onChange={() => toggleSelect(log.id)} />
                      </td>
                      <td style={styles.td}>{log.date}</td>
                      <td style={{ ...styles.td, maxWidth: 320 }}>{log.task}</td>
                      <td style={styles.td}>{log.hours}</td>
                      <td style={{ ...styles.td, maxWidth: 480 }}>{log.notes}</td>
                      <td style={styles.td}>
                        <div style={{ display: "flex", gap: 8 }}>
                          <button style={styles.editBtn} onClick={() => openEdit(log)}>✏️ Edit</button>
                          <button style={styles.deleteButton} onClick={() => handleDeleteLog(log.id)}>❌ Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {editing && (
        <div style={styles.modalBackdrop}>
          <div style={styles.modal}>
            <h3>Edit work log</h3>
            <div style={{ display: "grid", gap: 8 }}>
              <label style={{ fontSize: 13 }}>Date</label>
              <input type="date" value={editing.date} onChange={(e) => setEditing({ ...editing, date: e.target.value })} style={styles.input} />
              <label style={{ fontSize: 13 }}>Task</label>
              <input type="text" value={editing.task} onChange={(e) => setEditing({ ...editing, task: e.target.value })} style={styles.input} />
              <label style={{ fontSize: 13 }}>Hours</label>
              <input type="number" value={editing.hours} onChange={(e) => setEditing({ ...editing, hours: e.target.value })} style={styles.input} />
              <label style={{ fontSize: 13 }}>Notes</label>
              <input type="text" value={editing.notes} onChange={(e) => setEditing({ ...editing, notes: e.target.value })} style={styles.input} />
            </div>

            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, marginTop: 12 }}>
              <button style={styles.smallBtn} onClick={closeEdit}>Cancel</button>
              <button style={styles.addButton} onClick={saveEdit}>Save</button>
            </div>
          </div>
        </div>
      )}

      {confirmDeleteId && (
        <div style={styles.modalBackdrop}>
          <div style={styles.modal}>
            <h3>Confirm delete</h3>
            <p>Are you sure you want to delete this entry?</p>
            <div style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}>
              <button style={styles.smallBtn} onClick={() => setConfirmDeleteId(null)}>Cancel</button>
              <button style={styles.deleteButton} onClick={() => { handleDeleteLog(confirmDeleteId); setConfirmDeleteId(null); }}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    fontFamily: "Inter, Arial, sans-serif",
    backgroundColor: "#f8f9fa",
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
  left: { display: "flex", alignItems: "center", gap: 14 },
  logoIcon: { fontSize: 20, lineHeight: 1 },
  brand: { display: "flex", flexDirection: "column" },
  brandTitle: { fontWeight: 700, fontSize: 18, textTransform: "lowercase" },

  right: { display: "flex", alignItems: "center", gap: 18, marginLeft: "auto" },

  profile: { display: "flex", alignItems: "center", gap: 12 },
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

  container: {
    padding: "36px",
    maxWidth: 1100,
    margin: "0 auto",
    width: "100%",
  },
  heading: { fontSize: "2em", color: "#007bff", margin: 0 },
  subtext: { color: "#555", marginBottom: "20px" },

  formContainer: {
    display: "flex",
    flexWrap: "wrap",
    gap: "10px",
    marginTop: 16,
    marginBottom: "22px",
    alignItems: "center",
  },
  input: {
    padding: "10px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    flex: "1 1 180px",
    minWidth: 140,
  },
  addButton: {
    backgroundColor: "#28a745",
    color: "#fff",
    border: "none",
    padding: "10px 18px",
    borderRadius: "6px",
    cursor: "pointer",
  },

  logsContainer: { marginTop: "20px" },
  subheading: { color: "#333", marginBottom: "10px" },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "#fff",
    boxShadow: "0 2px 5px rgba(0,0,0,0.06)",
  },
  th: {
    textAlign: "left",
    padding: "12px",
    borderBottom: "1px solid #eee",
    background: "#fafafa",
  },
  tr: {
    borderBottom: "1px solid #f1f1f1",
  },
  td: { padding: "12px", verticalAlign: "top" },
  deleteButton: {
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer",
  },
  editBtn: {
    background: "#ffc107",
    border: "none",
    padding: "6px 10px",
    borderRadius: 6,
    cursor: "pointer",
  },

  filterRow: {
    marginTop: 14,
    marginBottom: 10,
    display: "flex",
    justifyContent: "space-between",
    gap: 12,
    alignItems: "center",
  },
  filterLabel: { fontSize: 13, color: "#333" },
  filterInput: { padding: 8, borderRadius: 6, border: "1px solid #ddd" },
  searchInput: { padding: 8, borderRadius: 6, border: "1px solid #ddd", width: 280 },

  smallBtn: {
    padding: "8px 10px",
    borderRadius: 6,
    border: "1px solid #ddd",
    background: "#fff",
    cursor: "pointer",
  },

  exportBtn: {
    padding: "8px 12px",
    borderRadius: 6,
    border: "none",
    background: "#007bff",
    color: "#fff",
    cursor: "pointer",
  },

  bulkBtn: {
    padding: "8px 12px",
    borderRadius: 6,
    border: "none",
    background: "#c82333",
    color: "#fff",
    cursor: "pointer",
  },

  modalBackdrop: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.35)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 2000,
  },
  modal: {
    background: "#fff",
    padding: 18,
    borderRadius: 8,
    width: 560,
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },
};