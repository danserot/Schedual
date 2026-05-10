import "../styles/DeadlineList.css";

function DeadlineList({ items }) {
  return (
    <div className="deadline-list">
      {items.map((item) => (
        <article className="deadline-item" key={item.title}>
          <div>
            <h3>{item.title}</h3>
            <p>{item.date}</p>
          </div>
          <span>{item.priority}</span>
        </article>
      ))}
    </div>
  );
}

export default DeadlineList;
