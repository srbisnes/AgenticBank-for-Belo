import type { Metadata } from "next";
import { Sidebar } from "@/components/Sidebar";
import { AuthControl } from "@/components/AuthControl";
import "./globals.css";

export const metadata: Metadata = {
  title: "BELO TRUSTOPS | Financial Intelligence",
  description: "Inteligencia operativa, agentes de IA y evidencia verificable para infraestructura financiera.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>
        <div className="app-shell">
          <Sidebar />
          <div className="main-shell">
            <header className="topbar">
              <div className="topbar-context"><span className="topbar-kicker">FINANCIAL INTELLIGENCE PLATFORM</span><span className="topbar-separator">/</span><span>Workspace</span></div>
              <div className="topbar-right"><span className="environment-pill"><i /> ENTORNO DEMO</span><AuthControl /></div>
            </header>
            <main className="main-content">{children}</main>
            <footer className="app-footer"><span>BELO TRUSTOPS · Independent innovation prototype</span><span>NO REAL FUNDS · SYNTHETIC DATA</span></footer>
          </div>
        </div>
      </body>
    </html>
  );
}
