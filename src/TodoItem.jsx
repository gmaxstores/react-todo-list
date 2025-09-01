export function TodoItem({completed, id, title, toggleTodo, deleteTodo}) {
    return (
        <li >
            <label>
            <input type="checkbox" onChange={e => toggleTodo(id, e.target.checked)} checked={completed} />
            {title}
            </label>
            <button className="delete-btn" onClick={() => deleteTodo(id)}>Delete</button>
        </li>
    )
}