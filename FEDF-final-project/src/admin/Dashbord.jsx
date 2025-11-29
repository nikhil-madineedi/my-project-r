import React, { useState } from "react";

const Dashboard = ({
  onLogout,
  onProjectsClick,
  onSettingsClick,
  onPerformanceClick,
  onWorkLogsClick,
  userName,
  userUniversity,
  onHomeClick,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    "📢 Research paper submission due next week",
    "🧠 New AI project idea uploaded by your team",
    "📅 Meeting scheduled with your mentor tomorrow",
    "✅ You completed 80% of your project tasks!",
  ];

  const toggleNotifications = () => setShowNotifications((s) => !s);

  const handleProfileClick = () => {
    if (onSettingsClick) onSettingsClick();
  };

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
          <div style={{ position: "relative" }}>
            <button
              onClick={toggleNotifications}
              style={styles.bellButton}
              aria-label="notifications"
            >
              <span style={{ fontSize: 18 }}>🔔</span>
              <span style={styles.unreadDot} />
            </button>

            {showNotifications && (
              <div style={styles.notificationBox}>
                <h4 style={styles.notificationHeader}>Notifications</h4>
                {notifications.map((note, index) => (
                  <p key={index} style={styles.notificationItem}>
                    {note}
                  </p>
                ))}
              </div>
            )}
          </div>

          <div
            style={styles.profile}
            onClick={handleProfileClick}
            title="View profile settings"
          >
            <div style={styles.avatar}>
              {userName ? userName.charAt(0).toUpperCase() : "G"}
            </div>
            <div style={styles.profileText}>
              <div style={styles.profileName}>{userName || "Guest User"}</div>
              <div style={styles.profileSubtitle}>
                {userUniversity || "No University Info"}
              </div>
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
        <h1 style={styles.welcome}>welcome mentor 👋</h1>

        <p style={styles.description}>
          this is your personal dashboard — from here, you can manage your
          projects, track tasks, and monitor your progress.
        </p>

        <div style={styles.cardContainer}>
          <div style={styles.card} onClick={onProjectsClick}>
            <h3 style={styles.cardTitle}>📁 projects</h3>
            <p style={styles.cardText}>view and manage your ongoing projects.</p>
          </div>

          <div style={styles.card} onClick={onPerformanceClick}>
            <h3 style={styles.cardTitle}>📊 performance</h3>
            <p style={styles.cardText}>check your progress and reports.</p>
          </div>

          <div style={styles.card} onClick={onWorkLogsClick}>
            <h3 style={styles.cardTitle}>📝 worklogs</h3>
            <p style={styles.cardText}>
              record your daily tasks and work activities.
            </p>
          </div>

          <div style={styles.card} onClick={onSettingsClick}>
            <h3 style={styles.cardTitle}>⚙ settings</h3>
            <p style={styles.cardText}>
              customize your dashboard preferences and profile.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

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
  left: { display: "flex", alignItems: "center", gap: 14 },
  logoIcon: { fontSize: 20 },
  brand: { display: "flex", flexDirection: "column" },
  brandTitle: { fontWeight: 700, fontSize: 18, textTransform: "lowercase" },

  right: { display: "flex", alignItems: "center", gap: 18, marginLeft: "auto" },

  bellButton: {
    position: "relative",
    border: "none",
    background: "transparent",
    cursor: "pointer",
    padding: 8,
    borderRadius: 8,
  },
  unreadDot: {
    position: "absolute",
    right: 6,
    top: 6,
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: "#f39c12",
  },

  notificationBox: {
    position: "absolute",
    top: 40,
    right: -6,
    backgroundColor: "#fff",
    border: "1px solid #ddd",
    borderRadius: 10,
    boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
    width: 300,
    padding: 12,
    zIndex: 9999,
  },
  notificationHeader: {
    margin: "5px 0 10px 0",
    fontSize: "1em",
    fontWeight: "700",
    color: "#007bff",
    borderBottom: "1px solid #eee",
    paddingBottom: 6,
  },
  notificationItem: {
    margin: "8px 0",
    fontSize: 14,
    color: "#333",
  },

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
  },
  profileText: { display: "flex", flexDirection: "column" },
  profileName: { fontWeight: 700, fontSize: 14 },
  profileSubtitle: { fontSize: 12, color: "#6c6f76" },

  actionPills: { display: "flex", gap: 10 },
  pill: {
    padding: "8px 14px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    fontWeight: 600,
    textTransform: "lowercase",
  },
  homePill: { background: "#6c757d", color: "#fff" },
  logoutPill: { background: "#e74c3c", color: "#fff" },

  main: {
    flex: 1,
    padding: "40px 60px",
  },
  welcome: {
    fontSize: "2em",
    color: "#333",
    marginBottom: "10px",
    textTransform: "lowercase",
  },
  description: {
    color: "#555",
    marginBottom: "40px",
    lineHeight: "1.6",
  },
  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "35px",
  },
  card: {
    backgroundColor: "#fff",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
    cursor: "pointer",
    transition: "transform 0.3s ease",
  },
  cardTitle: {
    margin: "0 0 10px 0",
    fontSize: "1.2em",
    color: "#007bff",
  },
  cardText: {
    margin: 0,
    color: "#555",
  },
};

export default Dashboard;