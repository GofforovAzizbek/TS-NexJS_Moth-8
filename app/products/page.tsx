import Link from "next/link";

export const revalidate = 60;

type UnknownProduct = Record<string, unknown> & { id?: number | string };

type KeyValue = { key: string; value: string };

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(
      `Fetch failed: ${res.status} ${res.statusText}${text ? ` — ${text}` : ""}`,
    );
  }
  return (await res.json()) as T;
}

function getTitle(product: UnknownProduct) {
  return (
    (typeof product.title === "string" && product.title) ||
    (typeof product.name === "string" && product.name) ||
    `Product #${String(product.id ?? "")}`.trim() ||
    "Product"
  );
}

function toKeyValues(product: UnknownProduct): KeyValue[] {
  return Object.entries(product)
    .filter(([key, value]) => value !== undefined && key !== "id")
    .map(([key, value]) => {
      if (
        typeof value === "string" ||
        typeof value === "number" ||
        typeof value === "boolean"
      ) {
        return { key, value: String(value) };
      }

      if (value === null) return { key, value: "null" };

      try {
        return { key, value: JSON.stringify(value) };
      } catch {
        return { key, value: "[unserializable]" };
      }
    })
    .sort((a, b) => a.key.localeCompare(b.key));
}

export default async function ProductsPage() {
  const productsUrl = "https://jsonplaceholder.typicode.com/products";
  const fallbackUrl = "https://jsonplaceholder.typicode.com/posts";
  let sourceUrl = productsUrl;

  let products: UnknownProduct[] = [];
  let error: string | null = null;

  try {
    const tryFetch = async (url: string) => {
      const json = await fetchJson<unknown>(url, { next: { revalidate } });
      if (!Array.isArray(json)) throw new Error("API response array emas");
      return json as UnknownProduct[];
    };

    try {
      products = await tryFetch(productsUrl);
      sourceUrl = productsUrl;
    } catch {
      products = await tryFetch(fallbackUrl);
      sourceUrl = fallbackUrl;
    }
  } catch (e) {
    error = e instanceof Error ? e.message : "Unknown error";
  }

  return (
    <main className="container py-12 space-y-8">
      <header className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.03] to-white/[0.015] p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-amber-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-24 size-72 rounded-full bg-sky-500/10 blur-3xl"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2">
            <div className="inline-flex items-center rounded-full bg-amber-500/15 px-3 py-1 text-xs font-medium text-amber-200 ring-1 ring-amber-400/30">
              ISR
            </div>
            <div className="inline-flex items-center rounded-full bg-white/5 px-3 py-1 text-xs text-white/70 ring-1 ring-white/10">
              revalidate: <span className="ml-1 font-mono">{revalidate}s</span>
            </div>
          </div>

          <Link
            href="/"
            className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-medium text-white/80 hover:bg-white/[0.06]"
          >
            ← Home
          </Link>
        </div>

        <div className="mt-6">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Products
          </h1>
          <p className="mt-2 max-w-[70ch] text-sm text-white/70">
            API:{" "}
            <span className="break-all font-mono text-white/80">
              {productsUrl}
            </span>
            <span className="mx-2 text-white/40">•</span>
            Agar <span className="font-mono">/products</span> ishlamasa, avtomatik{" "}
            <span className="font-mono">/posts</span> dan oladi.
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="text-xs text-white/60">Jami</div>
            <div className="mt-1 text-lg font-semibold">
              <span className="font-mono">{products.length}</span>
              <span className="ml-2 text-sm font-normal text-white/60">
                ta item
              </span>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="text-xs text-white/60">Source</div>
            <div className="mt-1 text-sm text-white/80">
              <span className="break-all font-mono">{sourceUrl}</span>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="text-xs text-white/60">Fallback</div>
            <div className="mt-1 text-sm text-white/80">
              <span className="break-all font-mono">{fallbackUrl}</span>
            </div>
          </div>
        </div>
      </header>

      {error ? (
        <section className="rounded-3xl border border-rose-500/30 bg-gradient-to-br from-rose-500/15 to-rose-500/5 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-rose-100">
                API ishlamadi
              </div>
              <div className="mt-2 text-sm text-rose-100/80">{error}</div>
              <div className="mt-4 text-xs text-rose-100/70">
                Eslatma: JSONPlaceholder’da odatda{" "}
                <span className="font-mono">/products</span> endpoint bo‘lmaydi.
              </div>
            </div>
            <div className="shrink-0 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-100/80">
              status: error
            </div>
          </div>
        </section>
      ) : (
        <>
          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, idx) => {
              const id = p.id ?? idx;
              const fields = toKeyValues(p);

              return (
                <article
                  key={String(id)}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-white/20 hover:bg-white/[0.04]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100"
                  >
                    <div className="absolute -left-12 -top-12 size-44 rounded-full bg-amber-500/10 blur-2xl" />
                    <div className="absolute -bottom-12 -right-12 size-44 rounded-full bg-sky-500/10 blur-2xl" />
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold">
                        {getTitle(p)}
                      </div>
                      <div className="mt-1 text-xs text-white/55">
                        json keys:{" "}
                        <span className="font-mono">
                          {Object.keys(p).length}
                        </span>
                      </div>
                    </div>
                    <div className="shrink-0 rounded-full bg-white/10 px-3 py-1 text-xs text-white/70 ring-1 ring-white/10">
                      id: <span className="font-mono">{String(id)}</span>
                    </div>
                  </div>

                  {fields.length ? (
                    <dl className="relative mt-4 divide-y divide-white/10 rounded-xl border border-white/10 bg-white/[0.02]">
                      {fields.map((f) => (
                        <div
                          key={f.key}
                          className="flex items-start justify-between gap-4 px-3 py-2"
                        >
                          <dd className="min-w-0 flex-1 text-xs text-white/80">
                            <span className="break-words font-mono">
                              {f.value}
                            </span>
                          </dd>
                          <dt className="shrink-0 text-right text-xs text-white/60">
                            {f.key}
                          </dt>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <div className="mt-4 text-xs text-white/60">
                      Qo‘shimcha field yo‘q.
                    </div>
                  )}
                </article>
              );
            })}
          </section>

          <footer className="pt-2 text-xs text-white/50">
            Tip: JSONPlaceholder ko‘pincha <span className="font-mono">/products</span>{" "}
            bermaydi, shu sabab fallback <span className="font-mono">/posts</span>{" "}
            ishlaydi.
          </footer>
        </>
      )}
    </main>
  );
}
