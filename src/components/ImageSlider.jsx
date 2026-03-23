import Img1 from "../assets/img3.png";
import Img2 from "../assets/img4.png";
import Img3 from "../assets/img5.png";

const ImageSlider = () => {
    return (
        <div className="w-full bg-gray-100 py-16 px-4 md:px-12">

            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

                {/* CARD 1 */}
                <div className="relative overflow-hidden rounded-xl group cursor-pointer">
                    <img
                        src={Img1}
                        alt="Residential"
                        className="w-full h-[350px] md:h-[450px] object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition duration-300"></div>

                    {/* Label */}
                    <p className="absolute top-4 left-4 text-white text-sm font-medium">
                        Residential
                    </p>
                </div>

                {/* CARD 2 (WITH CONTENT) */}
                <div className="relative overflow-hidden rounded-xl group cursor-pointer">
                    <img
                        src={Img2}
                        alt="Commercial"
                        className="w-full h-[350px] md:h-[450px] object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/20"></div>

                    {/* Top Label */}
                    <p className="absolute top-4 left-4 text-white text-sm font-medium">
                        Commercial
                    </p>

                    {/* Bottom Content */}
                    <div className="absolute bottom-6 left-6 text-white">
                        <h3 className="text-lg md:text-xl font-semibold">
                            Elegant Living Spaces
                        </h3>
                        <p className="text-sm opacity-90">
                            Designed For Modern Families.
                        </p>

                        <button className="mt-3 bg-red-700 hover:bg-red-800 px-4 py-1 rounded-full text-sm transition">
                            Read More
                        </button>
                    </div>
                </div>

                {/* CARD 3 */}
                <div className="relative overflow-hidden rounded-xl group cursor-pointer">
                    <img
                        src={Img3}
                        alt="Residential"
                        className="w-full h-[350px] md:h-[450px] object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition duration-300"></div>

                    {/* Label */}
                    <p className="absolute top-4 left-4 text-white text-sm font-medium">
                        Residential
                    </p>
                </div>

            </div>
        </div>
    );
};

export default ImageSlider;