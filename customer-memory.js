const fs = require("fs");
const path = require("path");
const memoryFile = path.join(__dirname, "data", "customer-memory.json");

function readMemory() {
  try {
    if (!fs.existsSync(memoryFile)) fs.writeFileSync(memoryFile, "{}");
    return JSON.parse(fs.readFileSync(memoryFile, "utf8"));
  } catch (error) {
    console.error("Memory Read Error:", error.message);
    return {};
  }
}

function saveMemory(memory) {
  fs.writeFileSync(memoryFile, JSON.stringify(memory, null, 2));
}

function getCustomerMemory(phone) {
  const memory = readMemory();
  return memory[phone] || { messages: [], name: "", budget: "", preferences: [] };
}

function saveCustomerMessage(phone, role, message) {
  if (!phone || !message) return;
  const memory = readMemory();
  if (!memory[phone]) memory[phone] = { messages: [], name: "", budget: "", preferences: [] };
  memory[phone].messages.push({ role, message, time: new Date().toISOString() });
  memory[phone].messages = memory[phone].messages.slice(-20);
  saveMemory(memory);
}

function updateCustomerProfile(phone, updates) {
  if (!phone || !updates) return;
  const memory = readMemory();
  if (!memory[phone]) memory[phone] = { messages: [], name: "", budget: "", preferences: [] };
  Object.assign(memory[phone], updates);
  saveMemory(memory);
}

module.exports = { getCustomerMemory, saveCustomerMessage, updateCustomerProfile };
