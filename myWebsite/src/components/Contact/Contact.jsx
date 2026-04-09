import React from "react";
export default function Contact() {
    return (
        <div className="w-full bg-white py-10 ">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

        
                <div className="flex items-start">
                    <img 
                        src="https://images.pexels.com/photos/30869089/pexels-photo-30869089.jpeg"
                        alt="contact"
                        className="rounded-xl shadow-md w-full object-cover"
                    />
                </div>

                
                <div className="bg-gray-100 p-6 rounded-xl flex flex-col items-start">
                    <h1 className="text-3xl font-extrabold text-gray-800">
                        Get in touch:
                    </h1>
                    <p className="text-lg text-gray-600 mt-2">
                        Fill in the form to start a conversation
                    </p>

                    <div className="mt-6 space-y-4 text-gray-600">

                        <div className="flex items-center gap-3">
                            <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" className="w-7 h-7">
                                <path d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0L6.343 16.66a8 8 0 1111.314 0z" />
                                <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span className="font-semibold">Acme Inc, Street, State, Postal Code</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" className="w-7 h-7">
                                <path d="M3 5a2 2 0 012-2h3.28l1.5 4.49-2.26 1.13a11 11 0 005.52 5.52l1.13-2.26 4.49 1.5V19a2 2 0 01-2 2h-1C9.7 21 3 14.28 3 6V5z" />
                            </svg>
                            <span className="font-semibold">+44 1234567890</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" className="w-7 h-7">
                                <path d="M3 8l8 5 8-5M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <span className="font-semibold">info@acme.org</span>
                        </div>

                    </div>

                </div>

               
                <form className="p-6 flex flex-col space-y-3">

                    <input
                        type="text"
                        placeholder="Full Name"
                        className="py-3 px-4 rounded-lg border border-gray-400 focus:border-orange-500 outline-none"
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        className="py-3 px-4 rounded-lg border border-gray-400 focus:border-orange-500 outline-none"
                    />

                    <input
                        type="tel"
                        placeholder="Telephone Number"
                        className="py-3 px-4 rounded-lg border border-gray-400 focus:border-orange-500 outline-none"
                    />

                    <button
                        type="submit"
                        className="bg-orange-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 transition"
                    >
                        Submit
                    </button>

                </form>

            </div>
        </div>
    );
}
