import React, { useState } from "react";
import { motion } from "framer-motion";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState({ submitting: false, success: null, error: null });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!form.name.trim()) return "Please enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return "Please enter a valid email.";
    if (!form.message.trim()) return "Please enter a message.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: null, error: null });

    const errorMsg = validate();
    if (errorMsg) {
      setStatus({ submitting: false, success: null, error: errorMsg });
      return;
    }

    try {
      // Simulated API call
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus({ submitting: false, success: "Thanks — I've received your message!", error: null });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      setStatus({ submitting: false, success: null, error: "Failed to send message. Try again later." });
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-8 md:p-12"
      >
        <header className="mb-6">
          <h1 className="text-3xl md:text-4xl font-bold">Contact Us</h1>
          <p className="mt-2 text-sm text-gray-600">We’d love to hear from you! Fill out the form and we’ll respond as soon as possible.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 md:col-span-1">
            <label className="block">
              <span className="text-sm font-medium text-gray-700">Name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2"
                placeholder="Your full name"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700">Email</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2"
                placeholder="you@example.com"
                required
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700">Subject</span>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2"
                placeholder="What is this about?"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-gray-700">Message</span>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:ring-indigo-500 focus:border-indigo-500 p-2 min-h-[120px]"
                placeholder="Write your message here..."
                required
              />
            </label>

            <button
              type="submit"
              disabled={status.submitting}
              className="w-full py-2 px-4 bg-indigo-600 text-white font-medium rounded-md shadow hover:bg-indigo-700 disabled:opacity-50"
            >
              {status.submitting ? "Sending..." : "Send Message"}
            </button>

            {status.error && <p className="text-sm text-red-600 mt-2">{status.error}</p>}
            {status.success && <p className="text-sm text-green-600 mt-2">{status.success}</p>}
          </form>

          {/* Contact Info */}
          <aside className="md:col-span-1 bg-gray-50 rounded-md p-6">
            <h2 className="text-lg font-semibold">Other ways to reach us</h2>
            <ul className="mt-4 space-y-2 text-sm text-gray-700">
              <li><strong>Email:</strong> hello@example.com</li>
              <li><strong>Phone:</strong> +1 (555) 123-4567</li>
              <li><strong>Location:</strong> Remote — GMT+5:30 (India)</li>
            </ul>
            <div className="mt-4">
              <h3 className="text-sm font-medium">Follow us</h3>
              <div className="flex gap-3 mt-2">
                <a href="#" className="text-indigo-600 hover:underline text-sm">Twitter</a>
                <a href="#" className="text-indigo-600 hover:underline text-sm">LinkedIn</a>
                <a href="#" className="text-indigo-600 hover:underline text-sm">GitHub</a>
              </div>
            </div>
          </aside>
        </div>
      </motion.section>
    </main>
  );
}