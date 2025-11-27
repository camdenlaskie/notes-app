"use client";
import { useParams } from "next/navigation";
import { useContext } from "react";
import NotesContext from "@/components/contexts/notesContext";
import ViewNote from "@/components/notes/view-note";
import { Note } from "@/components/notes/create-note";
export default function NotePage() {
  const { id } = useParams();
  const { notes } = useContext(NotesContext);
  const note = notes.find((note) => note.id === id) as Note;

  return (
    <div className="flex flex-col w-full min-h-screen pt-20 px-10">
      {!note ? (
        <div className="w-full max-w-2xl mt-10 flex justify-center">
          <h1 className="text-2xl font-bold">Note not found</h1>
        </div>
      ) : (
        <ViewNote note={note} />
      )}
    </div>
  );
}
