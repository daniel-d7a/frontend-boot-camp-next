"use client";

import { useEffect, useState } from "react";
import Test from "./TestServer";
import TestClient from "./TestClient";

export default function ClientComponent() {
  console.log("test client");

  const [counter, setCounter] = useState(0);
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/contacts")
      .then((res) => res.json())
      .then((data) => setContacts(data));
  }, []);

  return (
    <>
      <p className="text-5xl">client</p>

      {/* <p>{window.document.title}</p> */}

      {/* <p>count of contacts = {contacts.length}</p>

      <button onClick={() => setCounter((c) => c + 1)}>
        counter is {counter}
      </button> */}
      <TestClient from="client" />
      <Test from="client" />
    </>
  );
}
