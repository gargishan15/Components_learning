import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="bg-white border-y">
            <div className="mx-auto w-full max-w-screen-7xl p-4 py-6 lg:py-8">
                <div className="md:flex md:justify-between">
                    <div className="mb-6 md:mb-0">
                        <Link to="/" className="flex items-center">
                            <img
                                src="https://alexharkness.com/wp-content/uploads/2020/06/logo-2.png"
                                className="mr-3 h-16"
                                alt="Logo"
                            />
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 gap-8 sm:gap-6 sm:grid-cols-3">
                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase">Resources</h2>
                            <ul className="text-gray-500 font-medium">
                                <li className="mb-4">
                                    <Link to="/" className="hover:underline">Home</Link>
                                </li>
                                <li>
                                    <Link to="/about" className="hover:underline">About</Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase">Follow us</h2>
                            <ul className="text-gray-500 font-medium">
                                <li className="mb-4">
                                    <a href="https://github.com/hiteshchoudhary" target="_blank" rel="noreferrer" className="hover:underline">
                                        Github
                                    </a>
                                </li>
                                <li>
                                    <Link to="/" className="hover:underline">Discord</Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h2 className="mb-6 text-sm font-semibold text-gray-900 uppercase">Legal</h2>
                            <ul className="text-gray-500 font-medium">
                                <li className="mb-4">
                                    <Link to="#" className="hover:underline">Privacy Policy</Link>
                                </li>
                                <li>
                                    <Link to="#" className="hover:underline">Terms & Conditions</Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <hr className="my-6 border-gray-200 sm:mx-auto lg:my-8" />

                <div className="sm:flex sm:items-center sm:justify-between">
                    <span className="text-sm text-gray-500 sm:text-center">
                        © 2025 <a href="https://hiteshchoudhary.com/" className="hover:underline">IshanGarg</a>. All Rights Reserved.
                    </span>

                    <div className="flex mt-4 space-x-5 sm:justify-center sm:mt-0">
                        <Link to="#" className="text-gray-500 hover:text-gray-900">
                            <svg
                                className="w-4 h-4"
                                aria-hidden="true"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="currentColor"
                                viewBox="0 0 8 19"
                            >
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M6.135 3H8V0H6.135A4.147 4.147 0 0 0 1.993 4.142V6H0v3h2v10h3V9h2.021L7.6 6H5V3.591A.6.6 0 0 1 5.592 3h.543Z"
                                />
                            </svg>
                            <span className="sr-only">Facebook page</span>
                        </Link>


                        <Link to="#" className="text-gray-500">
                            <svg
                                className="w-4 h-4"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 21 16"
                                fill="currentColor"
                            >
                                <path d="M17 0c1.1 0 2 .9 2 2v12l-2-2-1.7 1.7C13.9 14.5 12 16 10.5 16S7.1 14.5 5.7 13.7L4 12l-2 2V2c0-1.1.9-2 2-2h13Zm-8.8 4.5c-.6 0-1.1.4-1.1 1s.5 1 1.1 1 1.1-.4 1.1-1-.5-1-1.1-1Zm5.6 0c-.6 0-1.1.4-1.1 1s.5 1 1.1 1 1.1-.4 1.1-1-.5-1-1.1-1Z" />
                            </svg>
                            <span className="sr-only">Discord community</span>
                        </Link>


                        <Link to="#" className="text-gray-500">
                            <svg
                                className="w-4 h-4"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 17"
                                fill="currentColor"
                            >
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M20 1.894a8.14 8.14 0 0 1-2.356.646A4.07 4.07 0 0 0 19.45.3a8.29 8.29 0 0 1-2.605.98A4.12 4.12 0 0 0 9.85 4.038c0 .317.037.627.107.922A11.69 11.69 0 0 1 1.392.735a4.02 4.02 0 0 0 1.268 5.389A4.13 4.13 0 0 1 .8 5.85v.05a4.12 4.12 0 0 0 3.3 4.034 4.18 4.18 0 0 1-1.852.07 4.13 4.13 0 0 0 3.854 2.81A8.29 8.29 0 0 1 0 14.183a11.7 11.7 0 0 0 6.29 1.84c7.548 0 11.676-6.155 11.676-11.505 0-.176-.006-.35-.014-.525A8.18 8.18 0 0 0 20 1.894Z"
                                />
                            </svg>
                            <span className="sr-only">Twitter</span>
                        </Link>


                        <Link to="#" className="text-gray-500">
                            <svg
                                className="w-4 h-4"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                            >
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M10 .333A9.91 9.91 0 0 0 6.866 19.65c.5.093.679-.215.679-.477V17.2c-2.757.6-3.338-1.17-3.338-1.17a2.63 2.63 0 0 0-1.1-1.451c-.9-.614.07-.6.07-.6a2.08 2.08 0 0 1 1.517 1.02 2.11 2.11 0 0 0 2.884.823c.044-.503.268-.974.63-1.326-2.2-.25-4.516-1.1-4.516-4.9a3.83 3.83 0 0 1 1.02-2.659 3.56 3.56 0 0 1 .095-2.624s.832-.265 2.726 1.018a9.41 9.41 0 0 1 4.962 0c1.89-1.283 2.717-1.018 2.717-1.018.366.83.402 1.77.1 2.624a3.83 3.83 0 0 1 1.02 2.659c0 3.807-2.319 4.644-4.525 4.89.412.356.71 1.06.71 2.137v3.173c0 .265.18.574.681.476A9.91 9.91 0 0 0 10 .333Z"
                                />
                            </svg>
                            <span className="sr-only">GitHub</span>
                        </Link>

                        <Link to="#" className="text-gray-500">
                            <svg
                                className="w-4 h-4"
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                            >
                                <path
                                    fillRule="evenodd"
                                    clipRule="evenodd"
                                    d="M10 0a10 10 0 1 0 10 10A10.01 10.01 0 0 0 10 0Zm6.613 4.614a8.52 8.52 0 0 1 1.93 5.32 20.1 20.1 0 0 0-5.95-.275c-.058-.149-.12-.292-.182-.441a23.77 23.77 0 0 0-.566-1.24 11.42 11.42 0 0 0 4.768-3.364ZM8 1.707a8.82 8.82 0 0 1 2-.238 8.5 8.5 0 0 1 5.664 2.152A9.6 9.6 0 0 1 11.19 6.71 45.8 45.8 0 0 0 8 1.707Zm-6.358 6.555a8.57 8.57 0 0 1 4.73-5.98A54 54 0 0 1 9.54 7.223a32.05 32.05 0 0 1-7.898 1.04Zm2.01 7.46a8.52 8.52 0 0 1-2.2-5.707V9.75a31.68 31.68 0 0 0 8.777-1.22c.243.48.477.965.693 1.45-.115.03-.228.066-.337.1A13.58 13.58 0 0 0 3.65 15.72Zm6.35 3.462a8.5 8.5 0 0 1-5.243-1.8 11.72 11.72 0 0 1 6.7-5.332l.055-.02a35.62 35.62 0 0 1 1.82 6.476 8.45 8.45 0 0 1-3.332.676ZM14.77 17.1A37.24 37.24 0 0 0 13.113 11c1.96.04 3.65.36 5.32.365a8.56 8.56 0 0 1-3.66 5.734Z"
                                />
                            </svg>
                            <span className="sr-only">Dribbble</span>
                        </Link>

                    </div>
                </div>
            </div>
        </footer>
    );
}
