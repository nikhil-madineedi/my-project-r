import React, { useState } from "react";
import Dashboard from "./admin/dashbord";
import Performance from "./admin/Performance";
import Settings from "./settings"; 
import WorkLogs from "./admin/Worklogs";
import ResearchProjects from "./ResearchProjects";

const App = () => {
  const [currentPage, setCurrentPage] = useState("dashboard");

  const goHome = () => setCurrentPage("dashboard");

  return (
    <>
      {currentPage === "dashboard" && (
        <Dashboard
          onPerformanceClick={() => setCurrentPage("performance")}
          onSettingsClick={() => setCurrentPage("settings")}
          onWorkLogsClick={() => setCurrentPage("worklogs")}
          onProjectsClick={() => setCurrentPage("projects")} 
          onHomeClick={goHome}
        />
      )}

      {currentPage === "performance" && (
        <Performance onHomeClick={goHome} />
      )}

      {currentPage === "settings" && (
        <Settings onHomeClick={goHome} />
      )}

      {currentPage === "worklogs" && (
        <WorkLogs onHomeClick={goHome} />
      )}

      {currentPage === "projects" && (
        <ResearchProjects 
          onHomeClick={goHome}
          onLogout={() => console.log("Logout clicked")}
          onSettingsClick={() => setCurrentPage("settings")}
        />
      )}
    </>
  );
};

export default App;