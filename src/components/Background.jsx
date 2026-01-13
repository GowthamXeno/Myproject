import React from "react";

export default function Background() {
  return (
    <div className="dark h-screen w-screen dark:bg-black bg-black dark:bg-dot-white/[0.2] bg-dot-white/[0.2] relative flex items-center justify-center">
      {/* Radial gradient for the container to give a faded look */}
      <div className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      <p
        style={{ fontFamily: "Josefin Sans" }}
        className="text-7xl background-text  sm:text-10xl font-bold relative z-20 bg-clip-text text-transparent bg-gradient-to-b from-neutral-200 to-neutral-500 py-8"
      >
        XenO
      </p>
    </div>
  );
}
