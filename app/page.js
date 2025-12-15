"use client"
import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [text, setText] = useState("")

  const router = useRouter()
  const createTree = () => {
    router.push(`/generate?handle=${text}`)
  }
  return (
    <>
      <main className="flex flex-col md:flex-row items-center justify-between px-10 md:px-20 mt-16">
        {/* Left Content */}
        <div className="my-20 flex-1 space-y-6 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-green-600 leading-tight">
            A <span className="text-gray-500">link in bio</span> built for you.
          </h1>
          <p className="text-green-600 text-lg leading-relaxed max-w-xl mx-auto md:mx-0">
            Join <span className="font-semibold">70M+ people</span> using Linktree for their link in bio.
            One link to help you share everything you create, curate and sell —
            from your Instagram, TikTok, Twitter, YouTube and other social media profiles.
          </p>
          <div className="flex justify-center md:justify-start space-x-4">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              type="text"
              placeholder="@yourhandle"
              className="text-white w-64 md:w-72 px-5 py-3 rounded-full border border-gray-300 
               focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent 
               shadow-sm placeholder-gray-400 transition-all duration-200"
            />

            <button
              onClick={() => createTree()}
              className="bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 transition-colors"
            >
              Get Started for Free
            </button>

            <button
              className="border border-green-600 text-green-600 px-6 py-3 rounded-full font-semibold hover:bg-green-50 transition-colors"
            >
              Learn More
            </button>
          </div>

        </div>

        {/* Right Image */}
        <div className="flex-1 mt-10 md:mt-0 flex justify-center">
          <Image
            src="/pic1.png" // <-- replace with your image path in public folder
            alt="Linktree Preview"
            width={500}
            height={400}
            className="rounded-2xl shadow-lg object-contain"
          />
        </div>
      </main>
    </>
  );
}
