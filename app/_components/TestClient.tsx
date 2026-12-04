"use client";

export default function TestClient({ from }: { from: string }) {
  console.log(`testing client from ${from}`);

  // console.log(window.document.title);

  return (
    <>
      <p>I am test client in {from}</p>
    </>
  );
}
