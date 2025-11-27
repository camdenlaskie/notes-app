"use client";
import { createContext, useState, useEffect, ReactNode } from "react";
import { Note } from "../notes/create-note";
import { redirect } from "next/navigation";
interface NotesContextType {
  notes: Note[];
  setNotes: React.Dispatch<React.SetStateAction<Note[]>>;
  addNote: (note: Note) => void;
  deleteNote: (id: string) => void;
  updateNote: (id: string, updatedNote: Partial<Note>) => void;
}

const NotesContext = createContext<NotesContextType>({} as NotesContextType);

export function NotesProvider({ children }: { children: ReactNode }) {
  // Load notes from localStorage using lazy initialization
  const [notes, setNotes] = useState<Note[]>(() => {
    if (typeof window === "undefined") return [];
    const storedNotes = localStorage.getItem("notes");
    if (storedNotes) {
      try {
        return JSON.parse(storedNotes);
      } catch (error) {
        console.error("Error loading notes from localStorage:", error);
        return [];
      }
    }
    return [];
  });

  // Save notes to localStorage whenever notes change
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  const addNote = (note: Note) => {
    setNotes((prevNotes) => [...prevNotes, note]);
  };

  const deleteNote = (id: string) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
    redirect("/");
  };

  const updateNote = (id: string, updatedNote: Partial<Note>) => {
    setNotes((prevNotes) =>
      prevNotes.map((note) =>
        note.id === id ? { ...note, ...updatedNote } : note
      )
    );
  };

  return (
    <NotesContext.Provider
      value={{ notes, setNotes, addNote, deleteNote, updateNote }}
    >
      {children}
    </NotesContext.Provider>
  );
}

export default NotesContext;
