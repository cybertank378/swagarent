export default function Location() {
    return (
        <div className="h-full w-full">
            <p className="mb-4 text-sm font-bold text-neutral-700">
                Jl H Nawawi RT 02 RW 02 No 107 Cirimekar
                <br />
                Cibinong 16917
            </p>

            <div className="overflow-hidden rounded-lg shadow">
                <iframe
                    src="https://maps.google.com/maps?q=-6.4701736,106.8506243&z=17&output=embed"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                />
            </div>
        </div>
    );
}
