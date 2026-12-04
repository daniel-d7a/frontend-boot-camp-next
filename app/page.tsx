import ClientComponent from "@/app/_components/ClientComponent";
import ServerComponent from "@/app/_components/ServerComponent";
import Image from "next/image";
import { Suspense } from "react";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex gap-20 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <p className="text-5xl">home</p>
        <Image
          src={
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdp6-yctk6dKZDkxO5W0_W7y-_FCNOkmRNKBKSrc2BbmSqvTnYY285A1A&s=10"
          }
          alt="car"
          width={1200}
          height={675}
        />
        <ClientComponent />
        <Suspense>
          <ServerComponent />
        </Suspense>

        <Image
          loading="lazy"
          src={
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdp6-yctk6dKZDkxO5W0_W7y-_FCNOkmRNKBKSrc2BbmSqvTnYY285A1A&s=10"
          }
          alt="car"
          width={1200}
          height={675}
        />
        <Image
          loading="lazy"
          src={
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdp6-yctk6dKZDkxO5W0_W7y-_FCNOkmRNKBKSrc2BbmSqvTnYY285A1A&s=10"
          }
          alt="car"
          width={1200}
          height={675}
        />
        <Image
          loading="lazy"
          src={
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdp6-yctk6dKZDkxO5W0_W7y-_FCNOkmRNKBKSrc2BbmSqvTnYY285A1A&s=10"
          }
          alt="car"
          width={1200}
          height={675}
        />
        <Image
          loading="lazy"
          src={
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdp6-yctk6dKZDkxO5W0_W7y-_FCNOkmRNKBKSrc2BbmSqvTnYY285A1A&s=10"
          }
          alt="car"
          width={1200}
          height={675}
        />
      </main>
    </div>
  );
}
