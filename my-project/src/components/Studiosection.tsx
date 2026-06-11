function StudioSection() {
  return (
    <section className="bg-white px-16 py-14 font-sans">


      <div className="flex items-start justify-between gap-8 pb-12 border-b border-gray-200">

      
        <div className="flex-1 max-w-[420px]">
          <p className="text-[10px] font-light tracking-[0.25em] uppercase text-gray-500 mb-6 flex items-center gap-2">
            <span className="inline-block w-1 h-1 bg-gray-400 rounded-full" />
            Architect Studio
          </p>

          <h2 className="text-[28px] font-light leading-[1.35] tracking-tight text-gray-900 mb-6">
            Architects excited about beauty,
            affordability sustainability materials
            for every project and person
          </h2>

          <div className="w-10 h-1 bg-gray-900" />
        </div>

       
        <div className="flex-shrink-0 self-center opacity-20">
          <svg width="180" height="140" viewBox="0 0 180 140" fill="none" stroke="#555" strokeWidth="0.8">
           
            <polyline points="90,10 170,60 170,130 10,130 10,60 90,10" />
            <line x1="10" y1="60" x2="170" y2="60" />
            <rect x="70" y="90" width="40" height="40" />
            <rect x="25" y="75" width="28" height="22" />
            <rect x="127" y="75" width="28" height="22" />
            <line x1="90" y1="10" x2="90" y2="60" />
            <line x1="50" y1="35" x2="50" y2="60" />
            <line x1="130" y1="35" x2="130" y2="60" />
          </svg>
        </div>

        
        <div className="flex-shrink-0 w-[280px] h-[180px] overflow-hidden grayscale">
          <img
            src="/h1-img-01.jpg.jpg"
            alt="Architects at work"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      
      <div className="flex items-start gap-16 pt-10">

       
        <div className="flex flex-col gap-2.5 min-w-[200px]">
          <div className="h-[10px] w-40 bg-gray-900 rounded-sm" />
          <div className="h-[10px] w-48 bg-gray-900 rounded-sm" />
          <div className="h-[10px] w-32 bg-gray-900 rounded-sm" />
          <div className="h-[10px] w-44 bg-gray-900 rounded-sm" />
        </div>


        <div className="flex-1">
          <h3 className="text-[14px] font-normal text-gray-900 mb-3">Urban Exteriors</h3>
          <p className="text-[12px] font-light text-gray-500 leading-[1.75]">
            Purus sit amet vol utpat con sequit mauris nunc congue.
            Sed id s emper risus in hand rerit. Facilisi etiam dig nissim
            clam quis enim. Quis auctor.
          </p>
        </div>

       
        <div className="flex-1">
          <h3 className="text-[14px] font-normal text-gray-900 mb-3">Cityscapes Buildings</h3>
          <p className="text-[12px] font-light text-gray-500 leading-[1.75]">
            Purus sit amet vol utpat con sequit mauris nunc congue.
            Sed id s emper risus in hand rerit. Facilisi etiam dig nissim
            clam quis enim. Quis auctor.
          </p>
        </div>
      </div>

    </section>
  );
}
export default StudioSection;