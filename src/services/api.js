// services/api.js
// Mock API — set BASE_URL to your real endpoint when available.

const BASE_URL = ""; // e.g. "https://api.yourservice.com"

/**
 * Fetch circuit components.
 * Returns mock data when BASE_URL is empty.
 */
export async function fetchComponents() {
  if (!BASE_URL) {
    // Simulate network delay
    await new Promise((res) => setTimeout(res, 600));
    return [
      { id: 1, name: "Resistor",    symbol: "Ω",  description: "Limits current flow" },
      { id: 2, name: "Capacitor",   symbol: "||", description: "Stores electrical energy" },
      { id: 3, name: "Diode",       symbol: "▷|", description: "Allows one-way current" },
      { id: 4, name: "Transistor",  symbol: "⊿",  description: "Amplifies or switches signals" },
    ];
  }

  const response = await fetch(`${BASE_URL}/components`);
  if (!response.ok) throw new Error(`API error: ${response.status}`);
  return response.json();
}
