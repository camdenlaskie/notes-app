"use client";
import CreateNote from "@/components/notes/create-note";
export default function Home() {
  return (
    <div className="flex flex-col justify-center items-center w-full min-h-screen">
      <CreateNote />
    </div>
  );
}
