import Image from "next/image";

interface Props {
    image: string;
}

export default function ImageBanner({ image }: Props) {
    return (
        <div className="w-full relative mb-6 rounded-xl overflow-hidden">
            <Image
                src={image}
                alt="Banner Kendaraan"
                width={1200}
                height={600}
                className="w-full h-auto object-cover rounded-xl"
                priority
            />
        </div>
    );
}
