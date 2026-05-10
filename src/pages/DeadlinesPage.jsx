import DeadlineList from "../components/DeadlineList";
import { deadlineItems } from "../data/scheduleData";
import "../styles/DeadlinesPage.css";

function DeadlinesPage() {
  return (
    <main className="deadlines-page">
      <section className="deadlines-hero">
        <p className="section-label">Deadlines</p>
        <h1>Keep the next submission visible.</h1>
        <p>
          A focused list for the work that needs attention first, without
          mixing it into the whole schedule.
        </p>
      </section>

      <section className="deadlines-card">
        <div className="deadlines-card-header">
          <div>
            <p className="section-label">Priority list</p>
            <h2>Upcoming work</h2>
          </div>
          <span>{deadlineItems.length} active</span>
        </div>
        <DeadlineList items={deadlineItems} />
      </section>
    </main>
  );
}

export default DeadlinesPage;
