import { useReducer, useState } from "react";
import { TODO_ACTIONS, todoInitialState } from "./helper/data";
import TodoItem from "./TodoItem";

function todoReducer(state, action) {
  switch (action.type) {
    case TODO_ACTIONS.ADD_TODO:
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: Date.now(),
            text: action.payload,
            completed: false,
          },
        ],
      };

    case TODO_ACTIONS.SET_FILTER:
      return {
        ...state,
        filter: action.payload,
      };

    case TODO_ACTIONS.DELETE_TODO:
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };

    case TODO_ACTIONS.UPDATE_TODO:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, text: action.payload.text }
            : todo
        ),
      };

    case TODO_ACTIONS.TOGGLE_TODO:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      };

      case TODO_ACTIONS.CLEAR_COMPLETED:
        return {
          ...state,
          todos: state.todos.filter((todo) => !todo.completed),
        };


    default:
      return state;
  }
}

function TodoApp() {
  const [state, dispatch] = useReducer(todoReducer, todoInitialState);
  const [inputValue, setInputValue] = useState("");

  const filteredTodos = state.todos.filter((todo) => {
    if (state.filter === "active") return !todo.completed;
    if (state.filter === "completed") return todo.completed;
    return true;
  });

  const stats = {
    total: state.todos.length,
    active: state.todos.filter((todo) => !todo.completed).length,
    completed: state.todos.filter((todo) => todo.completed).length,
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      dispatch({ type: TODO_ACTIONS.ADD_TODO, payload: inputValue.trim() });
      setInputValue("");
    }
  };

  return (
    <section className="card card--todo">
      <div className="card__title">
        <span className="card__icon" aria-hidden="true">
          🗒️
        </span>
        <h2>Todo App with useReducer</h2>
      </div>
      <form onSubmit={handleSubmit} className="todo__input">
        <div className="todo__input">
          <input
            type="text"
            placeholder="Add a new task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button className="btn btn--primary" type="submit">
            Add
          </button>
        </div>
      </form>
      <div className="todo__filters">
        {["all", "active", "completed"].map((filter) => (
          <button
            key={filter}
            className={`btn btn--ghost${
              state.filter === filter ? " btn--active" : ""
            }`}
            type="button"
            onClick={() =>
              dispatch({ type: TODO_ACTIONS.SET_FILTER, payload: filter })
            }
          >
            {filter === "all" && "📋 All"}
            {filter === "active" && "⏳ Active"}
            {filter === "completed" && "✅ Completed"}
          </button>
        ))}
      </div>
      <div className="todo__summary">
        <span>Total: {stats.total}</span>
        <span>Active: {stats.active}</span>
        <span>Completed: {stats.completed}</span>
      </div>
      <ul className="todo__list">
        {filteredTodos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} dispatch={dispatch} />
        ))}
      </ul>
      <button className="btn btn--danger todo__clear" type="button" onClick={() => dispatch({ type: TODO_ACTIONS.CLEAR_COMPLETED })}>
        🧹 Clear Completed ({stats.completed})
      </button>
    </section>
  );
}

export default TodoApp;
