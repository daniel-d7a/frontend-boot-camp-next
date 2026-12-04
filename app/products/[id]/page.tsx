// "use client";

// import { useParams } from "next/navigation";

// export default function ProductsDetailsPage() {
//   const { id } = useParams();

//   return (
//     <>
//       <p className="text-6xl"> prodcuts details for {id} page</p>
//     </>
//   );
// }

export default async function ProductsDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const data = await params;

return (
  <>
    <p className="text-6xl"> prodcuts details for {data.id} page</p>
  </>
);
}
