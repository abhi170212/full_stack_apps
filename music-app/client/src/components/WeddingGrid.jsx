import React from 'react';

const WeddingGrid = () => {
  return (
    <div className="min-h-screen bg-rose-50 p-8 font-serif">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-center text-rose-800 mb-12 tracking-widest">
          WEDDING DAY
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Main featured card */}
          <div className="md:col-span-2 bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 group">
            <div className="p-8 h-full flex flex-col justify-center bg-gradient-to-br from-rose-100 to-amber-50">
              <p className="text-lg md:text-xl text-rose-900 mb-6 leading-relaxed italic">
                SINCE the most important moment is of your
              </p>
              <div className="relative">
                <p className="text-2xl md:text-4xl font-bold text-rose-800 transition-all duration-300 group-hover:scale-105">
                  second day, remember that every a mistake after
                </p>
                <div className="absolute -bottom-4 -right-4 text-9xl opacity-10 text-rose-600 font-bold">
                  ❤
                </div>
              </div>
            </div>
          </div>

          {/* Small card with decorative elements */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-xl hover:rotate-1 hover:bg-rose-50">
            <div className="p-6 h-full flex flex-col justify-center relative">
              <p className="text-rose-700 mb-4">
                the first week you've mentioned of
              </p>
              <p className="text-xl font-semibold text-rose-800 mb-6">
                your decision to take on a better or
              </p>
              <div className="absolute bottom-4 right-4 text-4xl text-rose-200">
                ✨
              </div>
            </div>
          </div>

          {/* Family section */}
          <div className="bg-rose-800 text-white rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-xl hover:scale-[1.02]">
            <div className="p-8 h-full flex flex-col justify-center items-center">
              <h2 className="text-3xl font-bold mb-4 tracking-wider">FAMILY</h2>
              <div className="w-16 h-1 bg-rose-200 mb-6"></div>
              <p className="text-center text-rose-100">
                Together in love and celebration
              </p>
              <div className="mt-6 grid grid-cols-3 gap-2">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <div 
                    key={item}
                    className="w-8 h-8 bg-rose-600 rounded-full transition-all hover:bg-rose-400 hover:scale-125"
                  ></div>
                ))}
              </div>
            </div>
          </div>

          {/* Photo studio section */}
          <div className="md:col-span-2 bg-gradient-to-r from-amber-800 to-rose-900 text-white rounded-2xl shadow-lg overflow-hidden transition-all duration-500 hover:shadow-xl">
            <div className="p-8 h-full flex flex-col justify-center items-center text-center">
              <h2 className="text-4xl font-bold mb-2 tracking-wider">STUDIO</h2>
              <h3 className="text-2xl font-light mb-6">PHOTO SHORT</h3>
              <div className="relative w-full max-w-md">
                <div className="absolute -top-8 -left-8 w-16 h-16 border-2 border-amber-300 rounded-lg opacity-70"></div>
                <div className="absolute -bottom-8 -right-8 w-16 h-16 border-2 border-amber-300 rounded-lg opacity-70"></div>
                <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg border border-white/20 relative z-10 transition-all hover:bg-white/20">
                  <p className="text-amber-100 italic">
                    Capture your precious moments with our professional team
                  </p>
                  <button className="mt-4 px-6 py-2 bg-amber-500 text-amber-900 font-medium rounded-full hover:bg-amber-300 transition-all">
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="flex justify-center mt-12 space-x-4">
          {[1, 2, 3, 4, 5].map((item) => (
            <div 
              key={item}
              className="w-3 h-3 bg-rose-300 rounded-full opacity-70 hover:opacity-100 hover:scale-150 transition-all"
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeddingGrid;