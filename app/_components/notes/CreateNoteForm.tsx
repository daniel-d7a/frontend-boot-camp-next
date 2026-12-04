"use client";

import { createNote } from "@/app/_lib/createNote";
import { useFormState } from "react-dom";
import CreateNoteButton from "./CreateNoteButton";
import { useActionState } from "react";

export default function CreateNoteForm() {
  /// loading state ✅
  // error state

  const [state, action] = useActionState<any, FormData>(createNote, {});

  console.log("state", state);

  return (
    <>
      <div className="bg-slate-800 p-4">
        <form action={action} className="flex flex-col gap-4 items-start">
          <label className="flex flex-col gap-2 w-full">
            Title
            <input
              className="bg-slate-600 px-2 py-1 rounded-md"
              name="title"
            />
            {state.errors?.title && <span>{state.errors.title}</span>}
          </label>
          <label className="flex flex-col gap-2 w-full">
            Content
            <textarea
              className="bg-slate-600 px-2 py-1 rounded-md"
              name="content"
              rows={4}
            ></textarea>
            {state.errors?.content && <span>{state.errors.content}</span>}
          </label>
          <CreateNoteButton />
        </form>
        {typeof state.error == "string" && <span>{state.error}</span>}
      </div>
    </>
  );
}
