import React, { useState } from "react";

const Settings = ({ onLogout, onHomeClick }) => {
  const [profile, setProfile] = useState({
    firstName: localStorage.getItem("profile.firstName") || "User",
    lastName: localStorage.getItem("profile.lastName") || "Last name",
    email: localStorage.getItem("profile.email") || "user@example.com",
    phone: localStorage.getItem("profile.phone") || "+91 1234567890",
    city: localStorage.getItem("profile.city") || "Vijayawada, Andhra Pradesh",
    country: localStorage.getItem("profile.country") || "India",
    designation: localStorage.getItem("profile.designation") || "HTE",
  });

  const handleChange = (key) => (e) => setProfile({ ...profile, [key]: e.target.value });

  const handleSave = (e) => {
    e.preventDefault();
    Object.entries(profile).forEach(([k, v]) => localStorage.setItem(`profile.${k}`, v));
    alert("Profile saved!");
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
          <div style={styles.profile}>
            <div style={styles.avatar}>G</div>
            <div style={styles.profileText}>
              <div style={styles.profileName}>Guest user</div>
              <div style={styles.profileSubtitle}>KL University</div>
            </div>
          </div>

          <div style={styles.actionPills}>
            <button onClick={onHomeClick} style={{ ...styles.pill, ...styles.homePill }}>
              home
            </button>
            <button onClick={onLogout} style={{ ...styles.pill, ...styles.logoutPill }}>
              logout
            </button>
          </div>
        </div>
      </header>

      <main style={styles.mainContent}>
        <div style={styles.profileSummaryCard}>
          <div style={styles.avatarContainer}>
            <span style={styles.avatarIcon}>👤</span>
          </div>
          <h3 style={styles.summaryName}>
            {profile.firstName} {profile.lastName}
          </h3>
          <p style={styles.summaryLocation}>
            {profile.city}
            <br />
            {profile.country}
          </p>

          <div style={styles.summaryDetails}>
            <div style={styles.detailItem}>
              <span>🔬 Bio tech</span>
            </div>
            <div style={styles.detailItem}>
              <span>🟢 on-teak</span>
            </div>
            <div style={styles.detailItem}>
              <span>📞 {profile.phone}</span>
            </div>
            <div style={styles.detailItem}>
              <span>📧 {profile.email}</span>
            </div>
            <div style={styles.detailItem}>
              <span>📄 PDT-I</span>
            </div>
          </div>
        </div>

        <div style={styles.editFormCard}>
          <h2 style={styles.editTitle}>Edit Profile</h2>
          <form onSubmit={handleSave}>
            <div style={styles.formRow}>
              <div style={styles.formGroup}>
                <label style={styles.label}>First Name</label>
                <input type="text" value={profile.firstName} onChange={handleChange("firstName")} style={styles.input} />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Last Name</label>
                <input type="text" value={profile.lastName} onChange={handleChange("lastName")} style={styles.input} />
              </div>
            </div>

            <div style={styles.formRow}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Email</label>
                <input type="email" value={profile.email} onChange={handleChange("email")} style={styles.input} />
              </div>
              <div style={{ ...styles.formGroup, ...styles.phoneGroup }}>
                <label style={styles.label}>Phone Number</label>
                <div style={styles.phoneInputGroup}>
                  <span style={styles.flagIcon}>🇮🇳 +91</span>
                  <input type="tel" value={profile.phone.replace(/^\+91\s?/, "")} onChange={(e) => setProfile({ ...profile, phone: `+91 ${e.target.value}` })} style={styles.phoneInput} />
                </div>
              </div>
            </div>

            <div style={styles.formRow}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Password</label>
                <input type="password" defaultValue="Change Password" style={styles.input} />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Nationality</label>
                <select style={styles.selectInput} value={profile.country} onChange={handleChange("country")}>
                  <option>India</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <div style={{ ...styles.formRow, maxWidth: "50%" }}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Designation</label>
                <select style={styles.selectInput} value={profile.designation} onChange={handleChange("designation")}>
                  <option>HTE</option>
                  <option>Team Lead</option>
                </select>
              </div>
            </div>

            <button type="submit" style={styles.saveButton}>
              Save
            </button>
          </form>
        </div>

        <div style={styles.rightColumn}>
          <div style={styles.articlesCard}>
            <h3 style={styles.rightCardTitle}>Articles Published</h3>
            <div style={styles.articleGrid}>
              {["Emo stuff", "Tim Burton", "Halloween!", "Spooky Art", "Dark Art", "Gothic art"].map((item) => (
                <div key={item} style={styles.articleItem}>
                  <span style={styles.documentIcon}>📄</span>
                  <p style={styles.articleText}>{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div style={styles.workedWithCard}>
            <h3 style={styles.rightCardTitle}>KL University</h3>
            <p style={styles.workedWithSubtitle}>Worked with</p>
            <div style={styles.collaboratorGrid}>
              {[...Array(9)].map((_, index) => (
                <div key={index} style={styles.collaboratorItem}>
                  <span style={styles.collaboratorAvatar}>👤</span>
                  <p style={styles.collaboratorName}>
                    {[
                      "Adoddle",
                      "Marketplace",
                      "Von Dracula",
                      "John Joestar",
                      "Akali Jin",
                      "Kayn Vampyr",
                      "John Joestar",
                      "Akali Jin",
                      "Kayn Vampyr",
                    ][index]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Settings;

const styles = {
  page: {
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f4f6f9",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  mainContent: {
    display: "grid",
    gridTemplateColumns: "250px 1fr 300px",
    gap: "20px",
    padding: "20px 30px",
    flexGrow: 1,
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

  profileSummaryCard: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    height: "fit-content",
  },
  avatarContainer: {
    backgroundColor: "#f0f2f5",
    borderRadius: "50%",
    padding: "15px",
    marginBottom: "15px",
  },
  avatarIcon: {
    fontSize: "4em",
    color: "#333",
  },
  summaryName: {
    margin: "0",
    fontSize: "1.4em",
    fontWeight: "bold",
  },
  summaryLocation: {
    textAlign: "center",
    fontSize: "0.9em",
    color: "#777",
    margin: "5px 0 20px 0",
    lineHeight: "1.3",
  },
  summaryDetails: {
    width: "100%",
    borderTop: "1px solid #eee",
    paddingTop: "15px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  detailItem: {
    display: "flex",
    alignItems: "center",
    fontSize: "0.95em",
    color: "#333",
    padding: "5px 0",
  },
  editFormCard: {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
  editTitle: {
    fontSize: "1.8em",
    marginBottom: "25px",
    color: "#333",
    fontWeight: "normal",
  },
  formRow: {
    display: "flex",
    gap: "20px",
    marginBottom: "20px",
  },
  formGroup: {
    flex: 1,
  },
  label: {
    display: "block",
    fontSize: "0.9em",
    marginBottom: "5px",
    color: "#555",
  },
  input: {
    width: "100%",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    fontSize: "1em",
    boxSizing: "border-box",
  },
  selectInput: {
    width: "100%",
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    fontSize: "1em",
    boxSizing: "border-box",
    appearance: "none",
    backgroundImage:
      'url("data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20d%3D%22M9.293%2012.95l.707.707L15%2011.657l-4.293-4.293-.707.707L13.586%2011z%22%2F%3E%3C%2Fsvg%3E")',
    backgroundRepeat: "no-repeat",
    backgroundPosition: "right 10px center",
    backgroundColor: "#fff",
  },
  phoneGroup: {
    position: "relative",
  },
  phoneInputGroup: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #ccc",
    borderRadius: "5px",
    overflow: "hidden",
  },
  flagIcon: {
    padding: "10px 8px",
    backgroundColor: "#f8f8f8",
    borderRight: "1px solid #ccc",
    fontSize: "0.9em",
  },
  phoneInput: {
    flexGrow: 1,
    padding: "10px",
    border: "none",
    fontSize: "1em",
    outline: "none",
  },
  saveButton: {
    backgroundColor: "#007bff",
    color: "#fff",
    padding: "12px 30px",
    border: "none",
    borderRadius: "5px",
    fontSize: "1em",
    marginTop: "30px",
    cursor: "pointer",
    transition: "background-color 0.3s",
    display: "block",
  },
  rightColumn: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  articlesCard: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    height: "fit-content",
  },
  workedWithCard: {
    backgroundColor: "#fff",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
    height: "fit-content",
  },
  rightCardTitle: {
    fontSize: "1.2em",
    marginBottom: "10px",
    fontWeight: "600",
  },
  articleGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px 10px",
    textAlign: "center",
  },
  articleItem: {
    cursor: "pointer",
  },
  documentIcon: {
    fontSize: "2em",
    color: "#6c757d",
    display: "block",
    marginBottom: "5px",
  },
  articleText: {
    margin: 0,
    fontSize: "0.85em",
    color: "#333",
  },
  workedWithSubtitle: {
    fontSize: "0.95em",
    color: "#555",
    marginBottom: "15px",
  },
  collaboratorGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "15px 10px",
    textAlign: "center",
  },
  collaboratorItem: {
    cursor: "pointer",
  },
  collaboratorAvatar: {
    fontSize: "2em",
    color: "#333",
    display: "block",
    marginBottom: "5px",
    backgroundColor: "#f0f2f5",
    borderRadius: "50%",
    padding: "5px",
    margin: "0 auto",
    width: "fit-content",
  },
  collaboratorName: {
    margin: 0,
    fontSize: "0.85em",
    color: "#333",
  },
};