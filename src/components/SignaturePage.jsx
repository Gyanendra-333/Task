import Img1 from "../assets/img8.png";

const SignaturePage = () => {
    return (
        <div className="w-full bg-gray-100 px-4 md:px-12 py-16">

            <div className="max-w-7xl mx-auto">

                {/* Heading + Arrows */}
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl md:text-2xl font-serif text-gray-800">
                        Signature Masterpieces
                    </h2>

                    <div className="flex gap-2">
                        <div className="w-8 h-8 border rounded-full flex items-center justify-center cursor-pointer">
                            ←
                        </div>
                        <div className="w-8 h-8 border rounded-full flex items-center justify-center cursor-pointer">
                            →
                        </div>
                    </div>
                </div>

                {/* Main Image */}
                <div className="w-full mb-6">
                    <img
                        src={Img1}
                        alt="Signature"
                        className="w-full h-[250px] md:h-[450px] object-cover rounded"
                    />
                </div>

                {/* Bottom Section */}
                <div className="w-full bg-[#6b2d27] py-12 px-4 md:px-10">

                    {/* Center Heading */}
                    <div className="text-center text-white mb-10">
                        <h3 className="text-xl md:text-2xl font-serif">
                            Trust Mansha Group For Your Next Real Estate Investment
                        </h3>
                        <p className="text-sm mt-2 opacity-80">
                            Faridabad’s Most Reliable Developer.
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Card 1 */}
                        <div className="bg-white flex items-center gap-4 p-4">
                            <img
                                src={Img1}
                                alt="Award"
                                className="w-16 h-16 object-cover rounded"
                            />
                            <div>
                                <p className="text-xs text-gray-500 mb-1">
                                    November 10, 2025
                                </p>
                                <p className="text-sm text-gray-700">
                                    Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Do Eiusmod Tempor In...
                                </p>
                            </div>
                        </div>

                        {/* Card 2 (same image reused) */}
                        <div className="bg-white flex items-center gap-4 p-4">
                            <img
                                src={Img1}
                                alt="Award"
                                className="w-16 h-16 object-cover rounded"
                            />
                            <div>
                                <p className="text-xs text-gray-500 mb-1">
                                    November 10, 2025
                                </p>
                                <p className="text-sm text-gray-700">
                                    Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Do Eiusmod Tempor In...
                                </p>
                            </div>
                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
};

export default SignaturePage;