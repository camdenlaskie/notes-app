import React, { useState, useContext } from "react";
import { Note } from "./create-note";
import { marked } from "marked";
import { Separator } from "../ui/separator";
import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import NotesContext from "../contexts/notesContext";
import LiveMarkdownEditor from "./live-markdown";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from "../ui/alert-dialog";
import { TrashIcon } from "lucide-react";
interface ViewNoteProps {
  note: Note;
}

const ViewNote = ({ note }: ViewNoteProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editedContent, setEditedContent] = useState(note.content);
  const [editedTitle, setEditedTitle] = useState(note.title);
  const { updateNote, deleteNote } = useContext(NotesContext);

  const handleSaveTitle = () => {
    updateNote(note.id, { title: editedTitle });
    setIsEditingTitle(false);
  };

  const handleSave = () => {
    updateNote(note.id, { title: editedTitle, content: editedContent });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedContent(note.content);
    setEditedTitle(note.title);
    setIsEditing(false);
    setIsEditingTitle(false);
  };

  return (
    <>
      <div className="mt-5">
        {isEditingTitle ? (
          <Input
            className="text-4xl font-bold mb-4"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            onBlur={handleSaveTitle}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSaveTitle();
              }
            }}
            autoFocus
          />
        ) : (
          <h1
            className="text-4xl font-bold mb-4 cursor-pointer"
            onClick={() => setIsEditingTitle(true)}
          >
            {note.title}
          </h1>
        )}
      </div>
      <Separator />
      <div>
        {isEditing ? (
          note.useMarkdown ? (
            <LiveMarkdownEditor
              value={editedContent}
              onChange={setEditedContent}
            />
          ) : (
            <Textarea
              rows={20}
              className="min-h-80 w-full"
              value={editedContent}
              onChange={(e) => setEditedContent(e.target.value)}
            />
          )
        ) : (
          <div
            className="mt-10 cursor-pointer"
            onClick={() => setIsEditing(true)}
          >
            {note.useMarkdown ? (
              <div
                className="prose prose-sm max-w-none dark:prose-invert"
                dangerouslySetInnerHTML={{ __html: marked(note.content) }}
              />
            ) : (
              <div className="whitespace-pre-wrap text-foreground">
                {note.content}
              </div>
            )}
          </div>
        )}
      </div>
      {isEditing && (
        <div className="flex gap-2 mt-4">
          <Button onClick={handleSave}>Save</Button>
          <Button variant="outline" onClick={handleCancel}>
            Cancel
          </Button>
        </div>
      )}
      <AlertDialog>
        <AlertDialogTrigger asChild className="w-30 mt-20">
          <Button variant="destructive">Delete Note</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => deleteNote(note.id)} asChild>
              <Button variant="destructive">
                <TrashIcon className="w-4 h-4" />
                Delete
              </Button>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default ViewNote;
