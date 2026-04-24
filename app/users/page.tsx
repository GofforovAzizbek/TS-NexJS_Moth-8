"use client";

import { useEffect, useState } from "react";

type User = {
  id: number;
  name: string;
  username?: string;
  email?: string;
  phone?: string;
  website?: string;
  address?: {
    street?: string;
    suite?: string;
    city?: string;
    zipcode?: string;
    geo?: { lat?: string; lng?: string };
  };
  company?: {
    name?: string;
    catchPhrase?: string;
    bs?: string;
  };
};

const USERS_URL = "https://jsonplaceholder.typicode.com/users";

function formatAddress(address?: User["address"]) {
  if (!address) return null;
  const parts = [address.street, address.suite, address.city, address.zipcode].filter(
    (p) => typeof p === "string" && p.trim().length > 0,
  ) as string[];
  return parts.length ? parts.join(", ") : null;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function run() {
      try {
        const res = await fetch(USERS_URL);
        if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
        const json = (await res.json()) as User[];
        if (!cancelled) setUsers(json);
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : "Unknown error");
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <main className="container py-10 space-y-6">
      <header className="space-y-1">
        <div className="inline-flex items-center rounded-full bg-sky-500/15 px-3 py-1 text-xs font-medium text-sky-300 ring-1 ring-sky-400/30">
          CSR
        </div>
        <h1 className="text-2xl font-semibold tracking-tight">Users</h1>
        <p className="text-sm text-white/70">
          API: <span className="font-mono text-white/80">{USERS_URL}</span>
        </p>
      </header>

      {!users && !error ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm text-white/70">
          Yuklanyapti...
        </div>
      ) : null}

      {error ? (
        <div className="rounded-2xl border border-rose-500/30 bg-rose-500/10 p-5 text-sm text-rose-100">
          <div className="font-medium">API ishlamadi</div>
          <div className="mt-2 text-rose-100/80">{error}</div>
        </div>
      ) : null}

      {users ? (
        <>
          <div className="text-sm text-white/70">
            Jami: <span className="font-mono text-white/80">{users.length}</span>{" "}
            ta user
          </div>

          <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {users.map((u) => {
              const address = formatAddress(u.address);
              const geo =
                u.address?.geo?.lat && u.address?.geo?.lng
                  ? `${u.address.geo.lat}, ${u.address.geo.lng}`
                  : null;

              return (
                <article
                  key={u.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold">{u.name}</div>
                      <div className="mt-1 text-sm text-white/70">
                        @{u.username}
                      </div>
                    </div>
                    <div className="shrink-0 rounded-full bg-white/10 px-3 py-1 text-xs text-white/70 ring-1 ring-white/10">
                      id: <span className="font-mono">{u.id}</span>
                    </div>
                  </div>

                  <dl className="mt-4 space-y-2 text-sm">
                    {u.email ? (
                      <div className="flex items-start justify-between gap-4">
                        <dt className="text-white/60">email</dt>
                        <dd className="max-w-[70%] text-right text-white/80">
                          <span className="break-words font-mono">{u.email}</span>
                        </dd>
                      </div>
                    ) : null}

                    {u.phone ? (
                      <div className="flex items-start justify-between gap-4">
                        <dt className="text-white/60">phone</dt>
                        <dd className="max-w-[70%] text-right text-white/80">
                          <span className="break-words font-mono">{u.phone}</span>
                        </dd>
                      </div>
                    ) : null}

                    {u.website ? (
                      <div className="flex items-start justify-between gap-4">
                        <dt className="text-white/60">website</dt>
                        <dd className="max-w-[70%] text-right text-white/80">
                          <span className="break-words font-mono">
                            {u.website}
                          </span>
                        </dd>
                      </div>
                    ) : null}

                    {address ? (
                      <div className="flex items-start justify-between gap-4">
                        <dt className="text-white/60">address</dt>
                        <dd className="max-w-[70%] text-right text-white/80">
                          <span className="break-words">{address}</span>
                        </dd>
                      </div>
                    ) : null}

                    {geo ? (
                      <div className="flex items-start justify-between gap-4">
                        <dt className="text-white/60">geo</dt>
                        <dd className="max-w-[70%] text-right text-white/80">
                          <span className="break-words font-mono">{geo}</span>
                        </dd>
                      </div>
                    ) : null}

                    {u.company?.name ? (
                      <div className="pt-2">
                        <div className="text-xs font-medium text-white/60">
                          company
                        </div>
                        <div className="mt-2 space-y-1">
                          <div className="text-sm font-semibold">
                            {u.company.name}
                          </div>
                          {u.company.catchPhrase ? (
                            <div className="text-sm text-white/70">
                              {u.company.catchPhrase}
                            </div>
                          ) : null}
                          {u.company.bs ? (
                            <div className="text-xs text-white/60">
                              <span className="font-mono">{u.company.bs}</span>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    ) : null}
                  </dl>
                </article>
              );
            })}
          </section>
        </>
      ) : null}
    </main>
  );
}
