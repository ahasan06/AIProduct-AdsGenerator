import React from 'react'
import Image from 'next/image'
import feature01 from '../../../../public/product-image.png'
import feature02 from '../../../../public/product-avatar.png'
import feature03 from '../../../../public/product-video.png'


function AiToolList() {
  const AiTools = [
    {
      name: 'AI Product Image',
      desc: 'Generate stunning, hyper-realistic product images using AI, perfect for ads, eCommerce, and branding.',
      bannerImage: feature01
    },
    {
      name: 'AI Product Image with Avatar',
      desc: 'Showcase your products in real-life scenes with AI-generated avatars for lifestyle and model visuals.',
      bannerImage: feature02
    },
    {
      name: 'AI Product Video',
      desc: 'Transform your product into cinematic motion visuals powered by AI, ideal for social media and ads.',
      bannerImage: feature03
    }
  ]

  return (
    <div className="mx-auto p-6">
      <div className="mb-10">
        <h2 className="text-3xl font-bold text-start border-b border-dashed inline pb-1">AI-Powered Creation Suite</h2>
        <p className="text-gray-500 text-base mt-2">
          A collection of smart tools built to simplify your workflow and enhance creativity effortlessly.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
        {AiTools.map((tool) => (
          <div
            key={tool.name}
            className="rounded-2xl border border-white/10 bg-[#0F1115] text-white shadow-xl p-6
                 lg:flex items-center justify-between gap-6"
          >
            {/* Left: title + copy + CTA */}
            <div className="min-w-0">
              <h3 className="text-2xl font-semibold leading-tight">AI Products Images</h3>
              <p className="mt-3 text-sm text-white/70 max-w-xs">
                Generate high-quality, professional product images instantly with AI.
              </p>
              <button
                className="mt-5 inline-flex items-center justify-center rounded px-4 py-2 text-sm font-semibold
                     bg-violet-500 hover:bg-violet-400 active:bg-violet-600 transition"
              >
                Create Now
              </button>

            </div>

            <div className="relative mt-10 lg:mt-0 lg:w-[250px] h-[200px] ">
              <Image src={tool.bannerImage} alt={tool.name} fill className="object-contain" priority />
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}

export default AiToolList
