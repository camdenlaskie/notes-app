import React, { useContext, useState } from "react";
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldSeparator,
} from "../ui/field";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Switch } from "../ui/switch";
import LiveMarkdownEditor from "./live-markdown";
import { Button } from "../ui/button";
import { v4 as uuidv4 } from "uuid";
import NotesContext from "../contexts/notesContext";
export interface Note {
  id: string;
  title: string;
  content: string;
  useMarkdown: boolean;
}

const CreateNote = () => {
  const [useMarkdown, setUseMarkdown] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const { addNote } = useContext(NotesContext);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const note: Note = {
      id: uuidv4(),
      title: title,
      content: content,
      useMarkdown: useMarkdown,
    };

    addNote(note);

    setTitle("");
    setContent("");
    setUseMarkdown(false);
  };

  return (
    <>
      <div>
        <h1 className="text-4xl font-bold">Create A Note</h1>
      </div>
      <div className="w-full max-w-2xl mt-10">
        <form onSubmit={handleSubmit}>
          <FieldSet>
            <FieldGroup>
              <Field orientation="horizontal" className="justify-end">
                <div className="flex items-center gap-2 ml-auto">
                  <Switch
                    id="markdown-toggle"
                    className="data-[state=checked]:bg-green-500 w-8"
                    checked={useMarkdown}
                    onCheckedChange={setUseMarkdown}
                  />
                  <FieldLabel htmlFor="markdown-toggle">
                    Use Markdown
                  </FieldLabel>
                </div>
              </Field>
              <Field>
                <FieldLabel>Note Title</FieldLabel>
                <Input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </Field>
              <FieldSeparator />
              <Field>
                <FieldLabel>Note </FieldLabel>
                {useMarkdown ? (
                  <LiveMarkdownEditor value={content} onChange={setContent} />
                ) : (
                  <Textarea
                    rows={10}
                    className="min-h-40"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                  />
                )}
              </Field>
              <Field orientation="horizontal" className="justify-end mt-10">
                <Button type="submit">Add Note</Button>
              </Field>
            </FieldGroup>
          </FieldSet>
        </form>
      </div>
    </>
  );
};
export default CreateNote;
