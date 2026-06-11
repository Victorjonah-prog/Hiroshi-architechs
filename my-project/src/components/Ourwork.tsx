function OurWork() {
  return (
    <section className="bg-black w-full px-12 py-14 font-sans">

      <p className="text-[10px] font-light tracking-[0.25em] uppercase text-white/50 mb-8 flex items-center gap-2">
        <span className="inline-block w-1 h-1 bg-white/40 rounded-full" />
        Our Work
      </p>

      <div className="relative w-full overflow-hidden">
        <div className="flex gap-2">
          <div className="w-[62%] flex-shrink-0 aspect-[16/9] overflow-hidden">
            <img
              src="/h1-port-img-02.jpg.jpg"
              alt="Nomus Art House"
              className="w-full h-full object-cover"
            />
          </div>

 
          <div className="flex-1 aspect-[16/9] overflow-hidden opacity-80">
            <img
              src="/h1-port-img-03-1.jpg.jpg"
              alt="Next project"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="absolute bottom-4 left-[31%] -translate-x-1/2 flex gap-1.5">
          <span className="inline-block h-[3px] w-5 rounded-full bg-white" />
          <span className="inline-block h-[3px] w-[3px] rounded-full bg-white/35" />
          <span className="inline-block h-[3px] w-[3px] rounded-full bg-white/35" />
          <span className="inline-block h-[3px] w-[3px] rounded-full bg-white/35" />
          <span className="inline-block h-[3px] w-[3px] rounded-full bg-white/35" />
          <span className="inline-block h-[3px] w-[3px] rounded-full bg-white/35" />
          <span className="inline-block h-[3px] w-[3px] rounded-full bg-white/35" />
          <span className="inline-block h-[3px] w-[3px] rounded-full bg-white/35" />
        </div>
      </div>

   
      <div className="flex items-end justify-between mt-5">
        <div>
          <h2 className="text-[18px] font-light text-white/90 tracking-wide mb-1">
            Nomus Art House
          </h2>
          <p className="text-[10px] font-light tracking-[0.2em] uppercase text-white/40">
            Wellness
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-white/50 hover:text-white/90 transition-colors duration-200 bg-transparent border-none cursor-pointer">
            <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="6" x2="0" y2="6" />
              <polyline points="6,1 0,6 6,11" />
            </svg>
          </button>
          <button className="text-white/90 hover:text-white transition-colors duration-200 bg-transparent border-none cursor-pointer">
            <svg width="22" height="12" viewBox="0 0 22 12" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="0" y1="6" x2="22" y2="6" />
              <polyline points="16,1 22,6 16,11" />
            </svg>
          </button>
        </div>
      </div>

    </section>
  );
}
export default OurWork;