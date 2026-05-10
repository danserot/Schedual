import Calendar from "../components/Calendar";
import { focusTasks } from "../data/scheduleData";
import "../styles/CalendarPage.css";

function CalendarPage() {
  return (
    <main className="calendar-page">
      <section className="page-card calendar-overview">
        <div>
          <p className="section-label">Academic calendar</p>
          <h1>Month view</h1>
          <p>
            Use this page to review the active month and connect study sessions
            with important academic dates.
          </p>
        </div>
        <Calendar />
      </section>

      <section className="page-card">
        <p className="section-label">Planned sessions</p>
        <div className="calendar-session-list">
          {focusTasks.map((task) => (
            <article key={task.title}>
              <time>{task.time}</time>
              <div>
                <h2>{task.title}</h2>
                <p>{task.meta}</p>
              </div>
              <span>{task.category}</span>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default CalendarPage;
