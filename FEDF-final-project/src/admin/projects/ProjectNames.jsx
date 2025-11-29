// src/pages/Teacher/ProjectNames.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { useProjects } from "../../hooks/useProjects";

export default function ProjectNames() {
  const { projects } = useProjects();
  const navigate = useNavigate();

  const activeProjects = projects.filter(p => !p.archived);

  return (
    <div style={{ padding: 24 }}>
      <h1>Current Projects</h1>

      {activeProjects.length === 0 ? (
        <div style={{ color: "#777", marginTop: 20 }}>No active projects found.</div>
      ) : (
        <ul style={{ marginTop: 20, paddingLeft: 0, listStyle: "none" }}>
          {activeProjects.map(project => (
            <li 
              key={project.id}
              onClick={() => navigate(`/teacher/project/${project.id}`)}
              style={{
                padding: "12px 16px",
                background: "#fff",
                borderRadius: 8,
                marginBottom: 10,
                cursor: "pointer",
                boxShadow: "0 1px 4px rgba(0,0,0,0.1)"
              }}
            >
              <strong>{project.title}</strong>
              <div style={{ fontSize: 13, color: "#555" }}>
                {project.status || "no status"}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
