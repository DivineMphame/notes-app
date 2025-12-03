export function sortNotes(notes: any[], criteria: string) {
  if (criteria === "title") {
    return notes.sort((a, b) => a.title.localeCompare(b.title));
  }

  if (criteria === "date") {
    return notes.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }

  return notes;
}
