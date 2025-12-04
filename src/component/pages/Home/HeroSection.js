import Image from "next/image";
import AppleStore from "../../../../public/images/Apple.png";
import AndroidStore from "../../../../public/images/android.png";
import Mobile from "../../../../public/images/Mobile.png";

export function HeroSection() {
  return (
    <section className="relative w-full PY-5 min-h-screen text-white flex items-center justify-between px-10 pt-32 overflow-visible">
      {/* Left: Text */}
      <div className="max-w-xl space-y-6 animate-pulse-slow relative z-10">
        <h1 className="text-5xl font-extrabold leading-tight">
          চর্চা করো নিজের গতিতে
        </h1>
        <p className="text-gray-300 text-lg">
          সিলেবাসের যেকোন টপিক থেকে প্রশ্ন খুঁজে প্র্যাকটিস করো, AI দিয়ে ব্যাখ্যা বুঝে নাও, আর মক টেস্ট দিয়ে নিজের প্রস্তুতি মাপো।
        </p>
        <div className="flex items-center gap-3">
          <Image src={AppleStore} alt="Apple Download" className="cursor-pointer" width={155} height={51} />
          <Image src={AndroidStore} alt="Android Download" className="cursor-pointer" width={155} height={51} />
        </div>
        <p>100k+ downloads | 4.6 Rating with over 8k Reviews</p>
      </div>

      {/* Right: Image */}
      <div className="hidden md:block animate-float relative z-10">
        <Image
          src={Mobile}
          alt="Hero Image"
          className="w-[300px] h-auto rounded-2xl shadow-2xl"
        />
      </div>

      {/* Bottom Glow */}
      <div className="flex justify-start">
<div className="absolute -bottom-[150px] left-[20%] -translate-x-1/2 w-[35%] h-52 bg-[#028C32] blur-3xl rounded-full animate-grow-glow z-0"></div>
<div className="absolute -bottom-[150px] left-[50%] -translate-x-1/2 w-[35%] h-52 bg-[#3D45D8] blur-3xl rounded-full animate-grow-glow z-0"></div>
<div className="absolute -bottom-[150px] left-[75%] -translate-x-1/2 w-[35%] h-52 bg-[#BB7110] blur-3xl rounded-full animate-grow-glow z-0"></div>
<div className="absolute -bottom-[150px] left-[100%] -translate-x-1/2 w-[35%] h-52 bg-[#9F3DD8] blur-3xl rounded-full animate-grow-glow z-0"></div>
      </div>
      
    </section>
  );
}
