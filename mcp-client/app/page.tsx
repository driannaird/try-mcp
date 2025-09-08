"use client";
import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:4000";

export default function Home() {
  const [todos, setTodos] = React.useState<string[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const formRef = React.useRef<HTMLFormElement | null>(null);

  async function load() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/listTodos`, { method: "POST" });
      const data = await res.json();
      setTodos(data.todos || []);
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Unknown error";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  React.useEffect(() => {
    load();
  }, []);

  async function onAdd(e: React.FormEvent) {
    e.preventDefault();
    const fd = new FormData(formRef.current!);
    const task = (fd.get("task") as string)?.trim();
    if (!task) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/addTodo`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ task }),
      });
      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || "Failed");
      }
      setTodos(data.todos || []);
      formRef.current?.reset();
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Unknown error";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-lg mx-auto p-6 space-y-6">
      <header className="space-y-1">
        <h1 className="text-2xl font-semibold">Todos (MCP Demo)</h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400">
          Server: {API_BASE}
        </p>
      </header>
      <form ref={formRef} onSubmit={onAdd} className="flex gap-2">
        <Input name="task" placeholder="Tambah todo baru" disabled={loading} />
        <Button type="submit" disabled={loading}>
          {loading ? "..." : "+"}
        </Button>
      </form>
      {error && (
        <div className="text-sm text-red-600 border border-red-300 dark:border-red-700 rounded p-2">
          {error}
        </div>
      )}
      <div className="space-y-2">
        {todos.length === 0 && !loading && (
          <p className="text-sm text-neutral-500">Belum ada todo.</p>
        )}
        <ul className="space-y-1">
          {todos.map((t, i) => (
            <li
              key={i}
              className="rounded border border-neutral-200 dark:border-neutral-700 px-3 py-2 text-sm"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="pt-4">
        <Button variant="outline" size="sm" onClick={load} disabled={loading}>
          Refresh
        </Button>
      </div>
    </div>
  );
}
