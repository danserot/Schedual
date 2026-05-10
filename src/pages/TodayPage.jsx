import Calendar from "../components/Calendar";
import DeadlineList from "../components/DeadlineList";
import StatCard from "../components/StatCard";
import TaskRow from "../components/TaskRow";
import { deadlineItems, focusTasks, stats } from "../data/scheduleData";
import "../styles/TodayPage.css";

function TodayPage() {
  return (
    <main className="today-page">
      <section className="hero-panel" aria-labelledby="dashboard-title">
        <div className="hero-copy">
          <p className="section-label">Today</p>
          <h1 id="dashboard-title">Focus plan for a clear day.</h1>
          <p>
            Keep deadlines, study sessions, and project work in one calm
            schedule that is easy to scan.
          </p>
        </div>

        <div className="stats-grid" aria-label="Today summary">
          {stats.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        <section className="timeline-panel" aria-labelledby="sessions-title">
          <div className="panel-heading">
            <div>
              <p className="section-label">Focus plan</p>
              <h2 id="sessions-title">Next sessions</h2>
            </div>
            <span className="date-chip">May 2026</span>
          </div>

          <div className="task-list">
            {focusTasks.map((task) => (
              <TaskRow key={task.title} task={task} />
            ))}
          </div>
        </section>
      </section>

      <aside className="side-column" aria-label="Calendar and deadlines">
        <Calendar />

        <section className="deadline-panel">
          <div className="panel-heading compact">
            <div>
              <p className="section-label">Deadlines</p>
              <h2>Priority list</h2>
            </div>
          </div>
          <DeadlineList items={deadlineItems} />
        </section>
      </aside>
    </main>
  );
}

export default TodayPage;
