import { useState } from "react";

export default function TodoItem({
    todo,
    onDelete,
    onToggle,
    onEdit,
    onSave,
}) {
    const [text, setText] = useState(todo.text);

    return (
        <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
            {todo.isEditing ? (
                <>
                    <input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                    <button onClick={() => onSave(todo.id, text)}>💾</button>
                </>
            ) : (
                <>
                    <span onClick={() => onToggle(todo.id)}>
                        {todo.text}
                    </span>
                    <div>
                        <button onClick={() => onEdit(todo.id)}>✏️</button>
                        <button onClick={() => onDelete(todo.id)}>🗑️</button>
                    </div>
                </>
            )}
        </div>
    );
}