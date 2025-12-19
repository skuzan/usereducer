
import { useState } from 'react';
import './App.css';
import BasicReducer from './BasicReducer';
import TodoApp from './TodoApp';
import StateVsReducer from './StateVsReducer';
import ShoppingCart from './ShoppingCart';

function App() {
  const [activeTab, setActiveTab] = useState('todo');

  const tabs = [
    { key: 'state', label: '⚔️ State vs Reducer' },
    { key: 'basic', label: '🔢 Basic Reducer' },
    { key: 'todo', label: '🗒️ Todo App' },
    { key: 'cart', label: '🛒 Shopping Cart' },
  ];

  const renderTab = () => {
    switch (activeTab) {
      case 'state':
        return <StateVsReducer />;
      case 'basic':
        return <BasicReducer />;
      case 'todo':
        return <TodoApp />;
      case 'cart':
        return <ShoppingCart />;
      default:
        return <TodoApp />;
    }
  };

  return (
    <div className="shell">
      <header className="hero">
        <div className="hero__title">
          <span className="hero__icon" aria-hidden="true">
            ⚡️
          </span>
          <div>
            <h1>useReducer - Complex State Management</h1>
            <p>State yönetiminde bir sonraki seviye</p>
          </div>
        </div>
      </header>
      <nav className="tabs">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`tab${activeTab === tab.key ? ' tab--active' : ''}`}
            type="button"
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </nav>
      <main className="panel">
        {renderTab()}
      </main>
      <footer className="footer">
        useReducer - Complex State Management | React Hooks
        <span>2025</span>
      </footer>
    </div>
  );
}

export default App;
