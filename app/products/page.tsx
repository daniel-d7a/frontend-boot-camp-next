export default async function ProductsPage() {
  const data = await getContacts();

  return (
    <>
      <p className="text-6xl"> prodcuts page</p>
    </>
  );
}

async function getContacts() {
  await new Promise((res) => {
    setTimeout(res, 3000);
  });

  throw new Error("error");

  const res = await fetch("http://localhost:3000/contacts");
  const data = await res.json();
  return data;
}
