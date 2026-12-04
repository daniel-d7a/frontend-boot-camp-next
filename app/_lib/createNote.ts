"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import * as yup from "yup";

export type NoteFromState = {
  success: boolean;
  error: string;
  errors: {
    title: string;
    content: string;
  };
};

const noteSchema = yup.object({
  title: yup.string().required("title is required"),
  content: yup.string().max(1000),
});

export async function createNote(_prev: any, data: FormData) {
  const noteData = Object.fromEntries(data);
  // validation
  let validatedNote;

  try {
    validatedNote = await noteSchema.validate(noteData);
  } catch (e: any) {
    return {
      success: false,
      errors: {
        title: e?.message,
        content: e?.message,
      },
      error: "",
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

  if (!resData.ok) {
    return {
      success: false,
      error: resData.error,
      errors: { title: "", content: "" },
    };
  }

  updateTag("notes");

  return redirect("/notes");
}
