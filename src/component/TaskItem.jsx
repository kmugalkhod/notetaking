import { useState, useCallback, useRef, useEffect } from "react";

export const TaskItem = ({ task, onDelete, onToggleComplete, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(task.taskName);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleEditChange = useCallback((e) => {
    setEditValue(e.target.value);
  }, []);

  const handleStartEdit = useCallback(() => {
    setEditValue(task.taskName);
    setIsEditing(true);
  }, [task.taskName]);

  const handleSave = useCallback(() => {
    if (editValue.trim()) {
      onUpdate(task.id, editValue);
      setIsEditing(false);
    }
  }, [editValue, onUpdate, task.id]);

  const handleCancel = useCallback(() => {
    setEditValue(task.taskName);
    setIsEditing(false);
  }, [task.taskName]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter") {
        handleSave();
      } else if (e.key === "Escape") {
        handleCancel();
      }
    },
    [handleSave, handleCancel]
  );

  const handleDelete = useCallback(() => {
    onDelete(task.id);
  }, [onDelete, task.id]);

  const handleToggleComplete = useCallback(() => {
    onToggleComplete(task.id);
  }, [onToggleComplete, task.id]);

  return (
    <div
      className={`group bg-white rounded-2xl shadow-md shadow-slate-200/50
                  border border-slate-100 p-4
                  hover:shadow-lg hover:shadow-slate-200/50
                  transition-all duration-200
                  ${task.isComplete ? "opacity-75" : ""}`}
      role="listitem"
    >
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={handleToggleComplete}
          className={`flex-shrink-0 w-6 h-6 rounded-full border-2
                     flex items-center justify-center
                     transition-all duration-200
                     focus:outline-none focus:ring-2 focus:ring-violet-500/50
                     ${
                       task.isComplete
                         ? "bg-gradient-to-r from-emerald-500 to-teal-500 border-transparent"
                         : "border-slate-300 hover:border-violet-400"
                     }`}
          aria-label={task.isComplete ? "Mark as incomplete" : "Mark as complete"}
          aria-pressed={task.isComplete}
        >
          {task.isComplete && (
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          {isEditing ? (
            <input
              ref={inputRef}
              type="text"
              value={editValue}
              onChange={handleEditChange}
              onKeyDown={handleKeyDown}
              className="w-full px-3 py-2 text-slate-700
                        bg-slate-50 border border-slate-200 rounded-lg
                        focus:outline-none focus:ring-2 focus:ring-violet-500/50
                        focus:border-violet-500 focus:bg-white
                        transition-all duration-200"
              aria-label="Edit task name"
            />
          ) : (
            <span
              className={`block truncate text-slate-700
                         ${task.isComplete ? "line-through text-slate-400" : ""}`}
            >
              {task.taskName}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {isEditing ? (
            <>
              <button
                type="button"
                onClick={handleSave}
                className="p-2 text-emerald-600 hover:text-emerald-700
                          hover:bg-emerald-50 rounded-lg
                          focus:outline-none focus:ring-2 focus:ring-emerald-500/50
                          transition-all duration-200"
                aria-label="Save changes"
              >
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
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="p-2 text-slate-500 hover:text-slate-700
                          hover:bg-slate-100 rounded-lg
                          focus:outline-none focus:ring-2 focus:ring-slate-500/50
                          transition-all duration-200"
                aria-label="Cancel editing"
              >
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
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={handleStartEdit}
                className="p-2 text-slate-500 hover:text-violet-600
                          hover:bg-violet-50 rounded-lg
                          focus:outline-none focus:ring-2 focus:ring-violet-500/50
                          transition-all duration-200"
                aria-label="Edit task"
              >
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
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="p-2 text-slate-500 hover:text-red-600
                          hover:bg-red-50 rounded-lg
                          focus:outline-none focus:ring-2 focus:ring-red-500/50
                          transition-all duration-200"
                aria-label="Delete task"
              >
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
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
