"use client";

import { useState, useEffect } from "react";

export default function ClientsPage() {
  const [clients, setClients] = useState<string[]>([]);
  const [name, setName] = useState("");


  useEffect(() => {
    async function loadClients() {
      const response = await fetch("/api/clients");
      const data = await response.json();
      setClients(data);
    }
    loadClients();
  }, []);

  async function addClient() {
    if (name === "" || clients.includes(name)) return;

    const response = await fetch("/api/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });
    if (!response.ok) return;

    setClients(await response.json());
    setName("");
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold text-blue-600">Clients List</h1>

      <input
        className="mt-4 border p-2"
        placeholder="Client name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button className="ml-2 bg-blue-600 p-2 text-white" onClick={addClient}>
        Add
      </button>

      <ul className="mt-4 list-disc pl-5">
        {clients.map((client) => (
          <li key={client}>{client}</li>
        ))}
      </ul>
    </div>
  );
}