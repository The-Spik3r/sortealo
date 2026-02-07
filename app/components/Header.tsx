import Link from "next/link";
import { LogOut } from "lucide-react";

import { Logo } from "./Logo";
import { getCurrentUser } from "@/lib/supabase/server";
import { logoutAction } from "@/app/auth/actions";

export async function Header() {
    const user = await getCurrentUser();

    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
                <Logo />

                {user ? (
                    // Navegación para usuarios autenticados
                    <>
                        <nav className="hidden items-center gap-8 md:flex">
                            <Link
                                className="text-sm font-semibold text-slate-600 transition-colors hover:text-primary"
                                href="/dashboard"
                            >
                                Dashboard
                            </Link>
                            <Link
                                className="text-sm font-semibold text-slate-600 transition-colors hover:text-primary"
                                href="/dashboard"
                            >
                                My Raffles
                            </Link>
                            <Link
                                className="text-sm font-semibold text-slate-600 transition-colors hover:text-primary"
                                href="/create"
                            >
                                Create Raffle
                            </Link>
                        </nav>
                        <div className="flex items-center gap-4">
                            <span className="hidden text-sm font-medium text-slate-600 sm:inline">
                                {user.email}
                            </span>
                            <form action={logoutAction}>
                                <button
                                    type="submit"
                                    className="flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                                >
                                    <LogOut className="size-4" aria-hidden="true" />
                                    <span className="hidden sm:inline">Salir</span>
                                </button>
                            </form>
                        </div>
                    </>
                ) : (
                    // Navegación para usuarios no autenticados
                    <>
                        <nav className="hidden items-center gap-8 md:flex">
                            <Link
                                className="text-sm font-semibold text-slate-600 transition-colors hover:text-primary"
                                href="/#how-it-works"
                            >
                                How it works
                            </Link>
                            <Link
                                className="text-sm font-semibold text-slate-600 transition-colors hover:text-primary"
                                href="/#pricing"
                            >
                                Pricing
                            </Link>
                        </nav>
                        <div className="flex items-center gap-3">
                            <Link
                                className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 sm:flex"
                                href="/auth/login"
                            >
                                Iniciar sesión
                            </Link>
                            <Link
                                className="flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white shadow-sm transition-all hover:bg-primary/90"
                                href="/auth/signup"
                            >
                                Crear cuenta
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </header>
    );
}
