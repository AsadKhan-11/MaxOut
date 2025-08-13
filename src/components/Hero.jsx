import bg from "../assets/background2.jpg";

const Hero = () => {
  return (
    <div
      style={{ backgroundImage: `url(${bg})` }}
      className="relative bg-no-repeat bg-cover bg-top h-screen w-full text-white"
    >
      <div className=" absolute inset-0 bg-black/80 "></div>

      <div className="relative grid grid-cols-1 md:grid-cols-2  gap-4 h-full place-items-center ">
        <div className=" px-5 z-10 flex flex-col items-center justify-center h-full space-y-8 text-center">
          <h1 className="text-5xl font-bold leading-tight">
            Forge Your <span className="text-red-600 ">Strength</span>. Unleash
            Your <span className="text-red-600 ">Power</span>.
          </h1>
          <p className="text-[#b0b0b0] text-xl max-w-2xl">
            Push past limits. Build the body you've always wanted. At MaxOut,
            every rep brings you closer to greatness.
          </p>
          <button className="bg-red-600 text-white px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:bg-red-700 hover:scale-105 hover:cursor-pointer transform transition duration-300">
            Start Your Transformation
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
