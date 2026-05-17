"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [darkMode, setDarkMode] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [selectedService, setSelectedService] = useState<any>(null);

  useEffect(() => {
    setLoaded(true);
  }, []);

  const services = [
    {
      title: "AI Chatbot Development",
      description:
        "We create intelligent AI chatbots for websites, WhatsApp, Instagram, and customer support systems. These chatbots automate conversations, improve engagement, and provide human-like interactions powered by advanced AI technologies.",
    },
    {
      title: "Workflow Automation",
      description:
        "We automate repetitive business operations including CRM management, reporting, lead tracking, data processing, and workflow optimization to improve efficiency and reduce manual work.",
    },
    {
      title: "AI Voice Agents",
      description:
        "Our AI voice agents handle customer calls, appointment scheduling, reminders, and support conversations using realistic AI-powered speech technologies.",
    },
    {
      title: "Lead Generation Systems",
      description:
        "We build AI-powered lead generation systems that automatically identify, qualify, and manage potential clients while automating outreach and follow-ups.",
    },
    {
      title: "AI Customer Support",
      description:
        "24/7 AI customer support systems capable of handling FAQs, solving customer issues, managing support tickets, and improving response times.",
    },
    {
      title: "Custom AI Agents",
      description:
        "We develop fully customized AI agents for recruitment automation, AI sales systems, research workflows, and advanced business intelligence operations.",
    },
  ];

  return (
    <main
      className={`min-h-screen overflow-hidden relative transition-all duration-700 ${
        darkMode ? "bg-[#050505] text-white" : "bg-[#f5f7fb] text-black"
      }`}
    >
      {/* MATRIX / CODE BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden opacity-10 pointer-events-none">

        <div className="absolute top-0 left-0 text-xs text-cyan-400 animate-pulse whitespace-pre leading-5 p-10">
{`
const AI = "Nexora Systems";

function automateBusiness() {
  return "Future Powered";
}

while(true){
  optimize();
  scale();
  innovate();
}
`}
        </div>

        <div className="absolute right-0 top-40 text-xs text-purple-400 animate-pulse whitespace-pre leading-5 p-10">
{`
import intelligence from "future";

class Agent {
  constructor() {
    this.ai = true;
  }
}

executeAutomation();
`}
        </div>

        <div className="absolute bottom-0 left-1/3 text-xs text-blue-400 animate-pulse whitespace-pre leading-5 p-10">
{`
011010101010101010101010
AI AGENTS ACTIVE
WORKFLOW ONLINE
SYSTEM OPTIMIZED
011010101010101010101010
`}
        </div>
      </div>

      {/* GLOW BACKGROUND */}
      <div className="fixed inset-0 -z-10 overflow-hidden">

        <div
          className={`absolute top-[-200px] left-[-150px] w-[500px] h-[500px] rounded-full blur-3xl opacity-20 animate-pulse ${
            darkMode ? "bg-cyan-500" : "bg-cyan-300"
          }`}
        />

        <div
          className={`absolute bottom-[-200px] right-[-150px] w-[500px] h-[500px] rounded-full blur-3xl opacity-20 animate-pulse ${
            darkMode ? "bg-purple-500" : "bg-purple-300"
          }`}
        />
      </div>

      {/* NAVBAR */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b ${
          darkMode
            ? "bg-black/30 border-white/10"
            : "bg-white/30 border-black/10"
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

          {/* LOGO */}
          <h1 className="text-3xl font-black bg-gradient-to-r from-[#00D4FF] via-[#7C3AED] to-[#00FFA3] text-transparent bg-clip-text">
            Nexora Systems
          </h1>

          {/* DARK MODE BUTTON */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-5 py-2 rounded-full border transition-all duration-300 hover:scale-105 ${
              darkMode
                ? "border-white/10 bg-white/10 hover:bg-white/20"
                : "border-black/10 bg-black/10 hover:bg-black/20"
            }`}
          >
            {darkMode ? "Light" : "Dark"}
          </button>

        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center px-6">

        <div className="text-center max-w-5xl z-10">

          <div
            className={`transition-all duration-1000 ${
              loaded
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >

            <p className="uppercase tracking-[8px] text-cyan-400 mb-6">
              Future Of AI Automation
            </p>

            <h1 className="text-6xl md:text-8xl font-black leading-tight">

              <span className="bg-gradient-to-r from-[#00D4FF] via-[#7C3AED] to-[#00FFA3] text-transparent bg-clip-text">
                Nexora Systems
              </span>

            </h1>

            <p
              className={`mt-8 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed ${
                darkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              We build intelligent AI systems, futuristic automations,
              and scalable digital infrastructures for modern businesses.
            </p>

            <div className="mt-12 flex flex-col md:flex-row gap-5 justify-center">

              <button className="px-10 py-5 rounded-2xl bg-gradient-to-r from-[#00D4FF] via-[#7C3AED] to-[#00FFA3] hover:scale-105 transition-all duration-300 shadow-2xl shadow-cyan-500/20">
                Start Your Project
              </button>

              <button
                className={`px-10 py-5 rounded-2xl border transition-all duration-300 hover:scale-105 ${
                  darkMode
                    ? "border-white/10 hover:bg-white hover:text-black"
                    : "border-black/10 hover:bg-black hover:text-white"
                }`}
              >
                Explore Services
              </button>

            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative py-28 px-6 z-10">

        <div className="max-w-7xl mx-auto">

          <div className="text-center mb-20">

            <p className="uppercase tracking-[6px] text-cyan-400 mb-4">
              Our Services
            </p>

            <h2 className="text-5xl md:text-6xl font-black">
              AI Solutions
            </h2>

          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {services.map((service, i) => (
              <div
                key={i}
                onClick={() => setSelectedService(service)}
                className={`cursor-pointer group p-8 rounded-3xl border backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl ${
                  darkMode
                    ? "bg-white/5 border-white/10 hover:bg-white/10 hover:shadow-cyan-500/10"
                    : "bg-black/5 border-black/10 hover:bg-black/10"
                }`}
              >

                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-[#00D4FF] via-[#7C3AED] to-[#00FFA3] mb-6 group-hover:rotate-6 transition-all duration-500"></div>

                <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-[#00D4FF] via-[#7C3AED] to-[#00FFA3] text-transparent bg-clip-text">
                  {service.title}
                </h3>

                <p className={`${darkMode ? "text-gray-400" : "text-gray-700"}`}>
                  Click to view details
                </p>

              </div>
            ))}

          </div>
        </div>
      </section>

      {/* POPUP MODAL */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-md p-6">

          <div
            className={`max-w-2xl w-full rounded-3xl border p-10 relative animate-[fadeIn_.4s_ease] ${
              darkMode
                ? "bg-[#0b0b0b] border-white/10"
                : "bg-white border-black/10"
            }`}
          >

            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-5 right-5 text-2xl hover:text-red-500 transition"
            >
              ✕
            </button>

            <h2 className="text-4xl font-black bg-gradient-to-r from-[#00D4FF] via-[#7C3AED] to-[#00FFA3] text-transparent bg-clip-text">
              {selectedService.title}
            </h2>

            <p
              className={`mt-6 text-lg leading-relaxed ${
                darkMode ? "text-gray-300" : "text-gray-700"
              }`}
            >
              {selectedService.description}
            </p>

            <button className="mt-10 px-10 py-4 rounded-2xl bg-gradient-to-r from-[#00D4FF] via-[#7C3AED] to-[#00FFA3] hover:scale-105 transition-all duration-300">
              Book Consultation
            </button>

          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer
        className={`border-t py-10 text-center ${
          darkMode
            ? "border-white/10 text-gray-500"
            : "border-black/10 text-gray-700"
        }`}
      >
        © 2026 Nexora Systems. All rights reserved.
      </footer>
    </main>
  );
}