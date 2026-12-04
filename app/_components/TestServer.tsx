export default function Test({ from }: { from: string }) {
  console.log(`testing from ${from}`);

  return (
    <>
      <p>I am test in {from}</p>
    </>
  );
}
