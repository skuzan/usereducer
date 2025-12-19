import { useReducer } from "react";

const initialState = {
  count: 0,
  step: 1,
};

function counterReducer(state, action) {
  switch (action.type) {
    case "INCREMENT":
      return {
        ...state,
        count: state.count + state.step,
      };

    case "DECREMENT":
      return {
        ...state,
        count: state.count - state.step,
      };
    case "RESET":
      return {
        ...state,
        count: 0,
      };
    case "SET_STEP":
      return {
        ...state,
        step: action.payload,
      };
    case "SET_COUNT":
      return {
        ...state,
        count: action.payload,
      };
    case "INCREMENT_BY":
      return {
        ...state,
        count: state.count + action.payload,
      };

    default:
      return state;
  }
}

function BasicReducer() {
  const [state, dispatch] = useReducer(counterReducer, initialState);

  return (
    <section className="card">
      <div className="card__title">
        <span className="card__icon" aria-hidden="true">
          🔢
        </span>
        <h2>Basic Counter with useReducer</h2>
      </div>
      <div className="counter">{state.count}</div>
      <div className="controls">
        <div className="controls__buttons">
          <button
            className="btn btn--primary"
            type="button"
            onClick={() => dispatch({ type: "DECREMENT" })}
          >
            Decrease
          </button>
          <button
            className="btn btn--danger"
            type="button"
            onClick={() => dispatch({ type: "RESET" })}
          >
            Reset
          </button>
          <button
            className="btn btn--primary"
            type="button"
            onClick={() => dispatch({ type: "INCREMENT" })}
          >
            Increase
          </button>
        </div>
        <label className="step">
          <span>Step Value:</span>
          <input
            className="step__input"
            type="number"
            placeholder="1"
            inputMode="numeric"
            value={state.step}
            onChange={(e) =>
              dispatch({ type: "SET_STEP", payload: Number(e.target.value) })
            }
          />
        </label>
      </div>
      <section className="payload">
        <div className="payload__title">
          <span className="payload__icon" aria-hidden="true">
            📦
          </span>
          <h3>Payload Examples</h3>
        </div>
        <div className="payload__buttons">
          <button
            className="btn btn--ghost"
            type="button"
            onClick={() => dispatch({ type: "INCREMENT_BY", payload: 5 })}
          >
            Add +5
          </button>
          <button
            className="btn btn--ghost"
            type="button"
            onClick={() => dispatch({ type: "INCREMENT_BY", payload: 10 })}
          >
            Add +10
          </button>
          <button
            className="btn btn--ghost"
            type="button"
            onClick={() => dispatch({ type: "SET_COUNT", payload: 100 })}
          >
            Set to 100
          </button>
        </div>
      </section>
    </section>
  );
}

export default BasicReducer;
