export default function PebloLandingPage() {
  const features = [
    {
      title: "AI Summaries",
      desc: "Generate smart summaries for long notes instantly using Gemini AI.",
      icon: "🧠",
    },
    {
      title: "Secure Authentication",
      desc: "JWT-based login system with protected routes and secure APIs.",
      icon: "🔐",
    },
    {
      title: "Smart Search",
      desc: "Search notes in real-time with lightning-fast filtering.",
      icon: "⚡",
    },
    {
      title: "Cloud Storage",
      desc: "Your notes are securely stored in Neon PostgreSQL database.",
      icon: "☁️",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">

      {/* Navbar */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-white/10 backdrop-blur-xl sticky top-0 z-50 bg-black/70">
        <h1 className="text-3xl font-black tracking-wide bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Peblo AI Notes
        </h1>

        <div className="hidden md:flex items-center gap-8 text-gray-300 font-medium">
          <a href="#features" className="hover:text-cyan-400 transition">
            Features
          </a>

          <a href="#about" className="hover:text-cyan-400 transition">
            About
          </a>

          <a href="#contact" className="hover:text-cyan-400 transition">
            Contact
          </a>
        </div>

        <div className="flex gap-4">
          <a 
          href="/login"
          className="px-5 py-2 rounded-xl border border-white/20 hover:bg-white hover:text-black transition duration-300"
          >
            Login
          </a>
          {/* <button className="px-5 py-2 rounded-xl border border-white/20 hover:bg-white hover:text-black transition duration-300">
            Login
          </button> */}

          <a
         href="/signup"
          className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-900 transition duration-300 shadow-lg shadow-cyan-500/30"
           >
         Get Started
        </a>

          {/* <button className="px-5 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition duration-300 shadow-lg shadow-cyan-500/30">
            Get Started
          </button> */}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-32">

        <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 blur-3xl rounded-full top-10 left-1/2 -translate-x-1/2 animate-pulse" />

        <div className="relative z-10 max-w-5xl">

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 mb-8 text-cyan-300 font-medium">
            🚀 AI Powered Note Taking Platform
          </div>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
            Your Notes.
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent animate-pulse">
              Enhanced By AI.
            </span>
          </h1>

          <p className="text-gray-300 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed mb-10">
            Peblo AI Notes helps you create, manage, summarize, and organize notes intelligently with Gemini AI integration.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a
            href="/signup"
            className="px-10 py-4 rounded-2xl bg-cyan-500 hover:scale-105 hover:bg-cyan-400 transition duration-300 text-lg font-semibold shadow-2xl shadow-cyan-500/30"
             >
           Start Writing
           </a>
            {/* <button className="px-10 py-4 rounded-2xl bg-cyan-500 hover:scale-105 hover:bg-cyan-400 transition duration-300 text-lg font-semibold shadow-2xl shadow-cyan-500/30">
              Start Writing
            </button> */}

           <a
          href="#features"
         className="px-10 py-4 rounded-2xl border border-white/20 hover:bg-white hover:text-black transition duration-300 text-lg font-semibold"
          >
          Explore Features
          </a> 

            {/* <button className="px-10 py-4 rounded-2xl border border-white/20 hover:bg-white hover:text-black transition duration-300 text-lg font-semibold">
              Explore Features
            </button> */}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 px-8 py-16 max-w-6xl mx-auto">

        <div className="bg-white/5 border border-white/10 rounded-3xl p-10 text-center hover:scale-105 transition duration-300 backdrop-blur-xl">
          <h2 className="text-5xl font-black text-cyan-400 mb-3">10K+</h2>
          <p className="text-gray-300 text-lg">AI Summaries Generated</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-10 text-center hover:scale-105 transition duration-300 backdrop-blur-xl">
          <h2 className="text-5xl font-black text-blue-400 mb-3">99.9%</h2>
          <p className="text-gray-300 text-lg">Secure Cloud Storage</p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-10 text-center hover:scale-105 transition duration-300 backdrop-blur-xl">
          <h2 className="text-5xl font-black text-purple-400 mb-3">24/7</h2>
          <p className="text-gray-300 text-lg">Access Anywhere</p>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="px-8 py-28 max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <h2 className="text-5xl font-black mb-6">
            Powerful Features
          </h2>

          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            Everything you need for modern AI-powered note management.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:-translate-y-4 hover:border-cyan-400/50 transition duration-500 backdrop-blur-xl"
            >
              <div className="text-6xl mb-6 group-hover:scale-110 transition duration-300">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Showcase */}
      <section id="about" className="px-8 py-28 bg-gradient-to-b from-black to-gray-950">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

          <div>
            <h2 className="text-5xl font-black leading-tight mb-8">
              Experience The Future Of Smart Notes
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Peblo AI Notes combines powerful full-stack architecture with cutting-edge AI to help you stay productive, organized, and creative.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-4 h-4 rounded-full bg-cyan-400 mt-2" />
                <p className="text-gray-300 text-lg">
                  AI-powered note summaries and smart organization.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-4 h-4 rounded-full bg-blue-400 mt-2" />
                <p className="text-gray-300 text-lg">
                  Full-stack secure architecture using Next.js and Prisma.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-4 h-4 rounded-full bg-purple-400 mt-2" />
                <p className="text-gray-300 text-lg">
                  Beautiful modern dashboard with seamless UX.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full" />

            <div className="relative bg-white/5 border border-white/10 rounded-[2rem] p-8 backdrop-blur-xl shadow-2xl shadow-cyan-500/10 hover:scale-105 transition duration-500">

              <div className="bg-black rounded-2xl p-6 border border-white/10">

                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold">
                    AI Dashboard
                  </h3>

                  <div className="px-4 py-2 rounded-full bg-green-500/20 text-green-400 text-sm">
                    Active
                  </div>
                </div>

                <div className="space-y-5">

                  <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
                    <h4 className="font-bold text-lg mb-2">
                      Meeting Notes
                    </h4>
                    <p className="text-gray-400 text-sm">
                      AI generated concise summary for productivity.
                    </p>
                  </div>

                  <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
                    <h4 className="font-bold text-lg mb-2">
                      Startup Ideas
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Organized thoughts with intelligent categorization.
                    </p>
                  </div>

                  <div className="bg-cyan-500 rounded-2xl p-5 text-black font-bold text-lg hover:scale-105 transition duration-300 cursor-pointer text-center">
                    Generate AI Summary
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="px-8 py-32 text-center relative overflow-hidden">

        <div className="absolute w-[600px] h-[600px] bg-purple-500/20 blur-3xl rounded-full left-1/2 -translate-x-1/2 top-0" />

        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-6xl font-black mb-8 leading-tight">
            Ready To Build Smarter Notes?
          </h2>

          <p className="text-gray-400 text-xl mb-10 leading-relaxed">
            Start your productivity journey with Peblo AI Notes today.
          </p>

          <button className="px-12 py-5 rounded-3xl bg-gradient-to-r from-cyan-400 to-blue-500 text-black text-xl font-black hover:scale-110 transition duration-300 shadow-2xl shadow-cyan-500/30">
            Launch App 🚀
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-white/10 px-8 py-10 text-center text-gray-500">
        © 2026 Peblo AI Notes • Built with Next.js, Prisma, Neon & Gemini AI.
      </footer>

    </div>
  );
}



// import Image from "next/image";

// export default function Home() {
//   return (
//     <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//       <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//         <Image
//           className="dark:invert"
//           src="/next.svg"
//           alt="Next.js logo"
//           width={100}
//           height={20}
//           priority
//         />
//         <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
//           <h1 className="max-w-xs text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
//             To get started, edit the page.tsx file.
//           </h1>
//           <p className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400">
//             Looking for a starting point or more instructions? Head over to{" "}
//             <a
//               href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Templates
//             </a>{" "}
//             or the{" "}
//             <a
//               href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//               className="font-medium text-zinc-950 dark:text-zinc-50"
//             >
//               Learning
//             </a>{" "}
//             center.
//           </p>
//         </div>
//         <div className="flex flex-col gap-4 text-base font-medium sm:flex-row">
//           <a
//             className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[158px]"
//             href="https://vercel.com/new?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             <Image
//               className="dark:invert"
//               src="/vercel.svg"
//               alt="Vercel logomark"
//               width={16}
//               height={16}
//             />
//             Deploy Now
//           </a>
//           <a
//             className="flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
//             href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
//             target="_blank"
//             rel="noopener noreferrer"
//           >
//             Documentation
//           </a>
//         </div>
//       </main>
//     </div>
//   );
// }
