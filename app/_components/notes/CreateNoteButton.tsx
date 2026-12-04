"use client";

import { useFormStatus } from "react-dom";

export default function CreateNoteButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className="px-2 py-1 rounded-md bg-slate-700 cursor-pointer"
    >
      {pending ? "creating..." : "create"}
    </button>
  );
}
