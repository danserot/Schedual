import "../styles/TaskRow.css";

function TaskRow({ task }) {
  return (
    <article className="task-row">
      <time>{task.time}</time>
      <div>
        <h3>{task.title}</h3>
        <p>{task.meta}</p>
      </div>
      <span>{task.status}</span>
    </article>
  );
}

export default TaskRow;
