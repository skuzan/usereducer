import { useState } from "react";
import { TODO_ACTIONS } from "./helper/data";

function TodoItem({ todo, dispatch }) {

const [isEditing, setIsEditing] = useState(false);
const [editText, setEditText] = useState(todo.text)

const handleEdit = () => {
  if (editText.trim()) {
    dispatch({
      type: TODO_ACTIONS.UPDATE_TODO,
      payload: {
        id: todo.id,
        text: editText,
      },
    });
  }
  setIsEditing(false);
}

const handleKeyDown = (e) => {
  if(e.key === 'Enter') handleEdit();
  if(e.key === 'Escape') {
    
    setEditText(todo.text);
    setIsEditing(false);

  }
}


  return (
    <li className={`todo-item${todo.completed ? ' completed' : ''}`}>
      <label>
        <input type="checkbox" checked={todo.completed} onChange={
          () => dispatch({ type: TODO_ACTIONS.TOGGLE_TODO, payload: todo.id })
        }/>
          {isEditing ? ( <span>
            <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus/> 
          </span>): (<span onDoubleClick={() => setIsEditing(true)}>{todo.text}</span>)}
        
      </label>
      <div className="todo-actions">
        <button className="btn-icon" type="button" title="Edit" onClick={() => setIsEditing(true)}>
          ✏️
        </button>
        <button className="btn-icon" type="button" title="Delete" onClick={() => dispatch({ type: TODO_ACTIONS.DELETE_TODO, payload: todo.id })}>
          🗑️
        </button>
      </div>
    </li>
  );
}

export default TodoItem;
