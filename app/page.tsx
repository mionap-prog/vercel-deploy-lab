import { Suspense } from "react";
import { connection } from "next/server";

// Opt into request-time rendering so the date is today's, not the build date.
async function Today() {
  await connection();
  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
  return <p className="text-lg text-zinc-600 dark:text-zinc-400">{today}</p>;
}

export default function Home() {
  const greeting = process.env.NEXT_PUBLIC_GREETING || "Hello from Vercel";

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 bg-zinc-50 font-sans dark:bg-black">
      <h1 className="text-4xl font-semibold tracking-tight text-black dark:text-zinc-50">
        {greeting}
      </h1>
      <p className="text-xl text-zinc-700 dark:text-zinc-300">
        Built during the Building with AI agents course.
      </p>
      <Suspense fallback={<p className="text-lg">&nbsp;</p>}>
        <Today />
      </Suspense>
    </main>
  );
}
