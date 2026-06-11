
function BlogCard({ image, alt, title }: {
  image: string;
  alt: string;
  title: string;
}) {
  return (
    <div className="flex flex-col">
      <div className="w-full h-[160px] overflow-hidden mb-4">
        <img src={image} alt={alt} className="w-full h-full object-cover" />
      </div>
      <h3 className="text-[13px] font-normal text-gray-900 leading-[1.5] mb-2">
        {title}
      </h3>
      <p className="text-[9px] font-light tracking-[0.15em] uppercase text-gray-400">
        Interviews <span className="mx-1">|</span> December 14, 2022
      </p>
    </div>
  );
}
export { BlogCard };
