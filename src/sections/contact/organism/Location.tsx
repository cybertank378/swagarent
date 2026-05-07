export default function Location() {
    return (
        <div className="w-full h-full">
            <p className="bold  text-sm text-neutral-700 mb-4">
                Jl H Nawawi RT 02  RW 02 No 107 Cirimekar <br />
                Cibinong 16917
            </p>
            <div className="aspect-w-16 aspect-h-9 rounded-lg overflow-hidden shadow">
                <iframe
                    src="https://www.google.com/maps?q=-6.4701736,106.8506243&z=17&output=embed"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
        </div>
    );
}