// "use client";
import { assets } from "@/assets/assets";
import { useState } from "react";
import Image from 'next/image';

export default function SignupModal({ onClose }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [agree, setAgree] = useState(false);
    const [alerts, setAlerts] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!agree) {
            alert("You must agree to the terms and conditions.");
            return;
        }
        alert("Account created!");
    };

    return (
        <div className="fixed inset-0 z-50 flex justify-center items-center p-6 bg-[rgba(82,82,122,0.2)]" onClick={onClose}>
            <div className="bg-white w-[40rem] max-h-[70vh] overflow-y-auto scrollbar-hide rounded-lg p-8 relative shadow-xl" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between">
                    <h3 className="font-semibold text-gray-800 mb-2">Sign up for Tripma</h3>
                    <button onClick={onClose} className=" text-3xl font-bold cursor-pointer hover:text-gray-700">&times;</button>
                </div>
                <p className="font-light text-sm text-gray-600 mb-4">
                    Tripma is totally free to use. Sign up using your email address or phone number below to get started.
                </p>

                <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                        type="text"
                        placeholder="Email or phone number"
                        className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full border border-gray-300 rounded-md px-4 py-2 text-sm"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <div className="flex items-start space-x-2 text-sm">
                        <input
                            type="checkbox"
                            checked={agree}
                            onChange={() => setAgree(!agree)}
                            className="mt-1 accent-indigo-600"
                        />
                        <label>
                            I agree to the{" "}
                            <a href="#" className="text-indigo-600 underline">
                                terms and conditions
                            </a>
                        </label>
                    </div>
                    <div className="flex items-start space-x-2 text-sm">
                        <input
                            type="checkbox"
                            checked={alerts}
                            onChange={() => setAlerts(!alerts)}
                            className="mt-1 accent-indigo-600"
                        />
                        <label>Send me the latest deal alerts</label>
                    </div>
                    <button
                        type="submit"
                        className="cursor-pointer w-full bg-indigo-600 text-white py-2 rounded-md font-medium hover:bg-indigo-700"
                    >
                        Create account
                    </button>
                </form>

                <div className="flex justify-center ">
                    <div className="w-full [@media(min-width:500px)]:w-3/5">
                        <div className="flex items-center mb-6">
                            <hr className="flex-grow border-gray-300" />
                            <span className="px-3 text-gray-400 text-sm">or</span>
                            <hr className="flex-grow border-gray-300" />
                        </div>

                        <div className="space-y-3">
                            <AuthButton icon={assets.google} text="Continue with Google" />
                            <AuthButton icon={assets.apple} text="Continue with Apple" />
                            <AuthButton icon={assets.facebook_color} text="Continue with Facebook" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function AuthButton({ icon, text }) {
    return (
        <button className="relative font-thin flex items-center justify-center w-full border border-indigo-500 text-indigo-600 rounded-md py-2 hover:bg-indigo-50 cursor-pointer">
            <div className="absolute left-4 flex items-center">
                <Image src={icon} alt="" className="w-6" />
            </div>
            <span className="text-sm">{text}</span>
        </button>
    );
}
