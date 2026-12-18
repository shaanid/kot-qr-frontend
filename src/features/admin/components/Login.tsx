import Link from "next/link";
import { BrineLogo } from "@/components/ui/Logo";
import { LoginForm } from "./LoginForm";
import { Panel } from "./Panel";

export function Login() {
  return (
    <div className="grid min-h-dvh bg-white text-[#0f293a] lg:h-dvh lg:grid-cols-[420px_minmax(0,1fr)] xl:grid-cols-[480px_minmax(0,1fr)]">
      {/* Left: brand panel */}
      <Panel />

      {/* Right: form */}
      <div className="flex min-h-dvh flex-col px-6 py-8 sm:px-10 lg:min-h-0 lg:px-14 xl:px-20">
        <header className="lg:hidden">
          <Link href="/" className="inline-block transition-opacity hover:opacity-85">
            <BrineLogo />
          </Link>
        </header>

        <main className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-[400px]">
            <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>
            <p className="mt-2 text-[15px] text-slate-500">
              Sign in to manage your restaurant.
            </p>
            <div className="mt-8">
              <LoginForm />
            </div>
            <p className="mt-8 text-center text-xs text-slate-400">
              Protected area. Access is limited to authorised staff.
            </p>
          </div>
        </main>

        <footer className="flex lg:hidden items-center justify-between text-xs text-slate-400">
          <span>© BRINE</span>
          <Link href="/" className="transition-colors hover:text-[#0f766e]">
            Back to home
          </Link>
        </footer>
      </div>

    </div>
  );
}
