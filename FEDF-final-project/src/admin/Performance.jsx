import React, { useState } from "react";

const styles = {
  page: {
    fontFamily: "Inter, Roboto, system-ui, -apple-system, 'Segoe UI', 'Helvetica Neue', Arial",
    background: "#f6f8fa",
    minHeight: "100vh",
    padding: 0,
    boxSizing: "border-box",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "8px 12px",
    background: "#ffffff",
    borderRadius: 0,
    boxShadow: "0 1px 3px rgba(16,24,40,0.03)",
    margin: 0,
    position: "sticky",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 999,
  },
  left: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  logoIcon: { fontSize: 20, lineHeight: 1 },
  brandTitle: { fontWeight: 700, textTransform: "lowercase" },
  right: { display: "flex", alignItems: "center", gap: 12 },

  bellWrap: { position: "relative", marginRight: 6 },
  bellButton: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    padding: 6,
    borderRadius: 8,
    fontSize: 18,
  },
  bellDot: {
    position: "absolute",
    right: 2,
    top: 2,
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: "#f59e0b",
    boxShadow: "0 0 0 3px rgba(245,158,11,0.08)",
  },

  profile: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    cursor: "pointer",
  },
  avatarWrap: { position: "relative", display: "inline-block" },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#ffd9b3",
    color: "#7a3b00",
    fontWeight: 700,
    fontSize: 15,
  },
  avatarStatusDot: {
    position: "absolute",
    right: -2,
    top: -2,
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: "#f59e0b",
    border: "2px solid #fff",
  },
  profileText: { display: "flex", flexDirection: "column", lineHeight: 1 },
  profileName: { fontWeight: 700, fontSize: 13 },
  profileSubtitle: { fontSize: 11, color: "#666" },

  actionPills: { display: "flex", gap: 8, alignItems: "center" },
  pill: {
    padding: "6px 10px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: 13,
  },
  homePill: { background: "#6c757d", color: "#fff" },
  logoutPill: { background: "#e74c3c", color: "#fff" },

  container: { maxWidth: 1100, margin: "12px auto", padding: "10px 20px" },
  heading: { margin: "8px 0 4px", fontSize: 22 },
  subtext: { margin: "0 0 12px", color: "#555" },

  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
    gap: 12,
    marginBottom: 20,
  },
  card: {
    background: "#fff",
    padding: 12,
    borderRadius: 10,
    boxShadow: "0 1px 2px rgba(16,24,40,0.03)",
  },
  cardTitle: { margin: 0, fontSize: 13, color: "#333" },
  cardValue: { fontSize: 20, fontWeight: 700, marginTop: 8 },

  goalSection: {
    background: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 20,
  },
  subheading: { margin: "0 0 8px" },
  input: {
    padding: "8px 10px",
    borderRadius: 8,
    border: "1px solid #e6e6e6",
    width: "100%",
    marginBottom: 8,
    boxSizing: "border-box",
  },
  addButton: {
    padding: "8px 12px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    background: "#007bff",
    color: "#fff",
    fontWeight: 700,
  },
  goalList: { marginTop: 12 },
  list: { paddingLeft: 18, margin: 0 },
  goalItem: { marginBottom: 6 },

  progressSection: {
    background: "#fff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 40,
  },
  slider: { width: "100%" },
  progressBar: {
    height: 12,
    background: "#e9ecef",
    borderRadius: 8,
    overflow: "hidden",
    marginTop: 8,
  },
  progressFill: {
    height: "100%",
    background: "linear-gradient(90deg,#4f46e5,#06b6d4)",
    transition: "width 200ms ease",
  },
};

const Performance = ({ onHomeClick, onLogout, onSettingsClick }) => {
  const [stats, setStats] = useState({
    completedTasks: 12,
    activeProjects: 3,
    goalsAchieved: 4,
  });

  const [newGoal, setNewGoal] = useState("");
  const [progress, setProgress] = useState(60);
  const [goals, setGoals] = useState([]);

  const [showNotifications, setShowNotifications] = useState(false);
  const notifications = [
    "📢 Research paper submission due next week",
    "🧠 New AI project idea uploaded by your team",
  ];

  const handleAddGoal = () => {
    if (newGoal.trim() === "") {
      alert("Please enter a goal before adding!");
      return;
    }

    setGoals((prev) => [...prev, newGoal.trim()]);
    setStats((prev) => ({ ...prev, goalsAchieved: prev.goalsAchieved + 1 }));
    setNewGoal("");
  };

  const handleProgressChange = (e) => {
    const value = Number(e.target.value);
    setProgress(Number.isNaN(value) ? 0 : value);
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
  const handleHome = () => {
    if (onHomeClick) onHomeClick();
    else window.location.hash = "#";
  };
  const handleLogout = () => {
    if (onLogout) onLogout();
    else window.location.reload();
  };

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.left}>
          <span role="img" aria-label="bolt" style={styles.logoIcon}>
            ⚡
          </span>
          <div style={styles.brandTitle}>synergy dashboard</div>
        </div>

        <div style={styles.right}>
          <div style={styles.bellWrap}>
            <button
              onClick={() => setShowNotifications((s) => !s)}
              style={styles.bellButton}
              aria-label="notifications"
              title="Notifications"
            >
              🔔
            </button>
            <span style={styles.bellDot} />
            {showNotifications && (
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  top: 40,
                  width: 260,
                  background: "#fff",
                  borderRadius: 8,
                  boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
                  padding: 10,
                  zIndex: 999,
                }}
              >
                <strong style={{ color: "#007bff" }}>Notifications</strong>
                <div style={{ marginTop: 8 }}>
                  {notifications.map((n, i) => (
                    <div key={i} style={{ padding: "6px 0", borderBottom: i < notifications.length - 1 ? "1px solid #f1f1f1" : "none" }}>
                      {n}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div
            style={styles.profile}
            onClick={handleProfileClick}
            onKeyDown={handleProfileKeyDown}
            role="button"
            tabIndex={0}
            title="Open profile settings"
            aria-label="Profile"
          >
            <div style={styles.avatarWrap}>
              <div style={styles.avatar}>G</div>
              <span style={styles.avatarStatusDot} />
            </div>

            <div style={styles.profileText}>
              <div style={styles.profileName}>Guest User</div>
              <div style={styles.profileSubtitle}>No University Info</div>
            </div>
          </div>

          <div style={styles.actionPills}>
            <button onClick={handleHome} style={{ ...styles.pill, ...styles.homePill }}>
              home
            </button>
            <button onClick={handleLogout} style={{ ...styles.pill, ...styles.logoutPill }}>
              logout
            </button>
          </div>
        </div>
      </header>

      <main style={styles.container}>
        <h1 style={styles.heading}>📊 Admin Performance Dashboard</h1>
        <p style={styles.subtext}>Manage productivity, stats, and goals here.</p>

        <div style={styles.statsGrid}>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>✅ Completed Tasks</h3>
            <p style={styles.cardValue}>{stats.completedTasks}</p>
          </div>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>🚀 Active Projects</h3>
            <p style={styles.cardValue}>{stats.activeProjects}</p>
          </div>
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>🎯 Goals Achieved</h3>
            <p style={styles.cardValue}>{stats.goalsAchieved}</p>
          </div>
        </div>

        <div style={styles.goalSection}>
          <h2 style={styles.subheading}>Set a New Goal</h2>

          <input
            type="text"
            placeholder="Enter your goal..."
            value={newGoal}
            onChange={(e) => setNewGoal(e.target.value)}
            style={styles.input}
          />

          <button onClick={handleAddGoal} style={styles.addButton}>
            ➕ Add Goal
          </button>

          {goals.length > 0 && (
            <div style={styles.goalList}>
              <h3 style={{ color: "#007bff" }}>Goals Added:</h3>
              <ul style={styles.list}>
                {goals.map((goal, index) => (
                  <li key={index} style={styles.goalItem}>
                    🎯 {goal}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div style={styles.progressSection}>
          <h2 style={styles.subheading}>Performance Progress</h2>
          <p>Admin Performance Score: {progress}%</p>

          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={handleProgressChange}
            style={styles.slider}
          />

          <div style={styles.progressBar}>
            <div style={{ ...styles.progressFill, width: `${progress}%` }}></div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Performance;