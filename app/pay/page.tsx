import Link from "next/link";
import { notFound } from "next/navigation";
import {
    ArrowRight,
    CheckCircle2,
    Clock,
    CreditCard,
    Download,
    LayoutDashboard,
    Mail,
    Users,
} from "lucide-react";

import { getRaffleById } from "@/lib/supabase/raffles";

type PayPageProps = {
    searchParams: Promise<{ raffle?: string }>;
};

function formatDate(dateString: string) {
    return new Date(dateString).toLocaleDateString("en-US", {
        month: "short",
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

export default async function PayPage({ searchParams }: PayPageProps) {
    const { raffle: raffleId } = await searchParams;

    if (!raffleId) {
        notFound();
    }

    const raffle = await getRaffleById(raffleId);

    if (!raffle) {
        notFound();
    }

    const isPending = raffle.status === "pending";

    return (
        <div className="flex min-h-screen flex-col">
            <main className="flex flex-1 flex-col items-center justify-center p-6 md:p-10">
                <div className="w-full max-w-[500px] overflow-hidden rounded-xl border border-gray-100 bg-white shadow-xl dark:border-gray-800 dark:bg-gray-900">
                    <div className={`h-2 w-full ${isPending ? "bg-primary" : "bg-success"}`}></div>
                    <div className="flex flex-col items-center p-8 text-center">
                        {isPending ? (
                            <>
                                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                                    <Clock className="size-12 text-primary" aria-hidden="true" />
                                </div>
                                <h1 className="mb-2 text-3xl font-bold tracking-tight text-[#111518] dark:text-white">
                                    Complete Payment
                                </h1>
                                <p className="mb-8 text-base leading-relaxed text-gray-500 dark:text-gray-400">
                                    Pay to activate your raffle and schedule the draw.
                                </p>
                            </>
                        ) : (
                            <>
                                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-success/10">
                                    <CheckCircle2 className="size-12 text-success" aria-hidden="true" />
                                </div>
                                <h1 className="mb-2 text-3xl font-bold tracking-tight text-[#111518] dark:text-white">
                                    Payment Successful!
                                </h1>
                                <p className="mb-8 text-base leading-relaxed text-gray-500 dark:text-gray-400">
                                    Your raffle is now live and ready for the draw. Good luck to all your participants!
                                </p>
                            </>
                        )}

                        <div className="mb-8 flex w-full items-center gap-4 rounded-lg border border-gray-100 bg-background-light p-4 dark:border-gray-800 dark:bg-background-dark/50">
                            <div className="flex size-16 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                                <Users className="size-8 text-primary" aria-hidden="true" />
                            </div>
                            <div className="flex-1 text-left">
                                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                                    {isPending ? "Pending Raffle" : "Active Raffle"}
                                </p>
                                <p className="truncate font-bold text-[#111518] dark:text-white">
                                    {raffle.title}
                                </p>
                                <p className="text-xs text-gray-500">
                                    Draw: {formatDate(raffle.draw_date)} at {formatTime(raffle.draw_date)}
                                </p>
                            </div>
                        </div>

                        <div className="mb-8 w-full space-y-3">
                            <div className="flex items-center justify-between py-1 text-sm">
                                <span className="text-gray-500 dark:text-gray-400">Prize</span>
                                <span className="max-w-[200px] truncate font-medium text-[#111518] dark:text-white">{raffle.prize}</span>
                            </div>
                            <div className="flex items-center justify-between border-t border-gray-50 pt-3 text-sm dark:border-gray-800">
                                <span className="text-gray-500 dark:text-gray-400">Participants</span>
                                <span className="text-[#111518] dark:text-white">{raffle.participants.length} entries</span>
                            </div>
                            <div className="flex items-center justify-between border-t border-gray-50 pt-3 text-sm dark:border-gray-800">
                                <span className="font-semibold text-gray-500 dark:text-gray-400">Total</span>
                                <span className="text-lg font-bold text-[#111518] dark:text-white">$5.00</span>
                            </div>
                        </div>

                        <div className="flex w-full flex-col gap-3">
                            {isPending ? (
                                <button
                                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-4 font-bold text-white transition-colors hover:bg-primary/90"
                                >
                                    <CreditCard className="size-5" aria-hidden="true" />
                                    <span>Pay $5.00</span>
                                </button>
                            ) : (
                                <Link
                                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary py-4 font-bold text-white transition-colors hover:bg-primary/90"
                                    href={`/result/${raffle.id}`}
                                >
                                    <span>Go to raffle draw</span>
                                    <ArrowRight className="size-4" aria-hidden="true" />
                                </Link>
                            )}
                            <div className="flex w-full gap-3">
                                <button className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-gray-100 py-3 text-sm font-semibold text-[#111518] transition-colors hover:bg-gray-200 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700">
                                    <Download className="size-4" aria-hidden="true" />
                                    Receipt
                                </button>
                                <Link
                                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-gray-200 bg-transparent py-3 text-sm font-semibold text-[#111518] transition-colors hover:bg-gray-50 dark:border-gray-700 dark:text-white dark:hover:bg-gray-800"
                                    href="/"
                                >
                                    <LayoutDashboard className="size-4" aria-hidden="true" />
                                    Home
                                </Link>
                            </div>
                        </div>
                    </div>
                    {!isPending && (
                        <div className="border-t border-gray-100 bg-gray-50 p-4 text-center text-xs text-gray-500 dark:border-gray-800 dark:bg-gray-800/50 dark:text-gray-400">
                            <div className="flex items-center justify-center gap-2">
                                <Mail className="size-4" aria-hidden="true" />
                                A confirmation email has been sent to your inbox.
                            </div>
                        </div>
                    )}
                </div>
                <p className="mt-8 text-sm text-gray-500 dark:text-gray-400">
                    Need help?{" "}
                    <a className="font-medium text-primary hover:underline" href="#">
                        Contact Sortealo support
                    </a>
                </p>
            </main>

            <footer className="border-t border-gray-100 px-6 py-8 text-center dark:border-gray-800 md:px-40">
                <p className="text-xs text-gray-400">© 2024 Sortealo. Secure raffle platform for creators.</p>
            </footer>
        </div>
    );
}
