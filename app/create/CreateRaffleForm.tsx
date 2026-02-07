"use client";

import Link from "next/link";
import { useActionState, useMemo, useState } from "react";
import {
    Calendar,
    ChevronRight,
    CreditCard,
    HelpCircle,
    Info,
    Pencil,
    ShieldCheck,
    Upload,
    Wifi,
} from "lucide-react";

import { normalizeParticipants, validateRaffleInput } from "@/lib/raffle";
import { createRaffleAction, type CreateRaffleState } from "./actions";

const initialState: CreateRaffleState = {
    ok: false,
    errors: {},
};

export function CreateRaffleForm() {
    const [title, setTitle] = useState("");
    const [prize, setPrize] = useState("");
    const [participantsText, setParticipantsText] = useState("");
    const [drawDate, setDrawDate] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [clientErrors, setClientErrors] = useState<CreateRaffleState["errors"]>({});

    const [state, formAction, isPending] = useActionState(
        createRaffleAction,
        initialState
    );

    const participants = useMemo(
        () => normalizeParticipants(participantsText),
        [participantsText]
    );

    const mergedErrors = {
        ...(submitted ? clientErrors : {}),
        ...state.errors,
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        setSubmitted(true);
        const { errors } = validateRaffleInput({
            title,
            prize,
            participants: participantsText,
            drawDate,
        });

        if (Object.keys(errors).length > 0) {
            event.preventDefault();
            setClientErrors(errors);
            return;
        }

        setClientErrors({});
    };

    return (
        <div>
            <div className="mb-6 flex items-center gap-2">
                <Link className="text-sm font-medium text-[#60798a] hover:underline dark:text-gray-400" href="#">
                    Dashboard
                </Link>
                <ChevronRight className="size-4 text-[#60798a]" aria-hidden="true" />
                <span className="text-sm font-semibold text-primary">Create Raffle</span>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    <section className="rounded-xl border border-[#dbe1e6] bg-white p-8 shadow-sm dark:border-[#2a3948] dark:bg-[#1a2632]">
                        <div className="mb-8">
                            <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-[#111518] dark:text-white">
                                Configure Your Raffle
                            </h1>
                            <p className="text-[#60798a] dark:text-gray-400">
                                Launch your professional giveaway in minutes.
                            </p>
                        </div>

                        {mergedErrors._form ? (
                            <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                                {mergedErrors._form}
                            </div>
                        ) : null}

                        <form className="space-y-6" action={formAction} onSubmit={handleSubmit}>
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-[#111518] dark:text-white" htmlFor="title">
                                    Raffle Title
                                </label>
                                <div className="relative">
                                    <input
                                        className="h-12 w-full rounded-lg border-[#dbe1e6] px-4 focus:border-primary focus:ring-primary dark:border-[#2a3948] dark:bg-[#101a22] dark:text-white"
                                        id="title"
                                        name="title"
                                        placeholder="e.g. Instagram Tech Giveaway 2024"
                                        type="text"
                                        value={title}
                                        onChange={(event) => setTitle(event.target.value)}
                                    />
                                    <Pencil className="absolute right-3 top-3 size-5 text-[#60798a]" aria-hidden="true" />
                                </div>
                                {mergedErrors.title ? (
                                    <p className="text-xs font-semibold text-red-500">{mergedErrors.title}</p>
                                ) : null}
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-[#111518] dark:text-white" htmlFor="prize">
                                    Prize Description
                                </label>
                                <textarea
                                    className="w-full resize-none rounded-lg border-[#dbe1e6] p-4 focus:border-primary focus:ring-primary dark:border-[#2a3948] dark:bg-[#101a22] dark:text-white"
                                    id="prize"
                                    name="prize"
                                    placeholder="Describe what the winner will receive..."
                                    rows={3}
                                    value={prize}
                                    onChange={(event) => setPrize(event.target.value)}
                                />
                                {mergedErrors.prize ? (
                                    <p className="text-xs font-semibold text-red-500">{mergedErrors.prize}</p>
                                ) : null}
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-[#111518] dark:text-white" htmlFor="drawDate">
                                    Draw Date & Time
                                </label>
                                <p className="mb-1 text-xs text-[#60798a] dark:text-gray-400">
                                    When will the winner be selected?
                                </p>
                                <div className="relative">
                                    <input
                                        className="h-12 w-full rounded-lg border-[#dbe1e6] px-4 focus:border-primary focus:ring-primary dark:border-[#2a3948] dark:bg-[#101a22] dark:text-white"
                                        id="drawDate"
                                        name="drawDate"
                                        type="datetime-local"
                                        value={drawDate}
                                        onChange={(event) => setDrawDate(event.target.value)}
                                    />
                                    <Calendar className="absolute right-3 top-3 size-5 text-[#60798a] pointer-events-none" aria-hidden="true" />
                                </div>
                                {mergedErrors.drawDate ? (
                                    <p className="text-xs font-semibold text-red-500">{mergedErrors.drawDate}</p>
                                ) : null}
                            </div>

                            <div className="flex flex-col gap-2">
                                <div className="flex items-center justify-between">
                                    <label className="text-sm font-bold text-[#111518] dark:text-white" htmlFor="participants">
                                        Participants List
                                    </label>
                                    <button
                                        className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                                        type="button"
                                    >
                                        <Upload className="size-4" aria-hidden="true" />
                                        Import CSV
                                    </button>
                                </div>
                                <p className="mb-1 text-xs text-[#60798a] dark:text-gray-400">
                                    Enter one name or email per line.
                                </p>
                                <div className="group relative">
                                    <textarea
                                        className="w-full rounded-lg border-[#dbe1e6] p-4 font-mono text-sm placeholder:italic focus:border-primary focus:ring-primary dark:border-[#2a3948] dark:bg-[#101a22] dark:text-white"
                                        id="participants"
                                        name="participants"
                                        placeholder="john.doe@email.com
@username123
sarah_smith..."
                                        rows={10}
                                        value={participantsText}
                                        onChange={(event) => setParticipantsText(event.target.value)}
                                    />
                                    <div className="absolute bottom-4 right-4 rounded bg-primary/10 px-2 py-1 text-[10px] font-bold text-primary">
                                        {participants.length} PARTICIPANTS
                                    </div>
                                </div>
                                {mergedErrors.participants ? (
                                    <p className="text-xs font-semibold text-red-500">{mergedErrors.participants}</p>
                                ) : null}
                                <div className="mt-2 flex items-center gap-2 rounded-lg border border-primary/20 bg-blue-50 p-3 dark:bg-primary/5">
                                    <Info className="size-4 text-primary" aria-hidden="true" />
                                    <p className="text-xs leading-tight text-primary/80">
                                        Your data is encrypted and deleted automatically 30 days after the draw.
                                    </p>
                                </div>
                            </div>

                            <button
                                className="mt-2 inline-flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white transition-all hover:shadow-lg hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
                                type="submit"
                                disabled={isPending}
                            >
                                {isPending ? "Validating..." : "Continue to payment"}
                            </button>
                        </form>
                    </section>
                </div>

                <aside className="lg:col-span-1">
                    <div className="sticky top-6 space-y-4">
                        <div className="overflow-hidden rounded-xl border border-[#dbe1e6] bg-white shadow-lg dark:border-[#2a3948] dark:bg-[#1a2632]">
                            <div className="border-b border-[#dbe1e6] bg-primary/5 p-6 dark:border-[#2a3948] dark:bg-primary/10">
                                <h3 className="text-lg font-bold text-[#111518] dark:text-white">Order Summary</h3>
                            </div>
                            <div className="space-y-4 p-6">
                                <div className="flex justify-between text-sm">
                                    <span className="text-[#60798a] dark:text-gray-400">Basic Platform Fee</span>
                                    <span className="font-medium text-[#111518] dark:text-white">$5.00</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-[#60798a] dark:text-gray-400">
                                        Participants Cost ({participants.length})
                                    </span>
                                    <span className="font-medium text-[#111518] dark:text-white">$0.00</span>
                                </div>
                                <div className="my-2 h-px bg-[#dbe1e6] dark:bg-[#2a3948]"></div>
                                <div className="flex items-center justify-between">
                                    <span className="text-xl font-bold text-[#111518] dark:text-white">Total</span>
                                    <span className="text-2xl font-extrabold text-primary">$5.00</span>
                                </div>
                                <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-4 text-base font-bold text-white shadow-md transition-all hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]">
                                    <CreditCard className="size-5" aria-hidden="true" />
                                    Pay and Generate Raffle
                                </button>
                                <div className="mt-6 flex flex-col items-center gap-4">
                                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#60798a] dark:text-gray-400">
                                        Secure Checkout
                                    </p>
                                    <div className="flex gap-3 grayscale opacity-60 transition-all hover:grayscale-0">
                                        <div className="flex h-6 w-10 items-center justify-center rounded bg-gray-100 dark:bg-gray-800">
                                            <CreditCard className="size-4" aria-hidden="true" />
                                        </div>
                                        <div className="flex h-6 w-10 items-center justify-center rounded bg-gray-100 dark:bg-gray-800">
                                            <Wifi className="size-4" aria-hidden="true" />
                                        </div>
                                        <div className="flex h-6 w-10 items-center justify-center rounded bg-gray-100 dark:bg-gray-800">
                                            <ShieldCheck className="size-4" aria-hidden="true" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-xl border border-primary/10 bg-[#f0f9ff] p-5 dark:bg-primary/5">
                            <h4 className="mb-2 flex items-center gap-2 text-sm font-bold text-primary">
                                <HelpCircle className="size-4" aria-hidden="true" />
                                Need help?
                            </h4>
                            <p className="text-xs leading-relaxed text-[#60798a] dark:text-gray-400">
                                Our support team is online 24/7 to help you with your raffle setup.{" "}
                                <a className="font-semibold text-primary underline" href="#">
                                    Chat with us
                                </a>
                                .
                            </p>
                        </div>
                    </div>
                </aside>
            </div>
        </div>
    );
}
