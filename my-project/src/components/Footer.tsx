function Footer() {
  return (
    <footer className="bg-white w-full font-sans">

     
      <div className="flex flex-col items-center justify-center py-16 border-b border-gray-100">
        <h2 className="text-[26px] font-light text-gray-900 tracking-tight mb-4">
          Let's make something beautiful together
        </h2>
        <div className="w-10 h-1 bg-gray-900" />
      </div>

    
      <div className="flex items-start justify-between px-12 py-12">

      
        <div>
          <p className="text-[15px] text-gray-900">
            <span className="font-bold">Hiroshi</span>
            <br />
            <span className="font-light">Architects</span>
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-[9px] font-light tracking-[0.25em] uppercase text-gray-400 mb-1">Social</p>
          <div className="w-16 h-[6px] bg-gray-900 rounded-sm" />
          <div className="w-10 h-[6px] bg-gray-900 rounded-sm" />
          <div className="w-14 h-[6px] bg-gray-900 rounded-sm" />
        </div>

     
        <div className="flex flex-col gap-3">
          <p className="text-[9px] font-light tracking-[0.25em] uppercase text-gray-400 mb-1">Info</p>
          <div className="w-20 h-[6px] bg-gray-900 rounded-sm" />
          <div className="w-12 h-[6px] bg-gray-900 rounded-sm" />
          <div className="w-16 h-[6px] bg-gray-900 rounded-sm" />
        </div>

        
        <div className="flex flex-col gap-3">
          <p className="text-[9px] font-light tracking-[0.25em] uppercase text-gray-400 mb-1">Contact</p>
          <div className="w-24 h-[6px] bg-gray-900 rounded-sm" />
          <div className="w-16 h-[6px] bg-gray-900 rounded-sm" />
          <div className="w-20 h-[6px] bg-gray-900 rounded-sm" />
          <div className="w-12 h-[6px] bg-gray-900 rounded-sm" />
        </div>

      </div>

    
      <div className="flex items-center gap-3 px-12 pb-6">
        <p className="text-[9px] font-light text-gray-300 tracking-widest">© 2023</p>
        <div className="w-24 h-[3px] bg-gray-200 rounded-full" />
      </div>

    </footer>
  );
}
export default Footer;