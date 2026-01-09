import { useEffect, useState } from 'react';

export default function BirthdayAbbie() {
  const [stage, setStage] = useState('cake'); // 'cake' or 'celebration'
  const [isBlowing, setIsBlowing] = useState(false);
  const [flameOpacity, setFlameOpacity] = useState(1);
  const [confetti, setConfetti] = useState([]);
  const [stars, setStars] = useState([]);
  const [hearts, setHearts] = useState([]);
  const [flowers, setFlowers] = useState([]);
  const [sparkles, setSparkles] = useState([]);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Confetti with more elegant colors
    const colors = ["#ff69b4", "#ffd700", "#ff1493", "#da70d6", "#87ceeb", "#98fb98", "#ffa07a", "#dda0dd"];
    const confettiArray = [];
    for (let i = 0; i < 200; i++) {
      confettiArray.push({
        id: i,
        left: Math.random() * 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        duration: 3 + Math.random() * 5,
        delay: Math.random() * 5,
        size: 6 + Math.random() * 10,
        rotation: Math.random() * 360
      });
    }
    setConfetti(confettiArray);

    // Twinkling stars
    const starArray = [];
    for (let i = 0; i < 50; i++) {
      starArray.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: 1 + Math.random() * 2,
        delay: Math.random() * 3
      });
    }
    setStars(starArray);

    // Floating hearts - more variety
    const heartEmojis = ["💕", "💖", "💗", "💓", "💝", "💞", "❤️", "💜"];
    const heartArray = [];
    for (let i = 0; i < 50; i++) {
      heartArray.push({
        id: i,
        left: Math.random() * 100,
        duration: 5 + Math.random() * 4,
        delay: Math.random() * 6,
        emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
        size: 1 + Math.random() * 1.5
      });
    }
    setHearts(heartArray);

    // Flowers
    const flowerEmojis = ["🌸", "🌺", "🌹", "🌷", "🌼", "💐", "🌻", "🏵️"];
    const flowerArray = [];
    for (let i = 0; i < 40; i++) {
      flowerArray.push({
        id: i,
        left: Math.random() * 100,
        duration: 6 + Math.random() * 4,
        delay: Math.random() * 7,
        emoji: flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)],
        rotation: Math.random() * 360
      });
    }
    setFlowers(flowerArray);

    // Sparkles
    const sparkleArray = [];
    for (let i = 0; i < 60; i++) {
      sparkleArray.push({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: 1.5 + Math.random() * 2,
        delay: Math.random() * 4,
        size: 2 + Math.random() * 4
      });
    }
    setSparkles(sparkleArray);
  }, []);

  const handleBlowCandle = () => {
    setIsBlowing(true);
    
    // Animate flame going out
    let opacity = 1;
    const interval = setInterval(() => {
      opacity -= 0.05;
      setFlameOpacity(opacity);
      
      if (opacity <= 0) {
        clearInterval(interval);
        setTimeout(() => {
          setStage('celebration');
          setTimeout(() => setShowContent(true), 300);
        }, 500);
      }
    }, 50);
  };

  if (stage === 'celebration') {
    return (
      <div className="relative min-h-screen w-full bg-gradient-to-br from-[#0a0a0a] via-[#1a0a1a] to-[#0a0a1a] overflow-hidden">
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/10 via-purple-500/10 to-blue-500/10 animate-gradient" />

        {/* Twinkling stars background */}
        {stars.map((star) => (
          <div
            key={`star-${star.id}`}
            className="absolute bg-white rounded-full animate-twinkle pointer-events-none"
            style={{
              width: '2px',
              height: '2px',
              left: `${star.left}%`,
              top: `${star.top}%`,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`,
              boxShadow: '0 0 4px rgba(255, 255, 255, 0.8)'
            }}
          />
        ))}

        {/* Sparkles */}
        {sparkles.map((sparkle) => (
          <div
            key={`sparkle-${sparkle.id}`}
            className="absolute text-yellow-200 animate-sparkle pointer-events-none"
            style={{
              left: `${sparkle.left}%`,
              top: `${sparkle.top}%`,
              animationDuration: `${sparkle.duration}s`,
              animationDelay: `${sparkle.delay}s`,
              fontSize: `${sparkle.size}px`
            }}
          >
            ✨
          </div>
        ))}

        {/* Floating hearts */}
        {hearts.map((heart) => (
          <div
            key={`heart-${heart.id}`}
            className="absolute animate-float-up opacity-70 pointer-events-none"
            style={{
              left: `${heart.left}%`,
              bottom: '-50px',
              animationDuration: `${heart.duration}s`,
              animationDelay: `${heart.delay}s`,
              fontSize: `${heart.size}rem`
            }}
          >
            {heart.emoji}
          </div>
        ))}

        {/* Floating flowers */}
        {flowers.map((flower) => (
          <div
            key={`flower-${flower.id}`}
            className="absolute animate-float-spiral opacity-80 pointer-events-none"
            style={{
              left: `${flower.left}%`,
              bottom: '-50px',
              animationDuration: `${flower.duration}s`,
              animationDelay: `${flower.delay}s`,
              fontSize: '1.5rem',
              transform: `rotate(${flower.rotation}deg)`
            }}
          >
            {flower.emoji}
          </div>
        ))}

        {/* Confetti */}
        {confetti.map((item) => (
          <div
            key={`confetti-${item.id}`}
            className="absolute rounded-full animate-fall-enhanced shadow-lg pointer-events-none"
            style={{
              left: `${item.left}vw`,
              width: `${item.size}px`,
              height: `${item.size}px`,
              backgroundColor: item.color,
              animationDuration: `${item.duration}s`,
              animationDelay: `${item.delay}s`,
              boxShadow: `0 0 15px ${item.color}`,
              transform: `rotate(${item.rotation}deg)`
            }}
          />
        ))}

        {/* Main content */}
        <div className={`relative z-10 flex flex-col items-center justify-center min-h-screen py-8 px-4 transition-all duration-1000 ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
          <div className="relative bg-gradient-to-br from-pink-500/30 to-purple-500/30 backdrop-blur-sm rounded-3xl p-6 sm:p-8 md:p-12 shadow-2xl border border-white/30 max-w-4xl w-full mx-4 animate-glow">
            <div className="absolute -top-4 -left-4 text-3xl sm:text-4xl animate-bounce-slow">💝</div>
            <div className="absolute -top-4 -right-4 text-3xl sm:text-4xl animate-bounce-slow" style={{ animationDelay: '0.5s' }}>💖</div>
            <div className="absolute -bottom-4 -left-4 text-3xl sm:text-4xl animate-bounce-slow" style={{ animationDelay: '1s' }}>💗</div>
            <div className="absolute -bottom-4 -right-4 text-3xl sm:text-4xl animate-bounce-slow" style={{ animationDelay: '1.5s' }}>💕</div>
            
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-shimmer drop-shadow-2xl text-center">
              🎉 Happy Birthday 🎂
            </h1>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 sm:mb-8 text-white animate-pulse-slow text-center">
              My Love, Abbie!
            </h2>
            
            {/* Heart decoration */}
            <div className="flex justify-center gap-2 mb-6 flex-wrap">
              {["💕", "💖", "💗", "💓", "💝", "💞", "❤️", "💜"].map((heart, i) => (
                <span 
                  key={i} 
                  className="text-2xl sm:text-3xl animate-pulse-slow inline-block"
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  {heart}
                </span>
              ))}
            </div>

            <p className="text-xl sm:text-2xl md:text-3xl text-pink-300 mb-4 sm:mb-6 animate-fade-in text-center leading-relaxed">
              You're incredibly special 💖
            </p>
            <p className="text-lg sm:text-xl md:text-2xl text-purple-300 animate-fade-in-delay text-center leading-relaxed">
              And I love you more than words can express ✨
            </p>
            
            {/* Flower decoration */}
            <div className="mt-6 sm:mt-8 flex gap-2 sm:gap-3 justify-center flex-wrap animate-float-gentle">
              {["🌸", "🌺", "🌹", "🌷", "🌼"].map((flower, i) => (
                <span 
                  key={i} 
                  className="text-3xl sm:text-4xl md:text-5xl"
                  style={{ animationDelay: `${i * 0.3}s` }}
                >
                  {flower}
                </span>
              ))}
            </div>

            <div className="mt-6 sm:mt-8 flex gap-3 sm:gap-4 justify-center animate-bounce-slow flex-wrap">
              <span className="text-4xl sm:text-5xl">🎈</span>
              <span className="text-4xl sm:text-5xl">🎁</span>
              <span className="text-4xl sm:text-5xl">🎊</span>
              <span className="text-4xl sm:text-5xl">💝</span>
              <span className="text-4xl sm:text-5xl">🎀</span>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes gradient {
            0%, 100% {
              opacity: 0.3;
            }
            50% {
              opacity: 0.6;
            }
          }
          @keyframes fall-enhanced {
            0% {
              transform: translateY(-100px) rotate(0deg) scale(1);
              opacity: 1;
            }
            50% {
              opacity: 1;
            }
            100% {
              transform: translateY(100vh) rotate(1080deg) scale(0.5);
              opacity: 0.3;
            }
          }
          @keyframes float-up {
            0% {
              transform: translateY(0) translateX(0) scale(0.8) rotate(0deg);
              opacity: 0.8;
            }
            50% {
              opacity: 1;
              transform: translateY(-50vh) translateX(15px) scale(1.2) rotate(180deg);
            }
            100% {
              transform: translateY(-110vh) translateX(-10px) scale(0.6) rotate(360deg);
              opacity: 0;
            }
          }
          @keyframes float-spiral {
            0% {
              transform: translateY(0) translateX(0) rotate(0deg) scale(1);
              opacity: 0.9;
            }
            25% {
              transform: translateY(-30vh) translateX(20px) rotate(90deg) scale(1.3);
            }
            50% {
              transform: translateY(-60vh) translateX(-15px) rotate(180deg) scale(1.1);
              opacity: 1;
            }
            75% {
              transform: translateY(-90vh) translateX(25px) rotate(270deg) scale(1.4);
            }
            100% {
              transform: translateY(-120vh) translateX(0) rotate(360deg) scale(0.8);
              opacity: 0;
            }
          }
          @keyframes twinkle {
            0%, 100% {
              opacity: 0.2;
              transform: scale(0.8);
            }
            50% {
              opacity: 1;
              transform: scale(1.8);
            }
          }
          @keyframes sparkle {
            0%, 100% {
              opacity: 0;
              transform: scale(0.5) rotate(0deg);
            }
            50% {
              opacity: 1;
              transform: scale(1.5) rotate(180deg);
            }
          }
          @keyframes shimmer {
            0% {
              background-position: 0% 50%;
            }
            100% {
              background-position: 200% 50%;
            }
          }
          @keyframes glow {
            0%, 100% {
              box-shadow: 0 0 40px rgba(236, 72, 153, 0.4), 0 0 80px rgba(168, 85, 247, 0.2);
            }
            50% {
              box-shadow: 0 0 60px rgba(236, 72, 153, 0.7), 0 0 120px rgba(168, 85, 247, 0.4);
            }
          }
          @keyframes pulse-slow {
            0%, 100% {
              transform: scale(1);
              opacity: 1;
            }
            50% {
              transform: scale(1.05);
              opacity: 0.9;
            }
          }
          @keyframes fade-in {
            0% {
              opacity: 0;
              transform: translateY(30px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes fade-in-delay {
            0% {
              opacity: 0;
              transform: translateY(30px);
            }
            60% {
              opacity: 0;
              transform: translateY(30px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes bounce-slow {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-15px);
            }
          }
          @keyframes float-gentle {
            0%, 100% {
              transform: translateY(0);
            }
            50% {
              transform: translateY(-8px);
            }
          }
          .animate-gradient {
            animation: gradient 3s ease-in-out infinite;
          }
          .animate-fall-enhanced {
            animation: fall-enhanced linear infinite;
          }
          .animate-float-up {
            animation: float-up linear infinite;
          }
          .animate-float-spiral {
            animation: float-spiral linear infinite;
          }
          .animate-twinkle {
            animation: twinkle ease-in-out infinite;
          }
          .animate-sparkle {
            animation: sparkle ease-in-out infinite;
          }
          .animate-shimmer {
            background-size: 200% 200%;
            animation: shimmer 4s linear infinite;
          }
          .animate-glow {
            animation: glow 3s ease-in-out infinite;
          }
          .animate-pulse-slow {
            animation: pulse-slow 3s ease-in-out infinite;
          }
          .animate-fade-in {
            animation: fade-in 1.5s ease-out forwards;
          }
          .animate-fade-in-delay {
            animation: fade-in-delay 2.5s ease-out forwards;
          }
          .animate-bounce-slow {
            animation: bounce-slow 2.5s ease-in-out infinite;
          }
          .animate-float-gentle {
            animation: float-gentle 3s ease-in-out infinite;
          }
          
          @media (max-width: 640px) {
            .backdrop-blur-sm {
              backdrop-filter: blur(8px);
            }
          }
        `}</style>
      </div>
    );
  }

  // Cake Stage
  return (
    <div className="relative min-h-screen w-full bg-gradient-to-br from-[#1a0a2e] via-[#2d1b4e] to-[#1a0a2e] overflow-hidden flex items-center justify-center">
      {/* Ambient stars */}
      {stars.map((star) => (
        <div
          key={`star-${star.id}`}
          className="absolute bg-white rounded-full animate-twinkle pointer-events-none"
          style={{
            width: '2px',
            height: '2px',
            left: `${star.left}%`,
            top: `${star.top}%`,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
            boxShadow: '0 0 4px rgba(255, 255, 255, 0.8)'
          }}
        />
      ))}

      {/* Floating hearts in background */}
      {hearts.slice(0, 15).map((heart) => (
        <div
          key={`bg-heart-${heart.id}`}
          className="absolute text-pink-300/20 animate-float-slow pointer-events-none"
          style={{
            left: `${heart.left}%`,
            top: `${Math.random() * 100}%`,
            fontSize: '2rem',
            animationDuration: `${10 + Math.random() * 5}s`,
            animationDelay: `${heart.delay}s`
          }}
        >
          {heart.emoji}
        </div>
      ))}

      <div className="relative z-10 flex flex-col items-center justify-center px-4 animate-fade-in">
        {/* Birthday Cake */}
        <div className="relative mb-8">
          {/* Candle */}
          <div className="absolute left-1/2 -translate-x-1/2 -top-32 sm:-top-36 flex flex-col items-center z-20">
            {/* Flame */}
            <div 
              className={`relative w-10 h-16 mb-2 transition-opacity duration-500 ${flameOpacity <= 0 ? 'hidden' : ''}`}
              style={{ opacity: flameOpacity }}
            >
              {/* Outer glow */}
              <div className="absolute -inset-4 bg-orange-400/50 rounded-full blur-xl animate-flicker-glow"></div>
              {/* Main flame */}
              <div className="absolute inset-0 bg-gradient-to-t from-red-500 via-orange-400 to-yellow-300 rounded-full animate-flicker blur-sm scale-110"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-orange-500 via-yellow-400 to-yellow-200 rounded-full animate-flicker-alt"></div>
              {/* Inner bright part */}
              <div className="absolute inset-2 bg-gradient-to-t from-yellow-300 via-yellow-200 to-white rounded-full animate-flicker-fast opacity-90"></div>
              {/* Blue base */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-4 bg-gradient-to-t from-blue-400 to-transparent rounded-full opacity-60 animate-flicker"></div>
            </div>
            {/* Candle stick */}
            <div className="w-5 h-20 bg-gradient-to-b from-red-400 via-red-500 to-red-600 rounded-t-sm relative overflow-hidden shadow-lg">
              <div className="absolute top-2 left-1 w-1.5 h-16 bg-red-300 opacity-60 rounded-full"></div>
              <div className="absolute top-1 right-1 w-1 h-14 bg-red-700 opacity-40 rounded-full"></div>
            </div>
          </div>

          {/* Cake - 3 layers */}
          <div className="flex flex-col items-center">
            {/* Top layer */}
            <div className="relative w-48 sm:w-64 md:w-80">
              <div className="h-16 bg-gradient-to-b from-pink-400 to-pink-500 rounded-t-3xl shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                {/* Frosting drips */}
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute bottom-0 w-6 h-3 bg-pink-300 rounded-b-full"
                    style={{ left: `${i * 12}%` }}
                  ></div>
                ))}
              </div>
              {/* Decorative sprinkles */}
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-2 bg-gradient-to-b from-yellow-400 to-yellow-600 rounded-full"
                  style={{
                    top: `${20 + Math.random() * 40}%`,
                    left: `${10 + Math.random() * 80}%`,
                    transform: `rotate(${Math.random() * 360}deg)`
                  }}
                ></div>
              ))}
            </div>

            {/* Middle layer */}
            <div className="w-56 sm:w-72 md:w-96 h-20 bg-gradient-to-b from-purple-400 to-purple-500 shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              {/* Cream decoration */}
              <div className="absolute top-0 left-0 right-0 flex justify-around">
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="w-4 h-4 bg-white rounded-full opacity-80"></div>
                ))}
              </div>
            </div>

            {/* Bottom layer */}
            <div className="w-64 sm:w-80 md:w-[28rem] h-24 bg-gradient-to-b from-pink-500 to-pink-600 rounded-b-3xl shadow-2xl relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              {/* Bottom decoration */}
              <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-4">
                {["🌸", "💖", "🌺", "💕", "🌸"].map((emoji, i) => (
                  <span key={i} className="text-2xl animate-pulse-slow" style={{ animationDelay: `${i * 0.2}s` }}>
                    {emoji}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Glow effect around cake */}
          <div className="absolute inset-0 -z-10 blur-3xl bg-gradient-to-r from-pink-400/30 via-purple-400/30 to-pink-400/30 animate-glow"></div>
        </div>

        {/* Blow candle button */}
        <button
          onClick={handleBlowCandle}
          disabled={isBlowing}
          className={`
            relative mt-12 px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 
            text-white text-xl sm:text-2xl font-bold rounded-full 
            shadow-lg hover:shadow-2xl transform hover:scale-105 
            transition-all duration-300 border-2 border-white/30
            ${isBlowing ? 'opacity-50 cursor-not-allowed' : 'hover:from-pink-600 hover:to-purple-600 animate-pulse-slow'}
          `}
        >
          <span className="relative z-10 flex items-center gap-3">
            💨 {isBlowing ? 'Blowing...' : 'Blow the Candle'} 🎂
          </span>
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-400/50 to-purple-400/50 blur-xl animate-glow"></div>
        </button>

        {/* Decorative text */}
        <p className="mt-8 text-pink-300 text-lg sm:text-xl text-center animate-fade-in">
          Make a wish and blow out the candle! ✨
        </p>
      </div>

      <style jsx>{`
        @keyframes flicker {
          0%, 100% {
            transform: scale(1, 1) translateY(0);
          }
          25% {
            transform: scale(1.05, 0.95) translateY(-3px);
          }
          50% {
            transform: scale(0.95, 1.05) translateY(-1px);
          }
          75% {
            transform: scale(1.02, 0.98) translateY(-2px);
          }
        }
        @keyframes flicker-alt {
          0%, 100% {
            transform: scale(1, 1) translateY(0) translateX(0);
          }
          33% {
            transform: scale(1.08, 0.92) translateY(-2px) translateX(1px);
          }
          66% {
            transform: scale(0.92, 1.08) translateY(-1px) translateX(-1px);
          }
        }
        @keyframes flicker-fast {
          0%, 100% {
            opacity: 0.9;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.1);
          }
        }
        @keyframes flicker-glow {
          0%, 100% {
            opacity: 0.6;
            transform: scale(1);
          }
          50% {
            opacity: 0.9;
            transform: scale(1.2);
          }
        }
        @keyframes float-slow {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) translateX(10px) rotate(180deg);
          }
          100% {
            transform: translateY(0) translateX(0) rotate(360deg);
          }
        }
        @keyframes twinkle {
          0%, 100% {
            opacity: 0.2;
            transform: scale(0.8);
          }
          50% {
            opacity: 1;
            transform: scale(1.8);
          }
        }
        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 40px rgba(236, 72, 153, 0.4), 0 0 80px rgba(168, 85, 247, 0.2);
          }
          50% {
            box-shadow: 0 0 60px rgba(236, 72, 153, 0.7), 0 0 120px rgba(168, 85, 247, 0.4);
          }
        }
        @keyframes pulse-slow {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.05);
            opacity: 0.9;
          }
        }
        @keyframes fade-in {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-flicker {
          animation: flicker 0.2s ease-in-out infinite;
        }
        .animate-flicker-alt {
          animation: flicker-alt 0.25s ease-in-out infinite;
        }
        .animate-flicker-fast {
          animation: flicker-fast 0.15s ease-in-out infinite;
        }
        .animate-flicker-glow {
          animation: flicker-glow 0.3s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow ease-in-out infinite;
        }
        .animate-twinkle {
          animation: twinkle ease-in-out infinite;
        }
        .animate-glow {
          animation: glow 3s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
}