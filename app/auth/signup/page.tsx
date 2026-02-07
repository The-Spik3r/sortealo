"use client";

import Link from "next/link";
import { useActionState } from "react";
import { AlertCircle, Loader2, Lock, Mail, MailCheck, UserPlus } from "lucide-react";

import { signupAction, type AuthState } from "../actions";

const initialState: AuthState = {};

export default function SignupPage() {
    const [state, formAction, isPending] = useActionState(signupAction, initialState);

    return (
        <div className="flex min-h-screen flex-col">
            <main className="flex flex-1 items-center justify-center p-6">
                <div className="w-full max-w-md">
                    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xl dark:border-slate-800 dark:bg-slate-900">
                        <div className="mb-8 text-center">
                            <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10">
                                <UserPlus className="size-8 text-primary" aria-hidden="true" />
                            </div>
                            <h1 className="mb-2 text-2xl font-extrabold tracking-tight">
                                Crea tu cuenta
                            </h1>
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                Empieza a crear sorteos en minutos
                            </p>
                        </div>

                        {state.error && (
                            <div className="mb-6 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
                                <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
                                {state.error}
                            </div>
                        )}

                        {state.success ? (
                            <div className="text-center">
                                <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/30">
                                    <MailCheck className="size-8 text-green-600 dark:text-green-400" aria-hidden="true" />
                                </div>
                                <h2 className="mb-2 text-xl font-bold text-slate-900 dark:text-white">
                                    ¡Revisa tu correo!
                                </h2>
                                <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
                                    Hemos enviado un enlace de confirmación a{" "}
                                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                                        {state.email}
                                    </span>
                                </p>
                                <p className="text-xs text-slate-400 dark:text-slate-500">
                                    Haz clic en el enlace del correo para activar tu cuenta.
                                    Si no lo ves, revisa tu carpeta de spam.
                                </p>
                                <Link
                                    href="/auth/login"
                                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                                >
                                    Ir al inicio de sesión
                                </Link>
                            </div>
                        ) : (
                            <>
                                <form action={formAction} className="space-y-4">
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
                                                minLength={6}
                                                autoComplete="new-password"
                                                placeholder="Mínimo 6 caracteres"
                                                className="w-full rounded-lg border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 dark:border-slate-700 dark:bg-slate-800"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300"
                                            htmlFor="confirmPassword"
                                        >
                                            Confirmar contraseña
                                        </label>
                                        <div className="relative">
                                            <Lock
                                                className="absolute left-3 top-1/2 size-5 -translate-y-1/2 text-slate-400"
                                                aria-hidden="true"
                                            />
                                            <input
                                                id="confirmPassword"
                                                name="confirmPassword"
                                                type="password"
                                                required
                                                minLength={6}
                                                autoComplete="new-password"
                                                placeholder="Repite tu contraseña"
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
                                                Creando cuenta...
                                            </>
                                        ) : (
                                            <>
                                                <UserPlus className="size-5" aria-hidden="true" />
                                                Crear cuenta
                                            </>
                                        )}
                                    </button>
                                </form>

                                <div className="mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
                                    ¿Ya tienes cuenta?{" "}
                                    <Link
                                        href="/auth/login"
                                        className="font-semibold text-primary hover:underline"
                                    >
                                        Inicia sesión
                                    </Link>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </main>

            <footer className="border-t border-slate-200 py-6 text-center text-xs text-slate-400 dark:border-slate-800">
                © 2024 Sortealo Platform.
            </footer>
        </div>
    );
}
