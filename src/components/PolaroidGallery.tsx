import React, { useState, useRef } from 'react';
import { Camera, Sparkles, Heart, Upload, RefreshCw, Compass, Anchor, GraduationCap, Coffee, Flame, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';

interface PolaroidGalleryProps {
  yourName: string;
  friendName: string;
}

export const PolaroidGallery: React.FC<PolaroidGalleryProps> = ({ yourName, friendName }) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const initialMemories = [
    { id: 1, title: "First Day in Park", date: "Summer 2012", icon: Compass, color: "from-amber-200 to-rose-200", note: `${yourName} & ${friendName}'s secret laugh`, customImage: null as string | null },
    { id: 2, title: "Paper Boat Race", date: "Monsoon Memories", icon: Anchor, color: "from-sky-200 to-indigo-200", note: "Best rainy afternoon ever!", customImage: null as string | null },
    { id: 3, title: "Diwali Sparklers", date: "Festival Night", icon: PartyPopper, color: "from-orange-200 to-amber-200", note: "Late night sweet treats", customImage: null as string | null },
    { id: 4, title: "Graduation Farewell", date: "School Last Day", icon: GraduationCap, color: "from-purple-200 to-pink-200", note: "Signed shirt & promises", customImage: null as string | null },
    { id: 5, title: "Late Night Coffee", date: "College Days", icon: Coffee, color: "from-emerald-200 to-teal-200", note: "Planning big dreams!", customImage: null as string | null },
    { id: 6, title: "Campfire Guitar", date: "Reunion Night", icon: Flame, color: "from-rose-200 to-amber-200", note: "Singing under fireflies", customImage: null as string | null }
  ];

  const [memories, setMemories] = useState(initialMemories);
  const [selectedCardId, setSelectedCardId] = useState<number | null>(null);

  const handlePolaroidClick = (id: number) => {
    setSelectedCardId(id);
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleUploadPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && selectedCardId !== null) {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const imageUrl = uploadEvent.target?.result as string;
        setMemories((prev) =>
          prev.map((m) => (m.id === selectedCardId ? { ...m, customImage: imageUrl } : m))
        );
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUploadFor = (id: number) => {
    setSelectedCardId(id);
    fileInputRef.current?.click();
  };

  const handleReset = () => {
    setMemories(initialMemories);
  };

  return (
    <section className="py-24 px-6 bg-slate-950 text-white relative overflow-hidden select-none border-t border-b border-white/10">
      
      {/* Hidden File Input for Custom Photo Upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleUploadPhoto}
        accept="image/*"
        className="hidden"
      />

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
        <p className="text-sm sm:text-base text-slate-300 text-center max-w-lg mb-8">
          Click any polaroid frame to upload your actual real photos!
        </p>

        {/* Action Controls */}
        <button
          onClick={handleReset}
          className="mb-10 flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-xs font-semibold text-slate-300 hover:text-white border border-white/20 hover:bg-white/20 transition cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reset Default Memories
        </button>

        {/* Polaroid Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full">
          {memories.map((mem) => {
            const IconComp = mem.icon;
            return (
              <div
                key={mem.id}
                onClick={() => handlePolaroidClick(mem.id)}
                className="group relative bg-white p-5 rounded-2xl shadow-2xl text-slate-900 transform hover:-translate-y-4 hover:rotate-2 transition-all duration-500 cursor-pointer border-2 border-slate-200"
              >
                {/* Photo Frame */}
                <div className={`w-full h-60 rounded-xl ${mem.customImage ? 'bg-slate-900' : `bg-gradient-to-tr ${mem.color}`} flex flex-col items-center justify-center p-2 border border-black/10 relative overflow-hidden shadow-inner`}>
                  {mem.customImage ? (
                    <img
                      src={mem.customImage}
                      alt={mem.title}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <>
                      <IconComp className="w-14 h-14 text-slate-900 mb-3 animate-bounce" />
                      <span className="text-xs font-bold font-cartoon text-slate-900 bg-white/90 px-3 py-1 rounded-full shadow">
                        {mem.date}
                      </span>
                    </>
                  )}
                  <Sparkles className="w-5 h-5 text-amber-500 absolute top-3 right-3 animate-twinkle z-10" />

                  {/* Upload Hover Overlay */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      triggerUploadFor(mem.id);
                    }}
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-2 text-center"
                  >
                    <Upload className="w-8 h-8 text-amber-300 mb-2 animate-bounce" />
                    <span className="text-xs font-bold font-cartoon">Upload Real Photo</span>
                  </div>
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
            );
          })}
        </div>

      </div>
    </section>
  );
};
