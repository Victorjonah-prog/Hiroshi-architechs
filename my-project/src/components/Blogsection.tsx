import { BlogCard } from "./BlogCard";
 function BlogSection() {
  return (
    <section className="bg-[#ece9e3] w-full px-10 py-12 font-sans">
      <div className="grid grid-cols-4 gap-5 items-start">

        <BlogCard
          image="/blog-1.jpg.jpg"
          alt="Studio Hiroshi Cuisine"
          title="Studio Hiroshi Cuisine And Bar Innovative Interior Design"
        />

   
        <div className="flex flex-col mt-8">
          <div className="w-full h-[260px] overflow-hidden mb-4">
            <img src="/blog-2.jpg.jpg" alt="Zara Madid" className="w-full h-full object-cover grayscale" />
          </div>
          <h3 className="text-[13px] font-normal text-gray-900 leading-[1.5] mb-2">
            Zara Madid Speaking About Her Influence And Creative Vision
          </h3>
          <p className="text-[9px] font-light tracking-[0.15em] uppercase text-gray-400">
            Interviews <span className="mx-1">|</span> December 14, 2022
          </p>
        </div>

        <BlogCard
          image="/blog-3.jpg.jpg"
          alt="Glass Wall Facade"
          title="Glass Wall Facade And How To Design It With AluProfiles"
        />

   
        <div className="flex flex-col mt-8">
          <div className="w-full h-[260px] overflow-hidden mb-4">
            <img src="/blog-4.jpg.jpg" alt="Coexisting With The Landscape" className="w-full h-full object-cover" />
          </div>
          <h3 className="text-[13px] font-normal text-gray-900 leading-[1.5] mb-2">
            Coexisting With The Landscape Is The Main Rule
          </h3>
          <p className="text-[9px] font-light tracking-[0.15em] uppercase text-gray-400">
            Interviews <span className="mx-1">|</span> December 14, 2022
          </p>
        </div>

      </div>
    </section>
  );
}
export default BlogSection;