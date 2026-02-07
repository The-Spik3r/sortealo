import Link from "next/link";
import {
    CalendarCheck,
    Eye,
    Gift,
    PlusCircle,
    Settings,
    ShieldCheck,
    Ticket,
    Timer,
    TrendingUp,
    UserPlus,
    Users,
} from "lucide-react";

import { getUserRaffles } from "@/lib/supabase/raffles";
import type { Raffle } from "@/lib/supabase/types";

function formatTimeLeft(drawDate: string): string {
    const now = new Date();
    const draw = new Date(drawDate);
    const diff = draw.getTime() - now.getTime();

    if (diff <= 0) return "Ready to draw";

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    if (days > 0) return `${days}d ${hours}h left`;
    if (hours > 0) return `${hours}h ${minutes}m left`;
    return `${minutes}m left`;
}

function formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

function RaffleCard({ raffle }: { raffle: Raffle }) {
    const isActive = raffle.status === "paid";
    const isFinished = raffle.status === "finished";
    const isPending = raffle.status === "pending";

    return (
        <div
            className={`group rounded-2xl border p-6 transition-all duration-300 hover:shadow-xl ${isFinished
                ? "border-slate-200 bg-slate-100/50 opacity-90 dark:border-slate-800 dark:bg-slate-900/50"
                : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"
                }`}
        >
            <div className="mb-4 flex items-start justify-between">
                {isPending && (
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-600 dark:bg-amber-900/30 dark:text-amber-400">
                        Pending Payment
                    </span>
                )}
                {isActive && (
                    <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-teal-600 dark:bg-teal-900/30 dark:text-teal-400">
                        Active
                    </span>
                )}
                {isFinished && (
                    <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-bold uppercase tracking-wider text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                        Completed
                    </span>
                )}
                <div className="flex items-center gap-1 text-slate-400">
                    {isFinished ? (
                        <>
                            <CalendarCheck className="size-4" aria-hidden="true" />
                            <span className="text-xs font-semibold">{formatDate(raffle.finished_at || raffle.draw_date)}</span>
                        </>
                    ) : (
                        <>
                            <Timer className="size-4" aria-hidden="true" />
                            <span className="text-xs font-semibold">{formatTimeLeft(raffle.draw_date)}</span>
                        </>
                    )}
                </div>
            </div>

            <h3 className="mb-1 text-xl font-bold transition-colors group-hover:text-primary">
                {raffle.title}
            </h3>
            <p className="mb-6 flex items-center gap-1 text-sm text-slate-500">
                <Gift className="size-4" aria-hidden="true" />
                Prize: {raffle.prize}
            </p>

            <div className="mb-6 flex items-center gap-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/50">
                <div className="flex flex-col">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                        Participants
                    </span>
                    <span className="text-lg font-black text-slate-800 dark:text-white">
                        {raffle.participants.length.toLocaleString()}
                    </span>
                </div>
                <div className="h-8 w-px bg-slate-200 dark:bg-slate-700"></div>
                {isFinished && raffle.winner ? (
                    <div className="flex flex-col">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                            Winner
                        </span>
                        <span className="text-sm font-bold text-primary">{raffle.winner}</span>
                    </div>
                ) : (
                    <div className="flex flex-col">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                            Status
                        </span>
                        <span className="text-sm font-bold text-slate-800 dark:text-white">
                            {isPending ? "Awaiting payment" : "Ready"}
                        </span>
                    </div>
                )}
            </div>

            <div className="flex gap-3">
                {isPending && (
                    <Link
                        href={`/pay?raffle=${raffle.id}`}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-bold text-white transition-all hover:brightness-105"
                    >
                        Complete Payment
                    </Link>
                )}
                {isActive && (
                    <Link
                        href={`/result/${raffle.id}`}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary py-2.5 text-sm font-bold text-white transition-all hover:brightness-105"
                    >
                        <UserPlus className="size-4" aria-hidden="true" />
                        View Raffle
                    </Link>
                )}
                {isFinished && (
                    <Link
                        href={`/result/${raffle.id}`}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white py-2.5 text-sm font-bold text-slate-900 transition-all hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                    >
                        <Eye className="size-4" aria-hidden="true" />
                        View Results
                    </Link>
                )}
                {!isFinished && (
                    <button className="rounded-lg bg-slate-100 px-3 py-2.5 text-slate-600 transition-colors hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700">
                        <Settings className="size-4" aria-hidden="true" />
                    </button>
                )}
            </div>
        </div>
    );
}

export default async function DashboardPage() {
    const raffles = await getUserRaffles();

    const activeRaffles = raffles.filter((r) => r.status === "paid").length;
    const completedRaffles = raffles.filter((r) => r.status === "finished").length;
    const totalParticipants = raffles.reduce((acc, r) => acc + r.participants.length, 0);

    return (
        <div className="min-h-screen">
            <main className="mx-auto w-full max-w-7xl flex-1 px-6 py-10">
                <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <h1 className="mb-2 text-3xl font-extrabold tracking-tight">My Raffles</h1>
                        <p className="text-slate-500 dark:text-slate-400">
                            Manage your active giveaways and see past results.
                        </p>
                    </div>
                    <Link
                        href="/create"
                        className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-bold text-white shadow-lg shadow-primary/20 transition-all hover:bg-primary/90"
                    >
                        <PlusCircle className="size-5" aria-hidden="true" />
                        Create New Raffle
                    </Link>
                </div>

                {raffles.length === 0 ? (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white py-20 dark:border-slate-700 dark:bg-slate-900">
                        <Ticket className="mb-4 size-16 text-slate-300 dark:text-slate-600" aria-hidden="true" />
                        <h2 className="mb-2 text-xl font-bold text-slate-600 dark:text-slate-400">
                            No raffles yet
                        </h2>
                        <p className="mb-6 text-slate-500">Create your first raffle to get started!</p>
                        <Link
                            href="/create"
                            className="flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-white transition-all hover:bg-primary/90"
                        >
                            <PlusCircle className="size-5" aria-hidden="true" />
                            Create Raffle
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {raffles.map((raffle) => (
                            <RaffleCard key={raffle.id} raffle={raffle} />
                        ))}
                    </div>
                )}

                <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                        <div className="rounded-lg bg-teal-50 p-3 text-primary dark:bg-teal-900/30">
                            <Ticket className="size-5" aria-hidden="true" />
                        </div>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-tighter text-slate-400">
                                Total Raffles
                            </p>
                            <p className="text-xl font-black">{raffles.length}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                        <div className="rounded-lg bg-teal-50 p-3 text-primary dark:bg-teal-900/30">
                            <Users className="size-5" aria-hidden="true" />
                        </div>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-tighter text-slate-400">
                                Total Participants
                            </p>
                            <p className="text-xl font-black">{totalParticipants.toLocaleString()}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                        <div className="rounded-lg bg-teal-50 p-3 text-primary dark:bg-teal-900/30">
                            <TrendingUp className="size-5" aria-hidden="true" />
                        </div>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-tighter text-slate-400">
                                Active Raffles
                            </p>
                            <p className="text-xl font-black">{activeRaffles}</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
                        <div className="rounded-lg bg-teal-50 p-3 text-primary dark:bg-teal-900/30">
                            <ShieldCheck className="size-5" aria-hidden="true" />
                        </div>
                        <div>
                            <p className="text-xs font-bold uppercase tracking-tighter text-slate-400">
                                Completed
                            </p>
                            <p className="text-xl font-black text-emerald-500">{completedRaffles}</p>
                        </div>
                    </div>
                </div>
            </main>

            <footer className="mt-auto border-t border-slate-200 px-6 py-8 dark:border-slate-800">
                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
                    <div className="flex items-center gap-2 opacity-60">
                        <span className="text-xs font-bold">© 2024 Sortealo Platform.</span>
                    </div>
                    <div className="flex gap-8 text-xs font-bold text-slate-400">
                        <a className="transition-colors hover:text-primary" href="#">
                            Terms of Service
                        </a>
                        <a className="transition-colors hover:text-primary" href="#">
                            Privacy Policy
                        </a>
                        <a className="transition-colors hover:text-primary" href="#">
                            Help & Support
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
