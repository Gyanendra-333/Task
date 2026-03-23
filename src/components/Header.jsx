import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { HiOutlineMenuAlt3 } from "react-icons/hi";

const Header = () => {
    return (
        <header className="w-full bg-white shadow-sm">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">

                {/* LEFT - Logo */}
                <div className="flex items-center gap-2">
                    <img
                        src="https://media.licdn.com/dms/image/v2/D560BAQFF6qVi-wvtqw/company-logo_200_200/B56ZjhR6K_HMAI-/0/1756126228701/ritzmediaworld_logo?e=2147483647&v=beta&t=tX_aRgPfD6CQIWNsNGok_oBnFGpfqru4vbA2pIABFNc" // apna logo yaha daalo
                        alt="Mansha Logo"
                        className="h-10 w-auto"
                    />
                    <span className="text-sm font-semibold text-gray-700 tracking-wide">
                        MANSHA
                    </span>
                </div>

                {/* RIGHT - Icons */}
                <div className="flex items-center gap-6 text-gray-700">

                    {/* Phone */}
                    <FaPhoneAlt className="text-lg cursor-pointer hover:text-black transition" />

                    {/* WhatsApp */}
                    <FaWhatsapp className="text-xl cursor-pointer hover:text-green-500 transition" />

                    {/* Menu */}
                    <HiOutlineMenuAlt3 className="text-2xl cursor-pointer hover:text-black transition" />

                </div>
            </div>
        </header>
    );
};

export default Header;