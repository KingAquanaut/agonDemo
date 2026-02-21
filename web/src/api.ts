const API_BASE = import.meta.env.VITE_API_BASE ?? "http://localhost:8001";

function getCookie(name: string): string | null {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()!.split(";").shift() ?? null;
  return null;
}

function getXsrfToken(): string | null {
  const token = getCookie("XSRF-TOKEN");
  return token ? decodeURIComponent(token) : null;
}

async function csrf() {
  const res = await fetch(`${API_BASE}/sanctum/csrf-cookie`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error(`CSRF failed: ${res.status}`);
}

/* =======================
   Auth
======================= */

export async function register(name: string, email: string, password: string) {
  await csrf();
  const xsrf = getXsrfToken();
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(xsrf ? { "X-XSRF-TOKEN": xsrf } : {}),
    },
    credentials: "include",
    body: JSON.stringify({
      name,
      email,
      password,
      password_confirmation: password,
    }),
  });

  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function login(email: string, password: string) {
  await csrf();
  const xsrf = getXsrfToken();
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(xsrf ? { "X-XSRF-TOKEN": xsrf } : {}),
    },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function logout() {
  const xsrf = getXsrfToken();
  const res = await fetch(`${API_BASE}/api/auth/logout`, {
    method: "POST",
    headers: {
      ...(xsrf ? { "X-XSRF-TOKEN": xsrf } : {}),
    },
    credentials: "include",
  });

  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function me() {
  const res = await fetch(`${API_BASE}/api/auth/me`, {
    credentials: "include",
  });

  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

/* =======================
   Games
======================= */

export type Game = {
  id: number;
  sport: string;
  title: string;
  location: string;
  starts_at: string;
  max_players: number;
  status: string;
  players_count: number;
  creator: { id: number; name: string; email: string };
};

export async function listGames(): Promise<Game[]> {
  const res = await fetch(`${API_BASE}/api/games`, {
    credentials: "include",
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function createGame(input: {
  sport: string;
  title: string;
  location: string;
  starts_at: string;   // ISO string
  max_players: number;
}) {
  const xsrf = (document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]+)/)?.[1] ?? null);
  const token = xsrf ? decodeURIComponent(xsrf) : null;

  const res = await fetch(`${API_BASE}/api/games`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(token ? { "X-XSRF-TOKEN": token } : {}),
    },
    credentials: "include",
    body: JSON.stringify(input),
  });

  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

