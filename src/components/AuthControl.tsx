"use client";
import { useEffect, useState } from "react";

type AuthState = { authenticated: boolean; authConfigured: boolean; demoMode: boolean; user: { name: string; email: string } | null };

export function AuthControl() {
  const [state,setState] = useState<AuthState | null>(null);
  const [busy,setBusy] = useState(false);
  async function refresh() {
    try { const response=await fetch("/api/auth/session",{cache:"no-store"}); setState(await response.json()); }
    catch { setState({authenticated:false,authConfigured:false,demoMode:true,user:null}); }
  }
  useEffect(() => {
    let mounted = true;
    fetch("/api/auth/session", { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => { if (mounted) setState(data); })
      .catch(() => {
        if (mounted) setState({ authenticated: false, authConfigured: false, demoMode: true, user: null });
      });
    return () => { mounted = false; };
  }, []);
  async function logout() {
    setBusy(true);
    try { await fetch("/api/auth/logout",{method:"POST"}); await refresh(); }
    finally { setBusy(false); }
  }
  if (!state) return <div className="auth-skeleton" aria-label="Cargando sesión"/>;
  if (state.authenticated && state.user) return <div className="auth-user"><span className="avatar-fallback">{state.user.name.slice(0,1).toUpperCase()}</span><div className="auth-user-copy"><strong>{state.user.name}</strong><small>{state.user.email}</small></div><button className="button-quiet" onClick={logout} disabled={busy}>Salir</button></div>;
  if (state.authConfigured) return <a className="google-button" href="/api/auth/google"><span className="google-mark">G</span> Entrar con Google</a>;
  return <div className="demo-auth"><span className="demo-dot"/><span>Modo demo</span><small>Google OAuth requiere credenciales</small></div>;
}
