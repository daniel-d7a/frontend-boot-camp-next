import TestClient from "./TestClient";
import Test from "./TestServer";

export default async function ServerComponent() {
  console.log("test server");

  const res = await fetch("http://localhost:3000/contacts");
  const data = await res.json();

  return (
    <>
      <p className="text-5xl">server</p>
      {/* <p>{document.title}</p> */}
      <p>count of contacts = {data.length}</p>
      <TestClient from="server" />
      <Test from="server" />
    </>
  );
}
