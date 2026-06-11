 function ImageBanner() {
  return (
    <section className="relative w-full h-[340px] overflow-hidden font-sans">

     
      <img
        src="/section.elementor-section.jpg"
        alt="Villa Esther interior"
        className="absolute inset-0 w-full h-full object-cover"
      />

      
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />

     
      <div className="absolute bottom-8 left-10 max-w-[320px] z-10">
        <p className="text-[13px] font-light text-white/90 leading-[1.75]">
          The whimsical feel of Villa Esther begins
          with the Neo-Modern gateway in the
          style of Le Corbusier's Villa Savoye.
        </p>
      </div>

    </section>
  );
}
export default ImageBanner;