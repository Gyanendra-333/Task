import Img from "../assets/img10.png";

const Footer = () => {
    return (
        <footer className="bg-[#6B2A23] text-white px-6 md:px-16 py-12 relative overflow-hidden">

            {/* Top Grid */}
            <div className="grid md:grid-cols-4 gap-10">

                {/* Logo + About */}
                <div>
                    <h2 className="text-xl font-semibold mb-4">MANSHA</h2>
                    <p className="text-sm text-gray-200 leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
                    </p>
                </div>

                {/* Projects */}
                <div>
                    <h3 className="font-semibold mb-4">PROJECTS</h3>
                    <ul className="space-y-2 text-sm text-gray-200">
                        <li className="hover:text-white cursor-pointer">Residential</li>
                        <li className="hover:text-white cursor-pointer">Commercial</li>
                    </ul>
                </div>

                {/* Our Story */}
                <div>
                    <h3 className="font-semibold mb-4">OUR STORY</h3>
                    <ul className="space-y-2 text-sm text-gray-200">
                        <li className="hover:text-white cursor-pointer">About Us</li>
                        <li className="hover:text-white cursor-pointer">Blogs</li>
                        <li className="hover:text-white cursor-pointer">FAQ</li>
                        <li className="hover:text-white cursor-pointer">Contact Us</li>
                    </ul>
                </div>

                {/* Stay Connected */}
                <div>
                    <h3 className="text-xl font-semibold mb-4">Stay connected</h3>

                    {/* Google Review */}
                    <div className="flex items-center gap-3 mb-4">
                        <div className="bg-white text-black px-2 py-1 rounded text-sm font-bold">
                            G
                        </div>
                        <div>
                            <p className="text-sm">Google review</p>
                            <p className="text-yellow-400 text-sm">4.8 ★★★★★</p>
                        </div>
                    </div>

                    {/* Social Icons */}
                    <div className="flex gap-3">
                        {["F", "X", "in", "ig", "yt"].map((icon, i) => (
                            <div
                                key={i}
                                className="w-8 h-8 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/40 cursor-pointer text-sm"
                            >
                                {icon}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Disclaimer */}
            <div className="mt-12 border-t border-white/20 pt-8">
                <h4 className="text-lg font-medium mb-3">Disclaimer</h4>
                <p className="text-sm text-gray-200 leading-relaxed max-w-3xl">
                    Mansha buildcon private limited, a trusted real estate developer, aims to provide accurate project information including pricing, layouts, and availability. However, all details are subject to change without prior notice. Images and amenities shown are for illustration purposes and may vary in actual delivery. We advise all buyers to verify information with authorized Mansha Group representatives before making investment decisions. Mansha Group is not liable for any discrepancies that may arise.
                </p>
            </div>

            {/* Bottom Line */}
            <div className="mt-8 border-t border-white/20 pt-4 text-sm text-gray-300">
                © 2026 Manshagroup. All Rights Reserved. Digital Media Planned By Ritz Media World
            </div>

            {/* Right Circular Image */}
            <div className="hidden md:block absolute bottom-0 right-0 w-[300px] h-[300px] lg:w-[400px] lg:h-[400px] rounded-full overflow-hidden translate-x-1/4 translate-y-1/4">
                <img
                    src={Img}
                    alt="footer visual"
                    className="w-auto h-auto object-contain "
                />
            </div>

        </footer>
    );
};

export default Footer;