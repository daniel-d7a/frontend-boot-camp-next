"use client";

export default function ProductsError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <>
      <p className="text-6xl">error in products { (error as Error).message}</p>
      <button onClick={() => retry()}> retry</button>
    </>
  );
}
