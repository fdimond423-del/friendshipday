import React from 'react';
import { Camera, Sparkles, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PolaroidGalleryProps {
  yourName: string;
  friendName: string;
}

export const PolaroidGallery: React.FC<PolaroidGalleryProps> = ({ yourName, friendName }) => {
  const memories = [
    { title: "First Day in Park", date: "Summer 2012", emoji: "🚲", color: "from-amber-200 to-rose-200", note: `${yourName} & ${friendName}'s secret laugh` },
    { title: "Paper Boat Race", date: "Monsoon Memories", emoji: "⛵", color: "from-sky-200 to-indigo-200", note: "Best rainy afternoon ever!" },
    { title: "Diwali Sparklers", date: "Festival Night", emoji: "🎆", color: "from-orange-200 to-amber-200", note: "Late night sweet treats" },
    { title: "Graduation Farewell", date: "School Last Day", emoji: "🎓", color: "from-purple-200 to-pink-200", note: "Signed shirt & promises" },
    { title: "Late Night Coffee", date: "College Days", emoji: "☕", color: "from-emerald-200 to-teal-200", note: "Planning big dreams!" },
    { title: "Campfire Guitar", date: "Reunion Night", emoji: "🔥", color: "from-rose-200 to-amber-200", note: "Singing under fireflies" }
  ];

  const handlePolaroidClick = () => {
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <section className="py-24 px-6 bg-slate-950 text-white relative overflow-hidden select-none border-t border-b border-white/10">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-rose-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto flex flex-col items-center relative z-10">
        
        <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold uppercase tracking-widest mb-4 backdrop-blur-md shadow-lg">
          <Camera className="w-4 h-4 text-rose-400" />
          MEMORY GALLERY
        </div>

        <h2 className="text-4xl sm:text-6xl font-bold font-cartoon text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-rose-300 to-pink-200 text-center mb-3">
          {yourName} & {friendName}'s Memory Wall
        </h2>
        <p className="text-sm sm:text-base text-slate-300 text-center max-w-lg mb-14">
          Click any polaroid frame to celebrate our timeless friendship memories!
        </p>

        {/* Polaroid Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full">
          {memories.map((mem, idx) => (
            <div
              key={idx}
              onClick={handlePolaroidClick}
              className="group relative bg-white p-5 rounded-2xl shadow-2xl text-slate-900 transform hover:-translate-y-4 hover:rotate-2 transition-all duration-500 cursor-pointer border-2 border-slate-200"
            >
              {/* Photo Frame */}
              <div className={`w-full h-60 rounded-xl bg-gradient-to-tr ${mem.color} flex flex-col items-center justify-center p-4 border border-black/10 relative overflow-hidden shadow-inner`}>
                <span className="text-6xl animate-bounce mb-3" style={{ animationDelay: `${idx * 0.2}s` }}>
                  {mem.emoji}
                </span>
                <span className="text-xs font-bold font-cartoon text-slate-900 bg-white/90 px-3 py-1 rounded-full shadow">
                  {mem.date}
                </span>
                <Sparkles className="w-5 h-5 text-amber-500 absolute top-3 right-3 animate-twinkle" />
              </div>

              {/* Polaroid Caption */}
              <div className="pt-5 text-center">
                <h4 className="font-cartoon text-xl font-bold text-slate-900 flex items-center justify-center gap-1.5">
                  <Heart className="w-4 h-4 text-rose-500 fill-current" />
                  {mem.title}
                </h4>
                <p className="text-base font-script text-slate-600 font-bold mt-1">
                  "{mem.note}"
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
