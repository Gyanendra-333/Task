import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqData = [
    {
        question: "What Is Off-Plan Real Estate And Is It Worth Investing In It?",
        answer:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
    },
    {
        question: "What Is Off-Plan Real Estate And Is It Worth Investing In It?",
        answer: ""
    },
    {
        question: "What Is Off-Plan Real Estate And Is It Worth Investing In It?",
        answer: ""
    },
    {
        question: "What Is Off-Plan Real Estate And Is It Worth Investing In It?",
        answer: ""
    },
    {
        question: "What Is Off-Plan Real Estate And Is It Worth Investing In It?",
        answer: ""
    }
];

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    const toggleFAQ = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className="w-full bg-gray-100 px-4 md:px-12 py-16">

            <div className="max-w-5xl mx-auto">

                {/* Heading */}
                <h2 className="text-2xl md:text-3xl font-serif text-gray-800 mb-2">
                    Frequently Asked Questions
                </h2>
                <p className="text-sm text-gray-500 mb-10">
                    If You Have Any Other Questions, Please Email Us.
                </p>

                {/* FAQ List */}
                <div className="space-y-4">

                    {faqData.map((item, index) => (
                        <div
                            key={index}
                            className="border-b pb-4"
                        >

                            {/* Question */}
                            <div
                                onClick={() => toggleFAQ(index)}
                                className="flex justify-between items-center cursor-pointer"
                            >
                                <h3 className="text-base md:text-lg text-gray-800">
                                    {item.question}
                                </h3>

                                <span className="text-gray-600">
                                    {activeIndex === index ? (
                                        <FaChevronUp />
                                    ) : (
                                        <FaChevronDown />
                                    )}
                                </span>
                            </div>

                            {/* Answer */}
                            {activeIndex === index && item.answer && (
                                <p className="text-sm text-gray-500 mt-3">
                                    {item.answer}
                                </p>
                            )}
                        </div>
                    ))}

                </div>

            </div>
        </div>
    );
};

export default FAQ;