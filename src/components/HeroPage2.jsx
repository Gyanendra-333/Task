
import heroImg from "../assets/img2.png";
import { FaArrowRight } from "react-icons/fa";

const HeroPage2 = () => {
    return (
        <div className="w-full h-auto">

            {/* Heading */}
            <div className="px-4 md:px-12 py-6">
                <h2 className="text-2xl md:text-3xl font-serif text-black">
                    Built On Trust
                </h2>
            </div>

            {/* Image Section */}
            <div className="w-full">
                <img
                    src={heroImg}
                    alt="Built on trust"
                    className="w-full h-[300px] md:h-[600px] object-cover object-top"
                />
            </div>

            {/* Bottom Content Section */}
            <div className="bg-gray-100 px-4 md:px-12 py-10">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">

                    {/* Left Title */}
                    <h3 className="text-2xl md:text-3xl font-serif text-gray-800 leading-snug">
                        Shaping Dreams <br /> Into Masterpieces
                    </h3>

                    {/* Center Paragraph */}
                    <p className="text-gray-600 text-sm md:text-base max-w-xl">
                        At Mansha Group, We Are One Of The Fastest-Growing Real Estate Developers In Faridabad, Built On A Foundation Of Quality, Innovation, And Customer Satisfaction. We Develop Thoughtfully Designed Residential And Commercial Spaces That Reflect Modern Living, With A Strong Commitment To Timely Delivery And Reliability.
                    </p>

                    {/* Button */}
                    <button className="flex items-center gap-2 border border-gray-400 px-4 py-2 rounded-full text-gray-700 hover:bg-black hover:text-white transition">
                        Discover Our Story <FaArrowRight size={12} />
                    </button>

                </div>
            </div>

        </div>
    );
};

export default HeroPage2;