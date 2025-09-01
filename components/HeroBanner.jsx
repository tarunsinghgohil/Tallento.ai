import { Briefcase, Users, Shield, Search } from "lucide-react";
import FeatureCard from "./FeatureCard";
import StatCard from "./StatCard";

const tags = [
  "Social Science Teacher",
  "Math Faculty",
  "Front-End Developer",
  "Data Analyst",
  "Content Writer"
];

export default function HeroBanner() {
  return (
    <section className="pt-8 md:pt-10">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-12 gap-6 items-center header-class">
          <div className="lg:col-span-7">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
              Find Your Dream Job Now
            </h1>
            <p className="mt-3 text-slate-300 max-w-2xl">
              Search thousands of roles from trusted companies. Filter by category, keywords, and location to land the perfect opportunity.
            </p>

            {/* Search bar */}
            <div className="mt-6 p-2 rounded-2xl bg-slate-900/70 border border-white/5">
              <div className="flex flex-col sm:flex-row gap-2">
                <select
                  className="flex-1 rounded-xl bg-slate-800/70 text-slate-100 px-3 py-2 border border-white/5 focus:outline-none focus:ring-2 focus:ring-purple-500/40"
                  defaultValue="all"
                >
                  <option value="all">All Categories</option>
                  <option value="it">IT & Software</option>
                  <option value="education">Education</option>
                  <option value="marketing">Marketing</option>
                </select>
                <div className="flex-1 relative">
                  <input
                    type="text"
                    placeholder="Search by title, skills, keywords..."
                    className="w-full rounded-xl bg-slate-800/70 text-slate-100 px-3 py-2 border border-white/5 focus:outline-none focus:ring-2 focus:ring-purple-500/40"
                  />
                  <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
                <button className="whitespace-nowrap rounded-xl px-4 py-2 font-medium text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-purple-400/50">
                  Find Jobs
                </button>
              </div>

              {/* Suggested tags */}
              <div className="mt-3 flex flex-wrap gap-2">
                {tags.map((t) => (
                  <button
                    key={t}
                    className="px-3 py-1 rounded-full text-xs bg-white/5 text-slate-200 hover:bg-white/10 border border-white/5"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Features */}
            <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              <FeatureCard
                icon={<Briefcase className="w-5 h-5 text-indigo-300" />}
                title="Verified Jobs"
                desc="Curated listings from reputable employers."
              />
              <FeatureCard
                icon={<Users className="w-5 h-5 text-purple-300" />}
                title="Top Companies"
                desc="Apply to employers that value talent and culture."
              />
              <FeatureCard
                icon={<Shield className="w-5 h-5 text-pink-300" />}
                title="Privacy First"
                desc="Your profile and data are secure with us."
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="gradient-border">
              <div className="gradient-border-inner bg-slate-900/60 p-6 rounded-2xl mt-8">
                <div className="grid grid-cols-3 gap-4">
                  <StatCard value="12,438" label="Jobs Available" />
                  <StatCard value="2,105" label="Companies Hiring" />
                  <StatCard value="87,920" label="Candidates" />
                </div>

                <div className="mt-6 rounded-xl bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 p-4 text-sm text-slate-300">
                  <p className="mb-1 font-medium text-white">Why Tallento.ai?</p>
                  <p>
                    We match ambition with opportunity using AI-powered recommendations and human insight.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
