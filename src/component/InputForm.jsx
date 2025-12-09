import { useState, useCallback } from "react";

export const InputForm = ({ onAddTask }) => {
  const [inputValue, setInputValue] = useState("");

  const handleInputChange = useCallback((e) => {
    setInputValue(e.target.value);
  }, []);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (!inputValue.trim()) return;

      onAddTask(inputValue);
      setInputValue("");
    },
    [inputValue, onAddTask]
  );

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter") {
        handleSubmit(e);
      }
    },
    [handleSubmit]
  );

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <label htmlFor="task-input" className="sr-only">
        Add a new task
      </label>
      <input
        type="text"
        id="task-input"
        name="task"
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        placeholder="What needs to be done?"
        autoComplete="off"
        className="flex-1 px-4 py-3 text-slate-700 placeholder-slate-400
                   bg-slate-50 border border-slate-200 rounded-xl
                   focus:outline-none focus:ring-2 focus:ring-violet-500/50
                   focus:border-violet-500 focus:bg-white
                   transition-all duration-200"
        aria-label="New task input"
      />
      <button
        type="submit"
        disabled={!inputValue.trim()}
        className="px-6 py-3 font-medium text-white
                   bg-gradient-to-r from-violet-600 to-indigo-600
                   rounded-xl shadow-lg shadow-violet-500/25
                   hover:shadow-xl hover:shadow-violet-500/30
                   hover:from-violet-500 hover:to-indigo-500
                   focus:outline-none focus:ring-2 focus:ring-violet-500/50
                   focus:ring-offset-2
                   disabled:opacity-50 disabled:cursor-not-allowed
                   disabled:hover:shadow-lg
                   active:scale-[0.98]
                   transition-all duration-200"
        aria-label="Add task"
      >
        <span className="flex items-center gap-2">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
          Add
        </span>
      </button>
    </form>
  );
};
