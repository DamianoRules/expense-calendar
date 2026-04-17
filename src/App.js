import { useState } from "react";

export default function App() {
  const [items, setItems] = useState([]);

  const addItem = () => {
    const name = prompt("Nome spesa");
    const amount = prompt("Importo");
    const day = prompt("Giorno (1-31)");

    if (!name || !day) return;

    setItems([
      ...items,
      {
        id: Date.now(),
        name,
        amount,
        day: Number(day),
        done: false
      }
    ]);
  };

  const toggleDone = (id) => {
    setItems(items.map(i =>
      i.id === id ? { ...i, done: !i.done } : i
    ));
  };

  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  return (
    <div style={{ padding: 20 }}>
      <h1>📅 Calendario Spese</h1>

      <button onClick={addItem}>+ Aggiungi spesa</button>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(7, 1fr)",
        gap: 5,
        marginTop: 20
      }}>
        {days.map(day => {
          const dayItems = items.filter(i => i.day === day);

          return (
            <div key={day} style={{
              border: "1px solid #ccc",
              minHeight: 80,
              padding: 5
            }}>
              <strong>{day}</strong>

              {dayItems.map(i => (
                <div key={i.id}>
                  <input
                    type="checkbox"
                    checked={i.done}
                    onChange={() => toggleDone(i.id)}
                  />
                  {i.name} (€{i.amount})
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
