export const navItems = [
  { label: "Today", path: "/" },
  { label: "Academic calendar", path: "/calendar" },
  { label: "Deadlines", path: "/deadlines" },
  { label: "Tasks", path: "/tasks" },
];

export const stats = [
  { label: "Tasks done", value: "8", tone: "blue" },
  { label: "Focus hours", value: "5.5", tone: "green" },
  { label: "Deadlines", value: "3", tone: "amber" },
];

export const focusTasks = [
  {
    time: "09:30",
    title: "Study block",
    meta: "Algorithms practice",
    status: "In progress",
    category: "Study",
  },
  {
    time: "13:00",
    title: "Project review",
    meta: "React cleanup and UI polish",
    status: "Ready",
    category: "Project",
  },
  {
    time: "18:15",
    title: "Next deadline",
    meta: "Submit academic calendar draft",
    status: "Due today",
    category: "Deadline",
  },
];

export const deadlineItems = [
  { title: "Math assignment", date: "May 12", priority: "High" },
  { title: "English presentation", date: "May 15", priority: "Medium" },
  { title: "Team sync notes", date: "May 17", priority: "Low" },
];

export const taskItems = [
  { title: "Review lecture notes", category: "Study", done: true },
  { title: "Prepare project demo", category: "Project", done: false },
  { title: "Plan tomorrow schedule", category: "Personal", done: false },
  { title: "Send team update", category: "Communication", done: true },
];
