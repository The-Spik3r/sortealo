"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { AlertCircle, Loader2, LogIn, Mail, Lock } from "lucide-react";

import { loginAction, type AuthState } from "../actions";

const initialState: AuthState = {};

export default function LoginPage() {
    const searchParams = useSearchParams();
    const redirect = searchParams.get("redirect") || "";

    const [state, formAction, isPending] = useActionState(loginAction, initialState);

    return (
        <div className="flex min-h-screen flex-col">
            <main className="flex flex-1 items-center justify-center p-6">
                <div className="w-full max-w-md">
                    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900">
                        <div className="mb-8 text-center">
                            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10">
                                <LogIn className="size-8 text-primary" aria-hidden="true" />
                            </div>
                            <h1 className="mb-2 text-2xl font-extrabold tracking-tight">
                                Bienvenido de vuelta
                            </h1>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                Inicia sesión para administrar tus sorteos
                            </p>
                        </div>

                        {state.error && (
                            <div className="mb-6 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
                                <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                                {state.error}
                            </div>
                        )}

                        <form action={formAction} className="space-y-4">
                            <input type="hidden" name="redirect" value={redirect} />

                            <div>
                                <label
                                    className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300"
                                    htmlFor="email"
                                >
                                    Email
                                </label>
                                <div className="relative">
                                    <Mail
                                        className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-slate-400"
                                        aria-hidden="true"
                                    />
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        autoComplete="email"
                                        placeholder="tu@email.com"
                                        className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-800"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300"
                                    htmlFor="password"
                                >
                                    Contraseña
                                </label>
                                <div className="relative">
                                    <Lock
                                        className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-slate-400"
                                        aria-hidden="true"
                                    />
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        required
                                        autoComplete="current-password"
                                        placeholder="••••••••"
                                        className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-800"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={isPending}
                                className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-3 font-bold text-white transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {isPending ? (
                                    <>
                                        <Loader2 className="size-5 animate-spin" aria-hidden="true" />
                                        Iniciando sesión...
                                    </>
                                ) : (
                                    <>
                                        <LogIn className="size-5" aria-hidden="true" />
                                        Iniciar sesión
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
                            ¿No tienes cuenta?{" "}
                            <Link
                                href="/auth/signup"
                                className="font-semibold text-primary hover:underline"
                            >
                                Crea una aquí
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-400 dark:border-slate-800">
                © 2024 Sortealo Platform.
            </footer>
        </div>
    );
}
