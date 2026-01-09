import { useEffect, useState } from 'react';

export default function BirthdayAbbie() {
  const [confetti, setConfetti] = useState([]);
  const [balloons, setBalloons] = useState([]);
  const [stars, setStars] = useState([]);
  const [hearts, setHearts] = useState([]);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Confetti
    const colors = ["#ff0", "#f0f", "#0ff", "#fa0", "#0f0", "#f00", "#ff69b4", "#ffd700"];
    const confettiArray = [];
    for (let i = 0; i < 150; i++) {
      confettiArray.push({
        id: i,
        left: Math.random() * 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        duration: 2 + Math.random() * 4,
        delay: Math.random() * 3,
        size: 8 + Math.random() * 8
      });
    }
    setConfetti(confettiArray);

    // Balloons
    const balloonColors = ["#ff6b9d", "#c44569", "#f3a683", "#786fa6", "#f8b500", "#ea8685"];
    const balloonArray = [];
    for (let i = 0; i < 20; i++) {
      balloonArray.push({
        id: i,
        left: 5 + (i * 4.5),
        color: balloonColors[Math.floor(Math.random() * balloonColors.length)],
        duration: 3 + Math.random() * 2,
        delay: Math.random() * 2,
        swing: Math.random() * 20 - 10
      });
    }
    setBalloons(balloonArray);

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

    // Floating hearts
    const heartArray = [];
    for (let i = 0; i < 30; i++) {
      heartArray.push({
        id: i,
        left: Math.random() * 100,
        duration: 4 + Math.random() * 3,
        delay: Math.random() * 4
      });
    }
    setHearts(heartArray);

    // Fade in content
    setTimeout(() => setShowContent(true), 500);
  }, []);

  return (
    <div className="relative h-screen w-full bg-gradient-to-br from-[#0a0a0a] via-[#1a0a1a] to-[#0a0a1a] overflow-hidden">
      {/* Twinkling stars background */}
      {stars.map((star) => (
        <div
          key={`star-${star.id}`}
          className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`
          }}
        />
      ))}

      {/* Balloons */}
      {balloons.map((balloon) => (
        <div
          key={`balloon-${balloon.id}`}
          className="absolute bottom-0 animate-float"
          style={{
            left: `${balloon.left}%`,
            animationDuration: `${balloon.duration}s`,
            animationDelay: `${balloon.delay}s`
          }}
        >
          <div 
            className="relative w-16 h-20 rounded-full shadow-2xl animate-swing"
            style={{
              backgroundColor: balloon.color,
              animationDuration: '2s',
              animationDelay: `${balloon.delay}s`
            }}
          >
            <div className="absolute top-full left-1/2 w-0.5 h-24 bg-gray-400 transform -translate-x-1/2" />
            <div className="absolute top-2 left-4 w-6 h-8 bg-white opacity-40 rounded-full blur-sm" />
          </div>
        </div>
      ))}

      {/* Floating hearts */}
      {hearts.map((heart) => (
        <div
          key={`heart-${heart.id}`}
          className="absolute text-2xl animate-float-up opacity-60"
          style={{
            left: `${heart.left}%`,
            bottom: '-50px',
            animationDuration: `${heart.duration}s`,
            animationDelay: `${heart.delay}s`
          }}
        >
          💕
        </div>
      ))}

      {/* Confetti */}
      {confetti.map((item) => (
        <div
          key={`confetti-${item.id}`}
          className="absolute rounded-full animate-fall shadow-lg"
          style={{
            left: `${item.left}vw`,
            width: `${item.size}px`,
            height: `${item.size}px`,
            backgroundColor: item.color,
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
            boxShadow: `0 0 10px ${item.color}`
          }}
        />
      ))}

      {/* Main content */}
      <div className={`relative z-10 flex flex-col items-center justify-center h-full transition-all duration-1000 ${showContent ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
        <div className="bg-gradient-to-br from-pink-500/20 to-purple-500/20 backdrop-blur-md rounded-3xl p-12 shadow-2xl border border-white/20 max-w-3xl mx-4 animate-glow">
          <h1 className="text-7xl font-bold mb-6 bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-shimmer drop-shadow-2xl">
            🎉 Happy Birthday 🎂
          </h1>
          <h2 className="text-5xl font-bold mb-8 text-white animate-pulse-slow">
            My Love, Abbie!
          </h2>
          <p className="text-3xl text-pink-300 mb-6 animate-fade-in">
            You're incredibly special 💖
          </p>
          <p className="text-2xl text-purple-300 animate-fade-in-delay">
            And I love you more than words can say ✨
          </p>
          
          <div className="mt-8 flex gap-4 justify-center animate-bounce-slow">
            <span className="text-5xl">🎈</span>
            <span className="text-5xl">🎁</span>
            <span className="text-5xl">🎊</span>
            <span className="text-5xl">💝</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fall {
          0% {
            transform: translateY(-100px) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0.8;
          }
        }
        @keyframes float {
          0% {
            transform: translateY(0) translateX(0);
          }
          100% {
            transform: translateY(-120vh) translateX(20px);
          }
        }
        @keyframes swing {
          0%, 100% {
            transform: rotate(-8deg);
          }
          50% {
            transform: rotate(8deg);
          }
        }
        @keyframes float-up {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0.7;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) scale(1.5);
            opacity: 0;
          }
        }
        @keyframes twinkle {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.5);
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
            box-shadow: 0 0 30px rgba(236, 72, 153, 0.3);
          }
          50% {
            box-shadow: 0 0 60px rgba(236, 72, 153, 0.6);
          }
        }
        @keyframes pulse-slow {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes fade-in-delay {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          50% {
            opacity: 0;
            transform: translateY(20px);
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
            transform: translateY(-10px);
          }
        }
        .animate-fall {
          animation: fall 3s infinite ease-in;
        }
        .animate-float {
          animation: float linear infinite;
        }
        .animate-swing {
          animation: swing 2s ease-in-out infinite;
        }
        .animate-float-up {
          animation: float-up linear infinite;
        }
        .animate-twinkle {
          animation: twinkle ease-in-out infinite;
        }
        .animate-shimmer {
          background-size: 200% 200%;
          animation: shimmer 3s linear infinite;
        }
        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
        .animate-fade-in-delay {
          animation: fade-in-delay 2s ease-out forwards;
        }
        .animate-bounce-slow {
          animation: bounce-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}