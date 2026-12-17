import { useState } from "react";
import { ThemeProvider } from "./theme/ThemeContext";
import { TasksPage } from "./pages/TasksPage";
import { CoursesPage } from "./pages/CoursesPage";
import { ThemeToggle } from "./components/ThemeToggle";

type Tab = "tasks" | "courses";

export default function App() {
  const [tab, setTab] = useState<Tab>("tasks");
  const [courseId, setCourseId] = useState<number | undefined>(undefined);

  function openCourse(id: number) {
    setCourseId(id);
    setTab("tasks");
  }

  return (
    <ThemeProvider>
      <div className="layout">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-mark">S</div>
            StudyFlow
          </div>
          <div className={`nav-item ${tab === "tasks" ? "active" : ""}`} onClick={() => setTab("tasks")}>
            ☰ Задачи
          </div>
          <div className={`nav-item ${tab === "courses" ? "active" : ""}`} onClick={() => setTab("courses")}>
            ▤ Дисциплины
          </div>
        </aside>

        <main className="main">
          <div className="topbar">
            <div className="topbar-date">📅 {new Date().toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long" })}</div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <ThemeToggle />
            </div>
          </div>

          {tab === "tasks" ? (
            <TasksPage initialCourseId={courseId} />
          ) : (
            <CoursesPage onOpenCourse={openCourse} />
          )}
        </main>
      </div>
    </ThemeProvider>
  );
}