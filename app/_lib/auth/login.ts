"use server";

import { cookies } from "next/headers";

export async function login(_prev: any, data: FormData) {
  const userData = Object.fromEntries(data);

  const res = await fetch("http://localhost:3000/api/auth/login", {
    method: "POST",
    body: JSON.stringify(userData),
    headers: {
      "Content-type": "application/json",
    },
  });

  const resData = await res.json();
  console.log(resData);

  (await cookies()).set("user_token", resData.token, {
    httpOnly: true,
    secure: false,
    maxAge: 1000 * 60 * 60 * 24 * 7,
    sameSite: "lax",
  });

  return resData.user;
}
