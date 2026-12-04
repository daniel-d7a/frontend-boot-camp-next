"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { noteSchema } from "./schemas/noteSchema";

export type NoteFromState = {
  success: boolean;
  error: string;
  errors: {
    title: string;
    content: string;
  };
};

type Note = {
  title: string;
  content: string;
};

async function createNote(data: Note) {
  // validation
  let validatedNote;

  try {
    validatedNote = await noteSchema.validate(data);
  } catch (e: any) {
    return {
      success: false,
      errors: {
        title: e?.message,
        content: e?.message,
        main: "",
      },
    };
  }

  const res = await fetch("http://localhost:3000/api/notes", {
    method: "post",
    body: JSON.stringify(validatedNote),
    headers: {
      "Content-type": "application/json",
    },
  });

  const resData = await res.json();
  console.log("res", resData);
  

  if (!resData.ok) {
    return {
      success: false,
      errors: {
        title: "",
        content: "",
        main: resData.error,
      },
    };
  }

  // updateTag("notes");

  return redirect("/notes");
}

export async function createNoteFromFormData(_prev: any, data: FormData) {
  const noteData = Object.fromEntries(data) as Note;
  return await createNote(noteData);
}

export async function createNoteFromObject(data: Note) {
  return await createNote(data);
}
