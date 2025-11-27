"use client";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { useContext } from "react";
import NotesContext from "@/components/contexts/notesContext";
import Link from "next/link";
import { Button } from "./button";
import { PencilIcon } from "lucide-react";
const Navbar = () => {
  const { notes } = useContext(NotesContext);

  return (
    <Sidebar>
      <Link href="/">
        <SidebarHeader className="text-2xl font-bold">Notes</SidebarHeader>
      </Link>
      <SidebarContent>
        <SidebarMenu>
          {notes.map((note) => (
            <Link href={`${note.id}`} key={note.id}>
              <SidebarMenuItem
                key={note.id}
                className="pl-7  hover:bg-muted text-md font-semibold"
              >
                {note.title}
              </SidebarMenuItem>
            </Link>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Link href="/" className="w-full">
          <Button
            variant="ghost"
            className="w-full justify-end text-md font-semibold"
          >
            <span className="flex items-center gap-2">
              <PencilIcon className="w-4 h-4" />
              Create New Note
            </span>
          </Button>
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
};

export default Navbar;
