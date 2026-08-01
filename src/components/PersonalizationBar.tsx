import React, { useState } from 'react';
import { Heart, User, Sparkles, Check } from 'lucide-react';

interface PersonalizationBarProps {
  yourName: string;
  setYourName: (name: string) => void;
  friendName: string;
  setFriendName: (name: string) => void;
}

export const PersonalizationBar: React.FC<PersonalizationBarProps> = ({
  yourName,
  setYourName,
  friendName,
  setFriendName,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [tempYourName, setTempYourName] = useState(yourName);
  const [tempFriendName, setTempFriendName] = useState(friendName);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setYourName(tempYourName.trim() || 'Fenil');
    setFriendName(tempFriendName.trim() || 'Rahul');
    setIsOpen(false);
  };

  return (
    <>
      {/* Floating Personalize Button in Top Header */}
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-4 py-2 rounded-full glass-card-dark text-white border border-amber-400/40 shadow-lg hover:border-amber-300 hover:scale-105 transition-all cursor-pointer group"
      >
        <Sparkles className="w-4 h-4 text-amber-300 animate-spin-slow" />
        <span className="text-xs font-semibold tracking-wide">
          Story for: <span className="text-amber-300 font-cartoon text-sm">{yourName} & {friendName}</span>
        </span>
        <span className="text-[10px] bg-amber-400/20 text-amber-200 px-2 py-0.5 rounded-full border border-amber-400/30 group-hover:bg-amber-400/40">
          Edit
        </span>
      </button>

      {/* Modal for Personalizing Names */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 border border-amber-400/30 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold font-cartoon text-amber-300 flex items-center gap-2">
                <Heart className="w-5 h-5 text-rose-400 fill-current" />
                Personalize Your Story
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-slate-300 mb-6 leading-relaxed">
              Enter your name and your best friend's name below. The story dialogue and your official Friendship Certificate will automatically update!
            </p>

            <form onSubmit={handleSave} className="flex flex-col gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 mb-1 block">
                  Your Name:
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-amber-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={tempYourName}
                    onChange={(e) => setTempYourName(e.target.value)}
                    placeholder="e.g. Fenil"
                    className="w-full bg-slate-800/90 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-amber-400"
                    maxLength={25}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 mb-1 block">
                  Your Friend's Name:
                </label>
                <div className="relative">
                  <Heart className="w-4 h-4 text-rose-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={tempFriendName}
                    onChange={(e) => setTempFriendName(e.target.value)}
                    placeholder="e.g. Rahul"
                    className="w-full bg-slate-800/90 border border-slate-700 rounded-xl py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-rose-400"
                    maxLength={25}
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-rose-500 text-slate-950 font-cartoon font-bold text-sm shadow-lg hover:from-amber-400 hover:to-rose-400 flex items-center gap-2 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  Save & Update Story
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
