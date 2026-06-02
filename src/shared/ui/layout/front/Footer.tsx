import Image from "next/image";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-black-50 pt-12 pb-8 ">
            <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Brand */}
                <div>
                    <Image
                        src="/assets/logo/logo-footer.png"
                        alt="Swaga Rent Logo"
                        width={120}
                        height={40}
                        className="mb-4"
                    />
                    <p className="text-sm text-gray-500 max-w-xs">
                        Kami adalah layanan sewa mobil yang sudah dikenal luas, memiliki banyak
                        mitra, dan membantu Anda terhubung dengan perjalanan Anda untuk keperluan
                        rapat, acara, liburan, maupun perjalanan jarak jauh.
                    </p>
                    {/* Social icons
                    <div className="flex space-x-3 mt-4">
                        <a href="#" className="text-blue-600 hover:text-blue-800">
                            <FaLinkedin />
                        </a>
                        <a href="#" className="text-blue-600 hover:text-blue-800">
                            <FaTwitter />
                        </a>
                        <a href="#" className="text-blue-600 hover:text-blue-800">
                            <FaFacebook />
                        </a>
                        <a href="#" className="text-blue-600 hover:text-blue-800">
                            <FaInstagram />
                        </a>
                    </div>
                    */}
                </div>

                {/* Company */}
                <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Company</h3>
                    <ul className="space-y-2 text-sm text-gray-500">
                        {/*<li>
                            <Link href="/about">
                                <span className="text-blue-600">About Us</span>
                            </Link>
                        </li>
                        <li><Link href="/services">Services</Link></li>*/}
                        <li>
                            <Link href="/cars">Cars</Link>
                        </li>
                        <li>
                            <Link href="/destinations">Destinasi</Link>
                        </li>
                    </ul>
                </div>

                {/* Services
                <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Services</h3>
                    <ul className="space-y-2 text-sm text-gray-500">
                        <li><Link href="/services/instant-rent">Instant Rent</Link></li>
                        <li><Link href="/services/private-driver">Private Driver</Link></li>
                        <li><Link href="/services/long-trip">Long Trip</Link></li>
                    </ul>
                </div>

                {/* Support */}
                <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Support</h3>
                    <ul className="space-y-2 text-sm text-gray-500">
                        {/*<li><Link href="/blog">Blog</Link></li>
                        <li><Link href="/faq">FAQ</Link></li>*/}
                        <li>
                            <Link href="/contact">Call Center</Link>
                        </li>
                        {/*
                        <li><Link href="/partner">Partner With Us</Link></li>
                        <li><Link href="/terms">Terms & Condition</Link></li>*/}
                    </ul>
                </div>
            </div>

            {/* Blue underline only as wide as container */}
            <div className="max-w-7xl mx-auto px-4 mt-8">
                <div className="bg-blue-600 h-2" />
            </div>
        </footer>
    );
}
