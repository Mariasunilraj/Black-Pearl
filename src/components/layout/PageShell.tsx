import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
export function PageShell({ children }: { children: React.ReactNode }) { return <div className="min-h-screen bg-obsidian text-ivory"><Navbar /><main>{children}</main><Footer /></div>; }
