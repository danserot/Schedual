import React, { Component } from "react";

const NO_TASKS_TEXT = "Ни одного занятия нет";

export class Today extends Component {
  constructor(props) {
    super(props);
    const days = [
      "Воскресенье ",
      "Понедельник",
      "Вторник",
      "Среда",
      "Четверг",
      "Пятница",
      "Суббота",
    ];

    const today = new Date();
    const todayIndex = today.getDay(); // 0–6
    const todayName = days[todayIndex];
    const upcomingDays = days.slice(todayIndex + 1);
    this.state = {
      todayName,
      upcomingDays,
      tasks: {}, // { day: [{ title: string }] }
      modalOpen: false,
      modalDay: null,
      newTaskTitle: "",
    };
  }

  openModal = (day) => {
    this.setState({ modalOpen: true, modalDay: day, newTaskTitle: "" });
  };

  closeModal = () => {
    this.setState({ modalOpen: false, modalDay: null, newTaskTitle: "" });
  };

  handleInputChange = (e) => {
    this.setState({ newTaskTitle: e.target.value });
  };

  addTask = () => {
    const { modalDay, newTaskTitle, tasks } = this.state;
    if (!newTaskTitle.trim()) return;
    const dayTasks = tasks[modalDay] || [];
    const updatedTasks = {
      ...tasks,
      [modalDay]: [...dayTasks, { title: newTaskTitle }],
    };
    this.setState({
      tasks: updatedTasks,
      modalOpen: false,
      modalDay: null,
      newTaskTitle: "",
    });
  };

  render() {
    const {
      todayName,
      upcomingDays,
      tasks,
      modalOpen,
      modalDay,
      newTaskTitle,
    } = this.state;
    const noTasksText = this.props.noTasksText || NO_TASKS_TEXT;
    const daysToShow = [todayName, ...upcomingDays];

    return (
      <>
        {daysToShow.map((day, idx) => (
          <div className="today" key={day}>
            <div className="title">
              <h2>{day}</h2>
              <p>{idx === 0 ? "Сегодня" : ""}</p>
            </div>
            <div className="tasks">
              {tasks[day] && tasks[day].length > 0 ? (
                tasks[day].map((task, i) => (
                  <div key={i} className="task">
                    <h3>{task.title}</h3>
                  </div>
                ))
              ) : (
                <>
                  <h3>{noTasksText}</h3>
                  <p>Отдыхайте и набирайтесь сил!</p>
                </>
              )}
            </div>
            <div
              className="plus"
              onClick={() => this.openModal(day)}
              style={{ cursor: "pointer" }}>
              +
            </div>
          </div>
        ))}

        {modalOpen && (
          <div
            className="modal"
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0,0,0,0.3)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}>
            <div
              style={{
                background: "#fff",
                padding: 20,
                borderRadius: 8,
                minWidth: 300,
              }}>
              <h2>Добавить задачу</h2>
              <input
                type="text"
                value={newTaskTitle}
                onChange={this.handleInputChange}
                placeholder="Название задачи"
                style={{
                  width: "100%",
                  marginTop: 10,

                  marginBottom: 10,
                  padding: "8px 10px",
                }}
              />
              <div className="Button"
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 10,
                }}>
                <button onClick={this.closeModal}>Отмена</button>
                <button onClick={this.addTask}>Добавить</button>
              </div>
            </div>
          </div>
        )}
      </>
    );
  }
}

export default Today;
