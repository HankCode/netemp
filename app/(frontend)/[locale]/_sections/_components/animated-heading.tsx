"use client";

export default function AnimatedHeading() {
  return (
    <div className="relative">
      {/* <div
        className="absolute inset-0 bg-gradient-to-r from-green-700 via-purple-600 to-red-700 blur-xl opacity-20 h-20"
        style={{
          backgroundSize: "100% 100%",
          animation: "gradient-shift 8s ease infinite",
        }}
      /> */}

      <div className="relative text-[55px] font-medium max-w-6xl leading-tight mx-auto">
        Most agencies build websites
        <br /> We build{" "}
        <span className="bg-gradient-to-r from-indigo-400 via-purple-300 to-red-400 inline-block font-semibold text-transparent bg-clip-text">
          Digital Growth System
        </span>{" "}
      </div>
      <style jsx global>{`
        @keyframes gradient-shift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </div>
  );
}
