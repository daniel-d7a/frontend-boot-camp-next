import ClientComponent from "@/app/_components/ClientComponent";
import ServerComponent from "@/app/_components/ServerComponent";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex gap-20 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <p className="text-5xl">home</p>
        <ClientComponent />
        <ServerComponent />
      </main>
    </div>
  );
}
