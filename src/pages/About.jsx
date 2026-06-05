import { useNavigate } from "react-router-dom"

export default function About() {
  const navigate= useNavigate()
  return (
    <div className="min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative px-6 md:px-12 lg:px-24 py-28 border-b border-slate-800">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full" />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="uppercase tracking-[6px] text-blue-400 font-semibold text-sm">
              About CareerAI
            </p>

            <h1 className="mt-6 text-5xl md:text-7xl font-black leading-tight">
              Building The Future
              <span className="text-blue-500"> Of Hiring</span>
            </h1>

            <p className="mt-8 text-slate-400 text-lg leading-9 max-w-2xl">
              CareerAI is a next-generation AI-powered hiring platform built to
              help candidates discover opportunities faster and help companies
              hire smarter.
            </p>

            <div className="mt-12 flex flex-col sm:flex-row gap-5">
              <button onClick={()=>navigate('/')} className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 transition text-lg font-semibold shadow-2xl shadow-blue-600/20 hover:scale-105 duration-300">
                Explore Jobs
              </button>

              <button className="px-8 py-4 rounded-2xl border border-slate-700 hover:bg-slate-900 transition text-lg font-semibold">
                Contact Us
              </button>
            </div>
          </div>

          {/* RIGHT SIDE CARD */}
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/20 blur-3xl rounded-full" />

            <div className="relative bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-[40px] p-10 shadow-2xl">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-slate-950 rounded-3xl p-8 border border-slate-800 hover:border-blue-500 transition duration-300">
                  <h1 className="text-5xl font-black text-blue-500">10K+</h1>
                  <p className="mt-3 text-slate-400 text-lg">
                    Active Candidates
                  </p>
                </div>

                <div className="bg-slate-950 rounded-3xl p-8 border border-slate-800 hover:border-blue-500 transition duration-300">
                  <h1 className="text-5xl font-black text-blue-500">2K+</h1>
                  <p className="mt-3 text-slate-400 text-lg">
                    Hiring Companies
                  </p>
                </div>

                <div className="bg-slate-950 rounded-3xl p-8 border border-slate-800 hover:border-blue-500 transition duration-300">
                  <h1 className="text-5xl font-black text-blue-500">95%</h1>
                  <p className="mt-3 text-slate-400 text-lg">
                    Hiring Success Rate
                  </p>
                </div>

                <div className="bg-slate-950 rounded-3xl p-8 border border-slate-800 hover:border-blue-500 transition duration-300">
                  <h1 className="text-5xl font-black text-blue-500">24/7</h1>
                  <p className="mt-3 text-slate-400 text-lg">
                    AI Assistance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION SECTION */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-28">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <p className="text-blue-400 uppercase tracking-[5px] font-semibold">
              Our Mission
            </p>

            <h1 className="mt-5 text-4xl md:text-6xl font-black leading-tight">
              Helping Talent Meet Opportunity
            </h1>

            <p className="mt-8 text-slate-400 text-lg leading-9">
              We believe the hiring process should be faster, smarter, and more
              transparent. CareerAI combines modern UI experiences with AI-based
              recommendations to create a platform that truly benefits both
              recruiters and job seekers.
            </p>
          </div>

          <div className="grid gap-6">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 transition duration-300 hover:-translate-y-1">
              <h2 className="text-2xl font-bold">AI-Powered Matching</h2>
              <p className="mt-4 text-slate-400 leading-8">
                Smart recommendations for both recruiters and candidates.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 transition duration-300 hover:-translate-y-1">
              <h2 className="text-2xl font-bold">Modern User Experience</h2>
              <p className="mt-4 text-slate-400 leading-8">
                Fast, beautiful and highly responsive platform design.
              </p>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-blue-500 transition duration-300 hover:-translate-y-1">
              <h2 className="text-2xl font-bold">Real Career Growth</h2>
              <p className="mt-4 text-slate-400 leading-8">
                Connecting ambitious people with world-class opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* TEAM SECTION */}
      <section className="border-t border-slate-800 border-b  bg-slate-900/40 py-28 px-6 md:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto text-center">
          <p className="uppercase tracking-[6px] text-blue-400 font-semibold text-sm">
            Our Vision
          </p>

          <h1 className="mt-6 text-4xl md:text-6xl font-black">
            Designed For The Next Generation
          </h1>

          <p className="mt-8 text-slate-400 text-lg leading-9 max-w-3xl mx-auto">
            CareerAI is built with a vision to transform how people discover
            jobs, build careers, and connect with companies.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-20">
            <div className="bg-slate-950 border border-slate-800 rounded-[32px] p-10 hover:border-blue-500 transition duration-300">
              <div className="w-20 h-20 rounded-3xl bg-blue-600/20 flex items-center justify-center text-3xl mx-auto">
                🚀
              </div>

              <h2 className="mt-8 text-2xl font-bold">
                Innovation
              </h2>

              <p className="mt-4 text-slate-400 leading-8">
                Building smarter systems for modern recruitment.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-[32px] p-10 hover:border-blue-500 transition duration-300">
              <div className="w-20 h-20 rounded-3xl bg-blue-600/20 flex items-center justify-center text-3xl mx-auto">
                🌍
              </div>

              <h2 className="mt-8 text-2xl font-bold">
                Global Reach
              </h2>

              <p className="mt-4 text-slate-400 leading-8">
                Connecting talent with opportunities worldwide.
              </p>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-[32px] p-10 hover:border-blue-500 transition duration-300">
              <div className="w-20 h-20 rounded-3xl bg-blue-600/20 flex items-center justify-center text-3xl mx-auto">
                💡
              </div>

              <h2 className="mt-8 text-2xl font-bold">
                Simplicity
              </h2>

              <p className="mt-4 text-slate-400 leading-8">
                Easy-to-use interfaces with premium experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-32 px-6 md:px-12 lg:px-24 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/10 blur-[180px] rounded-full" />

        <div className="relative max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black leading-tight">
            Ready To Build
            <span className="text-blue-500"> Your Future?</span>
          </h1>

          <p className="mt-8 text-slate-400 text-xl leading-9 max-w-3xl mx-auto">
            Discover opportunities, connect with recruiters, and take the next
            step in your career journey.
          </p>

          <button onClick={()=>navigate("/")} className="mt-12 px-10 py-5 rounded-2xl bg-blue-600 hover:bg-blue-700 transition text-xl font-semibold hover:scale-105 duration-300 shadow-2xl shadow-blue-600/20">
            Get Started Today
          </button>
        </div>
      </section>
    </div>
  )
}
