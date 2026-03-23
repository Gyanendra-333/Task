import Img from "../assets/img6.png";


const HeroPage3 = () => {
    return (
        <div className="w-full bg-gray-100 px-4 md:px-12 py-16">

            <div className="max-w-7xl mx-auto">

                {/* Top Section */}
                <div className="flex flex-col md:flex-row justify-between gap-10 mb-12">

                    {/* Left Small Title */}
                    <p className="text-sm tracking-widest text-gray-600">
                        FACILITIES
                    </p>

                    {/* Right Heading */}
                    <h2 className="text-2xl md:text-4xl font-serif text-gray-800 max-w-xl leading-snug">
                        Carefully Designed Infrastructure For Living,
                        Working, And Growth
                    </h2>
                </div>

                {/* Bottom Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">

                    {/* LEFT IMAGE */}
                    <div>
                        <img
                            src={Img}
                            alt="Facility"
                            className="w-full h-[350px] md:h-[450px] object-cover rounded-lg"
                        />
                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="space-y-6">

                        {/* Item 1 */}
                        <div className="border-b pb-4">
                            <h3 className="font-semibold text-gray-800">
                                BUSINESS HUB
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim...
                            </p>
                        </div>

                        {/* Active Item */}
                        <div className="bg-black text-white p-4 rounded">
                            <h3 className="font-semibold">
                                BUSINESS HUB
                            </h3>
                            <p className="text-sm mt-1 opacity-80">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim...
                            </p>
                        </div>

                        {/* Item 3 */}
                        <div className="border-b pb-4">
                            <h3 className="font-semibold text-gray-800">
                                BUSINESS HUB
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim...
                            </p>
                        </div>

                        {/* Item 4 */}
                        <div className="border-b pb-4">
                            <h3 className="font-semibold text-gray-800">
                                BUSINESS HUB
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim...
                            </p>
                        </div>

                        {/* Item 5 */}
                        <div>
                            <h3 className="font-semibold text-gray-800">
                                BUSINESS HUB
                            </h3>
                            <p className="text-sm text-gray-500 mt-1">
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim...
                            </p>
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
};

export default HeroPage3;