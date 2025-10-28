'use client';

import { useState } from 'react';

export default function LoginForm() {
    const [formData, setFormData] = useState({ email: "", password: "" });
    const [errors, setErrors] = useState({ email: false, password: false });
    const [submitMessage, setSubmitMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({ ...prev, [name]: value }));

        if (name === "email") {
            const emailValid = /\S+@\S+\.\S+/.test(value);
            setErrors(prev => ({ ...prev, email: !emailValid }));
        }
        if (name === "password") {
            setErrors(prev => ({ ...prev, password: value.length < 10 }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!errors.email && !errors.password && formData.email && formData.password) {
            setSubmitMessage("Form submitted successfully!");
        } else {
            setSubmitMessage("Input Correct details before submitting.");
        }
    };

    return (
        <form className="max-w-xl mx-auto p-4 space-y-4" onSubmit={handleSubmit}>
            <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange}
                className={`w-full border rounded px-3 py-2 ${errors.email ? 'border-red-500' : ''}`} />
            {errors.email && <p className="text-red-500 text-sm">Invalid email</p>}

            <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange}
                className={`w-full border rounded px-3 py-2 ${errors.password ? 'border-red-500' : ''}`} />
            {errors.password && <p className="text-red-500 text-sm">Password must be at least 10 characters</p>}

            <button type="submit" className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700" >Login</button>

            {submitMessage && (
                <p className={`text-center text-sm font-medium ${submitMessage.includes("successfully") ? "text-green-600" : "text-red-600"}`}>
                    {submitMessage}
                </p>
            )}
        </form>
    );
}
