import React from "react";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

function FestiveLottie({
  src,
  className = "w-28 h-28",
  loop = true,
  autoplay = true,
}) {
  return React.createElement(
    "div",
    { className: `pointer-events-none select-none ${className}` },
    React.createElement(DotLottieReact, {
      src,
      loop,
      autoplay,
    })
  );
}

export default FestiveLottie;