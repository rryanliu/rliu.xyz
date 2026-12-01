import Link from "next/link";
import { getAllPostsMeta } from "@/lib/blog";

export const metadata = { title: "Ryan Liu’s Blog" };

export default function BlogIndex() {
  const posts = getAllPostsMeta();

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="text-3xl font-semibold">Blog</h1>
        <Link href="/about" className="text-sm underline underline-offset-4">About</Link>
      </div>

      <div className="mt-10 space-y-8">
        {posts.map((p) => (
          <article key={p.slug} className="border-b border-neutral-200 [@media(prefers-color-scheme:dark)]:border-neutral-800 pb-6">
            <Link href={`/blog/${p.slug}`} className="text-xl font-medium hover:underline">
              {p.title}
            </Link>
            <div className="mt-2 text-sm text-neutral-600 [@media(prefers-color-scheme:dark)]:text-neutral-400">{p.date}</div>
            {p.description && <p className="mt-3 text-neutral-800 [@media(prefers-color-scheme:dark)]:text-neutral-200">{p.description}</p>}
          </article>
        ))}
      </div>
    </main>
  );
}

