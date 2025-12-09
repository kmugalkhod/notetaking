import { useState, useCallback } from "react";
import "./index.css";
import { InputForm } from "./component/InputForm";
import { TaskItem } from "./component/TaskItem";

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      taskName: "Do office work",
      isComplete: false,
    },
    {
      id: 2,
      taskName: "Praise Wife",
      isComplete: false,
    },
  ]);

  const generateId = useCallback(() => {
    return Date.now() + Math.random();
  }, []);

  const addTask = useCallback(
    (taskName) => {
      if (!taskName.trim()) return;

      setTasks((prev) => [
        ...prev,
        {
          id: generateId(),
          taskName: taskName.trim(),
          isComplete: false,
        },
      ]);
    },
    [generateId]
  );

  const deleteTask = useCallback((taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId));
  }, []);

  const toggleComplete = useCallback((taskId) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, isComplete: !task.isComplete } : task
      )
    );
  }, []);

  const updateTask = useCallback((taskId, newTaskName) => {
    if (!newTaskName.trim()) return;

    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, taskName: newTaskName.trim() } : task
      )
    );
  }, []);

  const completedCount = tasks.filter((t) => t.isComplete).length;
  const totalCount = tasks.length;

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent mb-2">
            My Tasks
          </h1>
          <p className="text-slate-500">
            {totalCount === 0
              ? "No tasks yet. Add one below!"
              : `${completedCount} of ${totalCount} tasks completed`}
          </p>
        </header>

        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-6 mb-6">
          <InputForm onAddTask={addTask} />
        </div>

        <div className="space-y-3">
          {tasks.length === 0 ? (
            <div className="text-center py-12 text-slate-400">
              <svg
                className="w-16 h-16 mx-auto mb-4 opacity-50"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
              <p>Your task list is empty</p>
            </div>
          ) : (
            tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onDelete={deleteTask}
                onToggleComplete={toggleComplete}
                onUpdate={updateTask}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
