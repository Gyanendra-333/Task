import { FaArrowRight } from "react-icons/fa";
import heroImg from "../assets/heroImg.png";


const HeroPage = () => {
    return (
        <div className="w-full">
            {/* Top Section */}
            <div className="bg-gray-100 px-6 md:px-16 py-10">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

                    {/* Left Content */}
                    <div>
                        <h1 className="text-3xl md:text-5xl font-serif leading-tight text-gray-800">
                            Your Captivating <br />
                            <span className="text-red-800 font-semibold">Headline</span> Goes Here
                        </h1>
                    </div>

                    {/* Right Content */}
                    <div className="flex flex-col md:items-end gap-4">
                        <p className="text-gray-600 text-sm md:text-base">
                            with a leading real <br className="hidden md:block" />
                            estate agency
                        </p>

                        <button className="flex items-center gap-2 border border-red-400 text-red-500 px-4 py-2 rounded-full hover:bg-red-500 hover:text-white transition">
                            Get consultation <FaArrowRight size={12} />
                        </button>
                    </div>
                </div>
            </div>

            {/* Image Section */}
            <div className="w-full">
                <img
                    src={heroImg}
                    alt="Building"
                    className="w-full h-[250px] md:h-[500px] object-cover"
                />
            </div>
        </div>
    );
};

export default HeroPage;