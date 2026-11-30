
import React from "react";
import {
  Zap,
  Globe,
  Users,
  Star,
  Truck,
  ShieldCheck,
  HeartHandshake,
  Award,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router";

function About() {
  let navigate = useNavigate()
   return (
    <div className="min-h-screen w-full bg-[#0d0d0d] text-white">

      {/* Main Content */}
      <main className="mx-auto w-full max-w-[1000px] px-5 pb-16 pt-8 sm:px-8">

        {/* Header */}
        <section className="text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-[#c6ff00] text-black">
            <Zap size={23} fill="black" />
          </div>

          <h1 className="text-3xl font-bold sm:text-4xl">
            About <span className="text-[#c6ff00]">SkyMart</span>
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-xs leading-relaxed text-gray-500">
            SkyMart is a next-generation e-commerce platform built to make online
            <br className="hidden sm:block" />
            shopping fast, fair, and enjoyable — for everyone.
          </p>
        </section>

        {/* Stats */}
        <section className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">

          <div className="flex h-24 flex-col items-center justify-center rounded-xl border border-gray-400">
            <Globe size={17} className="mb-2 text-[#c6ff00]" />
            <h2 className="text-lg font-bold">20K+</h2>
            <p className="text-[10px] text-gray-500">Products</p>
          </div>

          <div className="flex h-24 flex-col items-center justify-center rounded-xl border border-gray-400">
            <Users size={17} className="mb-2 text-[#c6ff00]" />
            <h2 className="text-lg font-bold">50K+</h2>
            <p className="text-[10px] text-gray-500">Happy Customers</p>
          </div>

          <div className="flex h-24 flex-col items-center justify-center rounded-xl border border-gray-400">
            <Star size={17} className="mb-2 text-[#c6ff00]" />
            <h2 className="text-lg font-bold">4.9</h2>
            <p className="text-[10px] text-gray-500">Avg Rating</p>
          </div>

          <div className="flex h-24 flex-col items-center justify-center rounded-xl border border-gray-400">
            <Truck size={17} className="mb-2 text-[#c6ff00]" />
            <h2 className="text-lg font-bold">99%</h2>
            <p className="text-[10px] text-gray-500">On-Time Delivery</p>
          </div>

        </section>

        {/* Our Story */}
        <section className="mt-10 rounded-2xl border border-gray-400 p-6 sm:p-8">
          <h2 className="mb-4 text-lg font-bold">Our Story</h2>

          <div className="space-y-3 text-xs leading-relaxed text-gray-400">
            <p>
              SkyMart started in 2022 as a small side project — two engineers
              tired of bloated, slow e-commerce experiences. We asked ourselves:
              what if shopping online was actually enjoyable?
            </p>

            <p>
              Three years later, SkyMart serves over 50,000 customers across
              the country. We stock electronics, fashion, home essentials — all
              at prices that don't require a second mortgage.
            </p>

            <p>
              We're still the same team at heart: obsessed with speed,
              transparency, and making you feel good about every purchase you
              make here.
            </p>
          </div>
        </section>

        {/* What We Stand For */}
        <section className="mt-10">
          <h2 className="mb-5 text-center text-xl font-bold">
            What We Stand For
          </h2>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

            <div className="flex min-h-24 items-start gap-3 rounded-xl border border-gray-400 p-4">
              <div className="rounded-lg bg-[#c6ff00]/10 p-2 text-[#c6ff00]">
                <ShieldCheck size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold">Trust</h3>
                <p className="mt-1 text-xs leading-relaxed text-gray-500">
                  Every product is verified for quality and authenticity
                  before listing.
                </p>
              </div>
            </div>

            <div className="flex min-h-24 items-start gap-3 rounded-xl border border-gray-400 p-4">
              <div className="rounded-lg bg-[#c6ff00]/10 p-2 text-[#c6ff00]">
                <Truck size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold">Speed</h3>
                <p className="mt-1 text-xs leading-relaxed text-gray-500">
                  We obsess over delivery times so your orders arrive when
                  promised.
                </p>
              </div>
            </div>

            <div className="flex min-h-24 items-start gap-3 rounded-xl border border-gray-400 p-4">
              <div className="rounded-lg bg-[#c6ff00]/10 p-2 text-[#c6ff00]">
                <HeartHandshake size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold">Community</h3>
                <p className="mt-1 text-xs leading-relaxed text-gray-500">
                  Built around real customer feedback, not just business
                  metrics.
                </p>
              </div>
            </div>

            <div className="flex min-h-24 items-start gap-3 rounded-xl border border-gray-400 p-4">
              <div className="rounded-lg bg-[#c6ff00]/10 p-2 text-[#c6ff00]">
                <Award size={18} />
              </div>
              <div>
                <h3 className="text-sm font-bold">Quality</h3>
                <p className="mt-1 text-xs leading-relaxed text-gray-500">
                  We curate the best — no filler, no junk, just great
                  products.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* Meet The Team */}
        <section className="mt-10">
          <h2 className="mb-5 text-center text-xl font-bold">
            Meet the Team
          </h2>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

            <div className="flex min-h-24 flex-col items-center justify-center rounded-xl border border-gray-400 p-3">
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-[#c6ff00] font-bold text-black">
                A
              </div>
              <h3 className="text-xs font-bold">Aryan Shah</h3>
              <p className="mt-1 text-[10px] text-gray-500">Founder & CEO</p>
            </div>

            <div className="flex min-h-24 flex-col items-center justify-center rounded-xl border border-gray-400 p-3">
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 font-bold text-white">
                P
              </div>
              <h3 className="text-xs font-bold">Priya Mehta</h3>
              <p className="mt-1 text-[10px] text-gray-500">Head of Product</p>
            </div>

            <div className="flex min-h-24 flex-col items-center justify-center rounded-xl border border-gray-400 p-3">
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500 font-bold text-white">
                R
              </div>
              <h3 className="text-xs font-bold">Rohan Verma</h3>
              <p className="mt-1 text-[10px] text-gray-500">Lead Engineer</p>
            </div>

            <div className="flex min-h-24 flex-col items-center justify-center rounded-xl border border-gray-400 p-3">
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500 font-bold text-white">
                S
              </div>
              <h3 className="text-xs font-bold">Sneha Kapoor</h3>
              <p className="mt-1 text-[10px] text-gray-500">Design Director</p>
            </div>

          </div>
        </section>

        {/* CTA */}
        <section className="mt-10 rounded-2xl border border-[#c6ff00]/30 px-5 py-8 text-center">
          <h2 className="text-xl font-bold">Ready to shop?</h2>

          <p className="mt-2 text-xs text-gray-500">
            Explore our collection and experience unbeatable prices.
          </p>

          <button className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#c6ff00] px-6 py-3 text-xs font-semibold text-black transition hover:scale-105"
          onClick={()=>navigate('/main')}>
            Browse Products <ArrowRight size={14} />
          </button>
        </section>

      </main>

   

    </div>
  );
}

export default About;
