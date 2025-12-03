import fs from "fs/promises";
import path from "path";
import { sortNotes } from "./sorting";

const filePath = path.join(__dirname, "../data/notes.json");

async function readNotes(): Promise<any[]> {
  try {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data);
  } catch {
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, "[]");
    return [];
  }
}

async function writeNotes(notes: any[]) {
  await fs.writeFile(filePath, JSON.stringify(notes, null, 2));
}

export async function getNotes(sortBy?: string) {
  const notes = await readNotes();
  return sortBy ? sortNotes(notes, sortBy) : notes;
}

export async function getNote(id: string) {
  const notes = await readNotes();
  return notes.find(n => n.id === id);
}

export async function createNote(note: any) {
  const notes = await readNotes();
  const newNote = {
    id: Date.now().toString(),
    title: note.title || "Untitled",
    content: note.content || "",
    date: note.date || new Date().toISOString()
  };
  notes.push(newNote);
  await writeNotes(notes);
  return newNote;
}

export async function updateNote(id: string, newData: any) {
  const notes = await readNotes();
  const index = notes.findIndex(n => n.id === id);
  if (index === -1) return null;

  notes[index] = { ...notes[index], ...newData };
  await writeNotes(notes);

  return notes[index];
}

export async function deleteNote(id: string) {
  const notes = await readNotes();
  const index = notes.findIndex(n => n.id === id);
  if (index === -1) return false;
  const filtered = notes.filter(n => n.id !== id);
  await writeNotes(filtered);
  return true;
}
