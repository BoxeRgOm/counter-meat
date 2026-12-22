import { useState } from 'react';
import data from './items.json';
import ItemRow from './ItemRow.jsx';

const { tabs } = data;

// { cold: {닭안심: 0, ...}, frozen: {...} }
const initialCounts = () =>
  Object.fromEntries(
    tabs.map((t) => [t.id, Object.fromEntries(t.items.map((name) => [name, 0]))])
  );

export default function App() {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const [counts, setCounts] = useState(initialCounts);

  const active = tabs.find((t) => t.id === activeId);

  const change = (name, delta) =>
    setCounts((prev) => ({
      ...prev,
      [activeId]: {
        ...prev[activeId],
        [name]: Math.max(0, prev[activeId][name] + delta),
      },
    }));

  const reset = () => {
    if (window.confirm('모든 수량을 초기화할까요?')) setCounts(initialCounts());
  };

  return (
    <>
      <header>
        <div className="tabs">
          {tabs.map((t) => (
            <button
              key={t.id}
              className={'tab' + (t.id === activeId ? ' active' : '')}
              onClick={() => setActiveId(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button id="refresh" onClick={reset}>refresh</button>
      </header>
      <ul>
        {active.items.map((name) => (
          <ItemRow
            key={name}
            name={name}
            count={counts[activeId][name]}
            onChange={(d) => change(name, d)}
          />
        ))}
      </ul>
    </>
  );
}
