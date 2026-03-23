import Img from "../assets/img9.png";

const Review = () => {
    return (
        <div className="bg-gray-50 py-16 px-4 md:px-10 lg:px-20">

            {/* Top Section */}
            <div className="grid md:grid-cols-3 gap-8 items-start">

                {/* Left Text */}
                <div>
                    <p className="text-sm text-red-500 font-semibold uppercase">
                        Clients Testimonials
                    </p>
                    <h2 className="text-3xl md:text-4xl font-bold mt-2">
                        What Our Clients Say
                    </h2>
                    <p className="text-gray-500 mt-4">
                        Don&apos;t just take our word for it, hear from the brands we've helped
                        transform.
                    </p>
                </div>

                {/* Testimonials */}
                {[1, 2].map((item, index) => (
                    <div
                        key={index}
                        className="bg-white p-6 rounded-xl shadow-md"
                    >
                        <p className="text-gray-500 text-sm leading-relaxed">
                            To me, advertising my brand was merely a means to ensure my
                            elongated presence in the market. Thanks to Ritz Media world, my
                            advertisements not only ensured my brand&apos;s sustenance but have
                            also got me a great number of quality leads.
                        </p>

                        <div className="mt-6">
                            <h4 className="font-semibold">Sonal goel</h4>
                            <p className="text-sm text-gray-400">Managing Director</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom CTA Section */}
            <div className="mt-16">
                <div className="relative rounded-3xl overflow-hidden">

                    {/* YOUR IMAGE */}
                    <img
                        src={Img}
                        alt="cta"
                        className="w-full h-[300px] md:h-[400px] object-cover"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center px-4">
                        <h2 className="text-white text-2xl md:text-4xl font-semibold">
                            GET YOUR PERSONALIZED OFFER
                        </h2>

                        <button className="mt-6 bg-white text-black px-6 py-2 rounded-full flex items-center gap-2 hover:gap-3 transition-all">
                            Get consultation
                            <span>→</span>
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default Review;