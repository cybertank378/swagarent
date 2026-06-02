import Image from "next/image";
import { useVehicleApi } from "@/modules/vehicle/presentation/hooks/useVehicleApi";
import VehicleSearchForm from "@/sections/vehicle/molecules/VehicleSearchForm";

// Komponen Banner Kendaraan
export default function VehicleBanner() {
    return (
        <section className="relative py-12 bg-neutral-50">
            {/* Container untuk gambar banner */}
            <div className="max-w-7xl mx-auto overflow-hidden rounded-xl">
                <Image
                    src="/assets/images/headers/vehicle-header.png"
                    alt="Banner"
                    width={1920}
                    height={500}
                    className="w-full h-auto object-cover"
                />
            </div>

            {/* Konten teks di atas gambar */}
            <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4">
                <div className="inline-block bg-green-100 text-green-900 px-4 py-1 rounded-md text-sm mb-4 font-semibold">
                    Temukan mobil untuk disewakan di area Anda
                </div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-2">
                    Temukan Mobil yang Paling Cocok Untuk Anda
                </h1>
                <p className="text-base sm:text-lg text-white/80 max-w-xl">
                    Cari dan temukan rental mobil terbaik dengan cara yang mudah
                </p>
            </div>

            {/* Form pencarian kendaraan di bawah banner */}
            <div className="relative z-20 -mt-16 px-4 max-w-screen-xl mx-auto">
                <VehicleSearchForm />
            </div>
        </section>
    );
}
