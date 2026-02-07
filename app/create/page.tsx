import { CreateRaffleForm } from "./CreateRaffleForm";

export default function CreateRafflePage() {
    return (
        <div className="flex min-h-screen flex-col text-[#111518] transition-colors duration-200 dark:text-white">
            <main className="flex flex-1 flex-col items-center px-4 py-10">
                <div className="w-full max-w-[1000px]">
                    <CreateRaffleForm />
                </div>
            </main>

            <footer className="border-t border-[#dbe1e6] bg-white py-8 text-center dark:border-[#2a3948] dark:bg-[#1a2632]">
                <p className="text-sm text-[#60798a] dark:text-gray-500">
                    © 2024 Sortealo. All rights reserved. Secure and transparent draws.
                </p>
            </footer>
        </div>
    );
}
