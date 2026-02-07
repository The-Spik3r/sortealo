import { Dice5 } from "lucide-react";

type LogoProps = {
    className?: string;
    iconClassName?: string;
    textClassName?: string;
};

export function Logo({ className, iconClassName, textClassName }: LogoProps) {
    return (
        <div className={`flex items-center gap-2 ${className ?? ""}`.trim()}>
            <div
                className={`size-8 flex items-center justify-center rounded-lg bg-primary text-white ${iconClassName ?? ""
                    }`.trim()}
            >
                <Dice5 className="size-5" aria-hidden="true" />
            </div>
            <h2
                className={`text-xl font-extrabold tracking-tight text-[#111518] dark:text-white ${textClassName ?? ""
                    }`.trim()}
            >
                Sortealo
            </h2>
        </div>
    );
}
