import { Request, Response } from "express";
import * as NotesService from "../services/notes.service";

export const getNotes = async (req: Request, res: Response) => {
  const sortBy = req.query.sort as string | undefined;
  const notes = await NotesService.getNotes(sortBy);
  res.json(notes);
};

export const getNote = async (req: Request, res: Response) => {
  const note = await NotesService.getNote(req.params.id);
  note ? res.json(note) : res.status(404).json({ message: "Note not found" });
};

export const createNote = async (req: Request, res: Response) => {
  const note = await NotesService.createNote(req.body);
  res.status(201).json(note);
};

export const updateNote = async (req: Request, res: Response) => {
  const note = await NotesService.updateNote(req.params.id, req.body);
  if (!note) return res.status(404).json({ message: "Note not found" });
  res.json(note);
};

export const deleteNote = async (req: Request, res: Response) => {
  const ok = await NotesService.deleteNote(req.params.id);
  if (!ok) return res.status(404).json({ message: "Note not found" });
  res.json({ message: "Deleted" });
};
