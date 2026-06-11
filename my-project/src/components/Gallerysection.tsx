function GallerySection() {
  return (
    <section className="bg-white w-full px-12 py-16 font-sans border-t border-b border-gray-100">
      <div className="flex items-start gap-0">

        
        <div className="flex flex-1">
          <div className="flex-1 border-r border-gray-200 flex flex-col items-start min-h-[320px]">
            <span className="text-gray-400 text-lg font-light leading-none">+</span>
          </div>
          <div className="flex-1 border-r border-gray-200 flex flex-col items-start min-h-[320px]">
            <span className="text-gray-400 text-lg font-light leading-none">+</span>
          </div>
          <div className="flex-1 border-r border-gray-200 flex flex-col items-start min-h-[320px]">
            <span className="text-gray-400 text-lg font-light leading-none">+</span>
          </div>
        </div>

        
        <div className="flex-shrink-0 w-[200px] h-[320px] overflow-hidden mx-8">
          <img
            src="/h1-img-07.jpg.jpg"
            alt="Interior"
            className="w-full h-full object-cover"
          />
        </div>

        
        <div className="flex-1 flex flex-col items-end justify-between min-h-[320px]">
          <div className="self-end">
            <span className="text-gray-400 text-lg font-light leading-none">—</span>
          </div>

       
          <div className="mt-auto max-w-[240px]">
            <p className="text-[12px] font-light text-gray-500 leading-[1.75] mb-5">
              Lorem ipsum dolor sit amet, cons ectetur adipis cing
              elit, sed do eiusmod tempor incididunt ut labore et
              dolore magna aliqua. Ut enim ad minim veniam, quis
              nostrud exercitation ullamco laboris nisi
            </p>
            <div className="w-10 h-1 bg-gray-900" />
          </div>
        </div>

      </div>
    </section>
  );
}
export default  GallerySection;