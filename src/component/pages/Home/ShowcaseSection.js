import Image from "next/image";

import ShowcaseBG from "../../../../public/images/ShowcaseBG.png";
import Image1 from "../../../../public/images/showcase/image1.png";
import Image2 from "../../../../public/images/showcase/image2.png";
import Image3 from "../../../../public/images/showcase/image3.png";
import Image4 from "../../../../public/images/showcase/image4.png";
import Image5 from "../../../../public/images/showcase/image5.png";

import Fly1 from "../../../../public/images/showcase/fly1.png";
import Fly2 from "../../../../public/images/showcase/fly2.png";
import Fly3 from "../../../../public/images/showcase/fly3.png";

export function ShowcaseSection() {
  const images = [Image1, Image2, Image3, Image4, Image5];

  return (
    <section className="relative w-full py-20 bg-[#121212] text-white overflow-hidden">
      {/* Background Image */}
      <Image
        src={ShowcaseBG}
        alt="Background"
        fill
        className="object-cover object-center -z-10"
        priority
      />

      {/* Floating Objects */}
      <Image
        src={Fly1}
        alt="fly object 1"
        className="absolute left-5 top-1/2 w-10 animate-float"
      />
      <Image
        src={Fly2}
        alt="fly object 2"
        className="absolute left-10 bottom-10 w-14 animate-float-slow"
      />
      <Image
        src={Fly3}
        alt="fly object 3"
        className="absolute left-0 top-1/3 w-8 animate-pulse-slow"
      />

      {/* Top Text */}
      <div className="text-center max-w-2xl mx-auto mb-14 px-4">
        <h2 className="text-4xl font-bold">
          চর্চার সাথে পড়াশোনা হবে স্মার্ট, ফান ও সহজ
        </h2>
        <p className="text-gray-300 mt-3">
          চর্চাতে আছে মক টেস্ট, ১০ লক্ষ প্রশ্নের ডাটাবেজ, দেশব্যাপী লিডারবোর্ড
          যা তোমার পড়াশোনা কে করবে প্রতিযোগী ও যাচাই এর সুযোগ
        </p>
      </div>

{/* Grid Images */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-6">
        {images.map((img, index) => (
          <div key={index} className="overflow-hidden rounded-2xl shadow-lg">
            <Image
              src={img}
              alt={`Gallery image ${index + 1}`}
              className="w-full h-56 object-cover hover:scale-110 transition duration-500"
            />
          </div>
        ))}
      </div>
      {/* Button */}
      <div className="text-center mt-12">
        <button className="px-7 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg font-semibold transition">
          View More
        </button>
      </div>
    </section>
  );
}
