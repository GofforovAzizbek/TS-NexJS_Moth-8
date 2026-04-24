import Link from "next/link";

export default function Home() {
  return (
    <main className="container py-10">
      <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <Link
            href="/products"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium hover:bg-white/[0.06]"
          >
            Products (ISR)
          </Link>
          <Link
            href="/users"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium hover:bg-white/[0.06]"
          >
            Users (CSR)
          </Link>
          <a
            href="https://jsonplaceholder.typicode.com/"
            className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-medium hover:bg-white/[0.06]"
            target="_blank"
            rel="noreferrer"
          >
            JSONPlaceholder
          </a>
        </div>
      </div>
    </main>
  );
}
