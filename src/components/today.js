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

    // Load tasks from localStorage
    let tasks = {};
    try {
      const saved = localStorage.getItem("today_tasks");
      if (saved) tasks = JSON.parse(saved);
    } catch (e) {
      tasks = {};
    }

    this.state = {
      todayName,
      upcomingDays,
      tasks, // { day: [{ title: string, time: string }] }
      modalOpen: false,
      modalDay: null,
      newTaskTitle: "",
      newTaskTime: "",
    };
  }

  saveTasksToStorage = (tasks) => {
    try {
      localStorage.setItem("today_tasks", JSON.stringify(tasks));
    } catch (e) {}
  };

  openModal = (day) => {
    this.setState({
      modalOpen: true,
      modalDay: day,
      newTaskTitle: "",
      newTaskTime: "",
    });
  };

  closeModal = () => {
    this.setState({
      modalOpen: false,
      modalDay: null,
      newTaskTitle: "",
      newTaskTime: "",
    });
  };

  handleInputChange = (e) => {
    this.setState({ newTaskTitle: e.target.value });
  };

  handleTimeChange = (e) => {
    this.setState({ newTaskTime: e.target.value });
  };

  addTask = () => {
    const { modalDay, newTaskTitle, newTaskTime, tasks } = this.state;
    if (!newTaskTitle.trim() || !newTaskTime.trim()) return;
    const dayTasks = tasks[modalDay] || [];
    const updatedTasks = {
      ...tasks,
      [modalDay]: [...dayTasks, { title: newTaskTitle, time: newTaskTime }],
    };
    this.saveTasksToStorage(updatedTasks);
    this.setState({
      tasks: updatedTasks,
      modalOpen: false,
      modalDay: null,
      newTaskTitle: "",
      newTaskTime: "",
    });
  };

  deleteTask = (day, idx) => {
    const { tasks } = this.state;
    const dayTasks = tasks[day] ? [...tasks[day]] : [];
    dayTasks.splice(idx, 1);
    const updatedTasks = {
      ...tasks,
      [day]: dayTasks,
    };
    this.saveTasksToStorage(updatedTasks);
    this.setState({ tasks: updatedTasks });
  };

  render() {
    const {
      todayName,
      upcomingDays,
      tasks,
      modalOpen,

      newTaskTitle,
      newTaskTime,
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
                tasks[day]
                  .slice()
                  .sort((a, b) => (a.time || "").localeCompare(b.time || "")) // сортировка по времени
                  .map((task, i) => (
                    <div
                      key={i}
                      className="task"
                      style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ minWidth: 60, fontWeight: "bold" }}>
                        {task.time}
                      </span>
                      <h3 style={{ margin: 0 }}>{task.title}</h3>
                      <button
                        style={{
                          marginLeft: 8,
                          background: "#ff4d4f",
                          color: "#fff",
                          border: "none",
                          borderRadius: 4,
                          cursor: "pointer",
                          padding: "2px 8px",
                          fontSize: 14,
                        }}
                        onClick={() => this.deleteTask(day, i)}
                        title="Удалить">
                        ×
                      </button>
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
                type="time"
                value={newTaskTime}
                onChange={this.handleTimeChange}
                placeholder="Время"
                style={{
                  width: "100%",
                  marginTop: 10,
                  marginBottom: 10,
                  padding: "8px 10px",
                  cursor: "pointer",
                }}
              />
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
              <div
                className="Button"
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
