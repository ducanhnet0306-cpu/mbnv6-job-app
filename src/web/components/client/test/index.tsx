'use client';

import React from 'react';

const TestTailwindcss = () => {
  return (
    <div className="w-screen w-11 h-11">
      <div className="container w-11 h-11">fff</div>
      <div className="w-full flex ">
        <div className="w-1/2 ">w-1/2</div>
        <div className="w-1/2 ">w-1/2</div>
      </div>
      <h1 className="text-3xl font-bold underline text-[--state-negative]">
        TestTailwindcss App Router
      </h1>
      <div className="min-h-screen bg-gray-50 p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Section 1 */}
          <section className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4">
              1. Tailwind with CSS Variables
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <h3 className="font-semibold text-[--state-positive]">
                  --state-positive
                </h3>
                <div className="bg-[--rug-lightest] p-3 rounded">Lightest</div>
                <div className="bg-[--rug-light] p-3 rounded text-white">
                  Light
                </div>
                <div className="bg-[--rug] p-3 rounded text-white">Default</div>
                <div className="bg-[--rug-dark] p-3 rounded text-white">
                  Dark
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold text-[--cement-darkest]">
                  Cement Palette
                </h3>
                <div className="bg-[--cement-lightest] p-3 rounded">
                  Lightest
                </div>
                <div className="bg-[--cement-light] p-3 rounded">Light</div>
                <div className="bg-[--cement] p-3 rounded text-white">
                  Default
                </div>
                <div className="bg-[--cement-dark] p-3 rounded text-white">
                  Dark
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="font-semibold text-[--cement-darkest]">
                  State Colors
                </h3>
                <div className="bg-[--state-positive] p-3 rounded text-white">
                  Success
                </div>
                <div className="bg-[--state-warning] p-3 rounded text-white">
                  Warning
                </div>
                <div className="bg-[--state-negative] p-3 rounded text-white">
                  Error
                </div>
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-2xl font-bold mb-4 text-[--cement-darkest]">
              2. Global CSS Utility Classes
            </h2>

            <div className="space-y-4">
              <div>
                <p className="mb-2 font-semibold">Flex Utilities:</p>
                <div className="flex-start bg-[--cement-lightest] p-3 rounded mb-2">
                  <span className="bg-[--rug] px-3 py-1 rounded">
                    flex-start
                  </span>
                </div>
                <div className="flex-center bg-[--cement-lightest] p-3 rounded mb-2">
                  <span className="bg-[--rug] px-3 py-1 rounded">
                    flex-center
                  </span>
                </div>
                <div className="flex-end bg-[--cement-lightest] p-3 rounded mb-2">
                  <span className="bg-[--rug] px-3 py-1 rounded">flex-end</span>
                </div>
                <div className="flex-middle bg-[--cement-lightest] p-3 rounded">
                  <span className="bg-[--rug] px-3 py-1 rounded">
                    flex-middle
                  </span>
                </div>
              </div>

              <div>
                <p className="mb-2 font-semibold">Horizontal Scroll:</p>
                <div className="mb-scroll bg-[--cement-lightest] p-3 rounded">
                  <div className="flex gap-2" style={{ width: '150%' }}>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                      <div
                        key={i}
                        className="bg-[--rug] px-4 py-2 rounded whitespace-nowrap"
                      >
                        Item {i}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <p className="mb-2 font-semibold">Vertical Scroll:</p>
                <div className="mb-scroll-y bg-[--cement-lightest] p-3 rounded h-32">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className="bg-[--rug] px-4 py-2 rounded mb-2">
                      Scrollable Item {i}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TestTailwindcss;
