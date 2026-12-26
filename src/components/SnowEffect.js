import React, { useEffect, useRef } from "react";

function SnowEffect() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Pastda yig'iladigan qor qatlami (har bir piksel uchun balandlik)
    let snowPile = new Array(Math.ceil(width)).fill(0);
    const maxPileHeight = 55; // Qor eng ko'pi bilan qancha balandlikka yig'iladi

    // Qor parchalari massivi
    const flakeCount = 120;
    const flakes = [];

    for (let i = 0; i < flakeCount; i++) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.8 + 1.2, // Qor parchasining o'lchami
        speedY: Math.random() * 1.4 + 0.6, // Tushish tezligi
        speedX: Math.random() * 0.6 - 0.3, // Yonboshga shamol bilan uchishi
        opacity: Math.random() * 0.6 + 0.4,
      });
    }

    let animationFrameId;

    const update = () => {
      ctx.clearRect(0, 0, width, height);

      // 1. Yog'ayotgan qor parchalarini chizish
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
        ctx.fill();

        // Harakatlantirish
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.y * 0.01) * 0.3;

        // Ekran chetidan chiqib ketsa qaytarish
        if (f.x > width) f.x = 0;
        if (f.x < 0) f.x = width;

        const pileIndex = Math.max(0, Math.min(width - 1, Math.floor(f.x)));
        const groundY = height - snowPile[pileIndex];

        // Agar qor parchasi yerga (yoki yig'ilgan qorga) tegsa
        if (f.y + f.r >= groundY) {
          // Qor uyumini kengroq va silliqroq qilib ko'tarish
          const spread = 6;
          for (let j = -spread; j <= spread; j++) {
            const idx = pileIndex + j;
            if (idx >= 0 && idx < width) {
              const distance = Math.abs(j) / spread;
              const addHeight = (1 - distance * distance) * (f.r * 0.35);
              if (snowPile[idx] < maxPileHeight) {
                snowPile[idx] += addHeight;
              }
            }
          }

          // Qor parchasini yana tepadan tushirish
          f.y = -10;
          f.x = Math.random() * width;
        }
      }

      // 2. Pastda to'plangan qor uyumini chizish (silliq to'lqinli)
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x < width; x++) {
        ctx.lineTo(x, height - snowPile[x]);
      }
      ctx.lineTo(width, height);
      ctx.closePath();

      // Qor uyumiga mayin gradient rang berish (pastga qarab biroz ko'kimtir)
      const gradient = ctx.createLinearGradient(0, height - maxPileHeight, 0, height);
      gradient.addColorStop(0, "rgba(255, 255, 255, 0.95)");
      gradient.addColorStop(1, "rgba(226, 232, 240, 0.9)");
      ctx.fillStyle = gradient;
      ctx.fill();

      animationFrameId = requestAnimationFrame(update);
    };

    update();

    // Oyna o'lchami o'zgarganda moslashish
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      snowPile = new Array(Math.ceil(width)).fill(0);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-40 pointer-events-none"
    />
  );
}

export default SnowEffect;