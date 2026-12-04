"use client";

import { login } from "@/app/_lib/auth/login";
import { useActionState } from "react";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, {});

  return (
    <div className="m-10">
      <form action={action}>
        <label className="flex flex-col gap-2 w-full">
          email
          <input className="bg-slate-600 px-2 py-1 rounded-md" name="email" />
        </label>
        <label className="flex flex-col gap-2 w-full">
          password
          <input
            className="bg-slate-600 px-2 py-1 rounded-md"
            name="password"
            type="password"
          />
        </label>
        <button className="px-2 py-1 rounded-md bg-slate-700 cursor-pointer">
          login
        </button>
      </form>
    </div>
  );
}
