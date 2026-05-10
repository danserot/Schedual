import { taskItems } from "../data/scheduleData";
import "../styles/TasksPage.css";

function TasksPage() {
  return (
    <main className="tasks-page">
      <section className="tasks-board">
        <div className="tasks-heading">
          <div>
            <p className="section-label">Tasks</p>
            <h1>Clean task board</h1>
          </div>
          <button type="button">Add task</button>
        </div>

        <div className="task-checklist">
          {taskItems.map((task) => (
            <article className={task.done ? "task-card done" : "task-card"} key={task.title}>
              <span aria-hidden="true">{task.done ? "✓" : ""}</span>
              <div>
                <h2>{task.title}</h2>
                <p>{task.category}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default TasksPage;
