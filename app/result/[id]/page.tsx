import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgeCheck, Calendar, Clock, Copy, Link2, Share2, ShieldCheck, Trophy, Users } from "lucide-react";

import { getRaffleById } from "@/lib/supabase/raffles";

type ResultPageProps = {
    params: Promise<{ id: string }>;
};

function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
    });
}

function formatTime(dateString: string) {
    return new Date(dateString).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        timeZoneName: "short",
    });
}

export default async function ResultPage({ params }: ResultPageProps) {
    const { id } = await params;

    const raffle = await getRaffleById(id);

    if (!raffle) {
        notFound();
    }

    const hasWinner = raffle.status === "finished" && raffle.winner;
    const isPending = raffle.status === "pending";
    const drawDate = new Date(raffle.draw_date);
    const now = new Date();
    const isDrawPending = drawDate > now;

    return (
        <div className="relative min-h-screen font-display text-[#111518] transition-colors duration-300 dark:text-white">
            <div className="flex min-h-screen flex-col">
                <main className="flex flex-1 flex-col items-center justify-start px-4 py-12 md:px-10">
                    <div className="flex w-full max-w-[800px] flex-col items-center">
                        {/* Pending Payment State */}
                        {isPending && (
                            <>
                                <div className="mb-8 text-center">
                                    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-500">
                                        <Clock className="size-4" aria-hidden="true" />
                                        Pending Payment
                                    </span>
                                    <h1 className="mb-2 text-4xl font-extrabold tracking-tight md:text-5xl">Payment Required</h1>
                                    <p className="text-lg text-slate-500 dark:text-slate-400">
                                        Complete the payment to activate this raffle.
                                    </p>
                                </div>

                                <div className="mb-8 w-full overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
                                    <div className="h-3 w-full bg-amber-500"></div>
                                    <div className="flex flex-col items-center p-8 text-center md:p-12">
                                        <h2 className="mb-4 text-2xl font-bold">{raffle.title}</h2>
                                        <p className="mb-6 text-slate-500">Prize: {raffle.prize}</p>
                                        <Link
                                            href={`/pay?raffle=${raffle.id}`}
                                            className="rounded-xl bg-primary px-8 py-4 font-bold text-white transition-all hover:shadow-lg hover:shadow-primary/30"
                                        >
                                            Complete Payment
                                        </Link>
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Waiting for Draw State */}
                        {!isPending && !hasWinner && (
                            <>
                                <div className="mb-8 text-center">
                                    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                                        <Calendar className="size-4" aria-hidden="true" />
                                        {isDrawPending ? "Draw Scheduled" : "Ready for Draw"}
                                    </span>
                                    <h1 className="mb-2 text-4xl font-extrabold tracking-tight md:text-5xl">
                                        {isDrawPending ? "Waiting for Draw" : "Draw Time!"}
                                    </h1>
                                    <p className="text-lg text-slate-500 dark:text-slate-400">
                                        {isDrawPending
                                            ? `The winner will be selected on ${formatDate(raffle.draw_date)}`
                                            : "The draw time has arrived. Click below to select the winner!"
                                        }
                                    </p>
                                </div>

                                <div className="mb-8 w-full overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
                                    <div className="h-3 w-full bg-primary"></div>
                                    <div className="flex flex-col items-center p-8 text-center md:p-12">
                                        <div className="mb-6 flex size-24 items-center justify-center rounded-full bg-primary/10">
                                            <Users className="size-12 text-primary" aria-hidden="true" />
                                        </div>
                                        <h2 className="mb-2 text-2xl font-bold">{raffle.title}</h2>
                                        <p className="mb-4 text-slate-500 dark:text-slate-400">Prize: {raffle.prize}</p>
                                        <div className="mb-6 rounded-xl bg-slate-100 px-6 py-4 dark:bg-slate-800">
                                            <p className="text-sm text-slate-500 dark:text-slate-400">Participants</p>
                                            <p className="text-3xl font-black text-slate-900 dark:text-white">
                                                {raffle.participants.length}
                                            </p>
                                        </div>
                                        {!isDrawPending && (
                                            <button className="rounded-xl bg-success px-8 py-4 font-bold text-white transition-all hover:shadow-lg hover:shadow-success/30">
                                                🎲 Draw Winner Now
                                            </button>
                                        )}
                                    </div>
                                    <div className="grid grid-cols-1 gap-6 border-t border-slate-100 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-800/50 md:grid-cols-3 md:px-12">
                                        <div className="flex flex-col gap-1">
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                                                Raffle ID
                                            </p>
                                            <div className="flex items-center gap-2">
                                                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                                                    #{raffle.id.slice(0, 8).toUpperCase()}
                                                </p>
                                                <Copy className="size-4 cursor-pointer text-slate-400 hover:text-primary" aria-hidden="true" />
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                                                Draw Date
                                            </p>
                                            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                                                {formatDate(raffle.draw_date)}
                                            </p>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                                                Draw Time
                                            </p>
                                            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                                                {formatTime(raffle.draw_date)}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}

                        {/* Winner State */}
                        {hasWinner && (
                            <>
                                <div className="mb-8 text-center">
                                    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-success/20 bg-success/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-success">
                                        <BadgeCheck className="size-4" aria-hidden="true" />
                                        Official Draw Result
                                    </span>
                                    <h1 className="mb-2 text-4xl font-extrabold tracking-tight md:text-5xl">We have a winner!</h1>
                                    <p className="text-lg text-slate-500 dark:text-slate-400">
                                        The draw was completed successfully. Congratulations!
                                    </p>
                                </div>

                                <div className="mb-8 w-full overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
                                    <div className="h-3 w-full bg-success"></div>
                                    <div className="flex flex-col items-center p-8 text-center md:p-12">
                                        <div className="relative mb-6">
                                            <div className="flex size-32 items-center justify-center rounded-full border-4 border-success/20 bg-success/10">
                                                <Trophy className="size-16 text-success" aria-hidden="true" />
                                            </div>
                                            <div className="absolute -bottom-2 -right-2 flex size-10 items-center justify-center rounded-full bg-success text-white shadow-lg">
                                                <BadgeCheck className="size-6" aria-hidden="true" />
                                            </div>
                                        </div>
                                        <h2 className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">THE WINNER IS</h2>
                                        <div className="mb-4 inline-block rounded-2xl border border-success/10 bg-success/5 px-6 py-4">
                                            <span className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white md:text-6xl">
                                                {raffle.winner}
                                            </span>
                                        </div>
                                        <p className="max-w-md text-slate-500 dark:text-slate-400">
                                            Selected from <span className="font-bold text-slate-900 dark:text-white">{raffle.participants.length}</span> entries using our provably fair randomization algorithm.
                                        </p>
                                    </div>
                                    <div className="grid grid-cols-1 gap-6 border-t border-slate-100 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-800/50 md:grid-cols-3 md:px-12">
                                        <div className="flex flex-col gap-1">
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                                                Raffle ID
                                            </p>
                                            <div className="flex items-center gap-2">
                                                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                                                    #{raffle.id.slice(0, 8).toUpperCase()}
                                                </p>
                                                <Copy className="size-4 cursor-pointer text-slate-400 hover:text-primary" aria-hidden="true" />
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                                                Draw Date
                                            </p>
                                            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                                                {formatDate(raffle.draw_date)}
                                            </p>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                                                Draw Time
                                            </p>
                                            <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                                                {formatTime(raffle.draw_date)}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex w-full max-w-lg flex-col gap-4 sm:flex-row">
                                    <button className="flex flex-1 items-center justify-center gap-3 rounded-xl border border-slate-200 bg-slate-100 px-8 py-4 font-bold text-slate-900 transition-all hover:bg-slate-200 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700">
                                        <Link2 className="size-5" aria-hidden="true" />
                                        Copy result link
                                    </button>
                                    <button className="flex flex-1 items-center justify-center gap-3 rounded-xl bg-primary px-8 py-4 font-bold text-white transition-all hover:shadow-lg hover:shadow-primary/30">
                                        <Share2 className="size-5" aria-hidden="true" />
                                        Share Results
                                    </button>
                                </div>
                            </>
                        )}

                        <div className="mt-12 text-center">
                            <a className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition-colors hover:text-primary dark:text-slate-500" href="#">
                                <ShieldCheck className="size-4" aria-hidden="true" />
                                How do we ensure the fairness of this draw?
                            </a>
                        </div>
                    </div>
                </main>

                <footer className="mt-auto border-t border-slate-100 py-8 text-center text-xs text-slate-400 dark:border-slate-800 dark:text-slate-600">
                    © 2024 Sortealo Platform. Certified Fair Randomization. All rights reserved.
                </footer>
            </div>

            <div className="pointer-events-none fixed left-0 top-0 -z-10 h-full w-full overflow-hidden opacity-40 dark:opacity-10">
                <div className="absolute -left-24 -top-24 size-96 rounded-full bg-primary/10 blur-3xl"></div>
                <div className="absolute -right-24 top-1/2 size-96 rounded-full bg-success/10 blur-3xl"></div>
            </div>
        </div>
    );
}
