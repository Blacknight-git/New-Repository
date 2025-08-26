import React, { useState } from "react";

export default function TicketGenerator() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [className, setClassName] = useState("");
  const [tickets, setTickets] = useState([]);

  const generateTicket = () => {
    if (!name || !age || !className) {
      alert("Please fill all fields!");
      return;
    }

    const newTicket = {
      name,
      age,
      className,
    };

    setTickets([...tickets, newTicket]);
    setName("");
    setAge("");
    setClassName("");
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />

      <input
        type="number"
        placeholder="Enter Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <br />

      <input
        type="text"
        placeholder="Enter Class"
        value={className}
        onChange={(e) => setClassName(e.target.value)}
      />
      <br />

      <button onClick={generateTicket}>Generate Ticket</button>

      <div style={{ marginTop: "20px" }}>
        {tickets.map((t) => (
          <div
            key={t.id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              margin: "10px 0",
              borderRadius: "8px",
              background: "#fff",
            }}
          >
            <h3>Ticket {t.id}</h3>
            <p><b>Name:</b> {t.name}</p>
            <p><b>Age:</b> {t.age}</p>
            <p><b>Class:</b> {t.className}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
