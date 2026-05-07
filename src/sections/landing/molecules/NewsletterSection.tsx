// File: src/sections/landing/molecules/NewsletterSection.tsx

"use client";

import Button from "@/shared/component/Button";

import Heading from "@/sections/landing/atomic/Heading";

/* =========================================================
 COMPONENT
========================================================= */

export default function NewsletterSection() {
    return (
        <section className="bg-white py-12">
            <div className="mx-auto max-w-4xl rounded bg-[#DDF5FA] px-6 py-12 text-center">
                <Heading
                    level={2}
                    className="mb-2 text-lg font-semibold uppercase text-gray-700"
                >
                    Berlangganan Berita
                </Heading>

                <p className="mb-6 text-sm text-gray-500">
                    Dapatkan informasi terbaru dari kami kapan saja dan di mana saja langsung ke email Anda.
                </p>

                <form className="mx-auto flex max-w-md flex-col items-center justify-center sm:flex-row">
                    <input
                        type="email"
                        placeholder="contoh@gmail.com"
                        className="w-full flex-1 rounded border border-gray-300 bg-white px-4 py-2 text-gray-700 placeholder-gray-400 focus:outline-none sm:rounded-l sm:rounded-r-none"
                    />

                    <Button
                        type="submit"
                        color="primary"
                        variant="filled"
                        size="md"
                        className="mt-2 w-full sm:mt-0 sm:w-auto sm:rounded-l-none"
                    >
                        Berlangganan
                    </Button>
                </form>
            </div>
        </section>
    );
}