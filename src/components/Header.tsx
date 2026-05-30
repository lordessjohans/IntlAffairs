import React from 'react';
import { User } from '../types';
import { Shield, Sparkles, UserCheck, HelpCircle } from 'lucide-react';

interface HeaderProps {
  users: User[];
  currentUser: User;
  onUserChange: (user: User) => void;
  onAddUser: (name: string, role: 'student' | 'mentor') => void;
}

export const Header: React.FC<HeaderProps> = ({
  users,
  currentUser,
  onUserChange,
  onAddUser
}) => {
  const [isRegisterOpen, setIsRegisterOpen] = React.useState(false);
  const [newRegName, setNewRegName] = React.useState('');
  const [newRegRole, setNewRegRole] = React.useState<'student' | 'mentor'>('student');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRegName.trim()) return;
    onAddUser(newRegName, newRegRole);
    setNewRegName('');
    setIsRegisterOpen(false);
  };

  return (
    <header id="app-header" className="bg-white text-natural-dark border-b border-natural-border shadow-sm relative z-30">
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Brand Logo & Title with warm Serif styling */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-natural-sage rounded-xl flex items-center justify-center shadow-sm shrink-0">
              <span className="text-white font-bold font-serif italic text-lg leading-none">✦</span>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-bold font-serif tracking-tight text-natural-heading italic">
                  The Only Intentional Search Browser
                </h1>
                <span className="text-[9px] font-mono select-none uppercase tracking-widest bg-natural-cream text-natural-bronze border border-natural-apricot px-2 py-0.5 rounded-full font-bold">
                  Unique Status
                </span>
              </div>
              <p className="text-xs text-natural-sage font-medium">
                Geared uniquely towards matching student and mentor intents securely
              </p>
            </div>
          </div>

          {/* Active Testing Persona Config Panel - Warm styling */}
          <div className="flex flex-wrap items-center gap-2 bg-natural-muted p-2.5 rounded-2xl border border-natural-border">
            <div className="flex flex-col pr-3 border-r border-natural-border">
              <span className="text-[9px] font-bold text-natural-sand uppercase tracking-wider font-mono">Simulated Persona</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <div className={`w-2.5 h-2.5 rounded-full ${currentUser.role === 'student' ? 'bg-natural-clover animate-pulse' : 'bg-natural-clay'}`}></div>
                <span className="text-xs font-bold text-natural-heading">{currentUser.name}</span>
              </div>
            </div>

            {/* Selector Dropdown with Warm Colors */}
            <div className="flex items-center gap-2">
              <select
                id="persona-selector"
                value={currentUser.id}
                onChange={(e) => {
                  const selected = users.find(u => u.id === e.target.value);
                  if (selected) onUserChange(selected);
                }}
                className="bg-white text-xs font-mono font-medium text-natural-heading border border-natural-border rounded-lg px-2.5 py-1.5 outline-none cursor-pointer focus:border-natural-clover transition-all shadow-sm focus:ring-1 focus:ring-natural-clover"
              >
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.role === 'student' ? 'Student [Free]' : u.isPremium ? 'Mentor [Premium]' : 'Mentor [Standard]'})
                  </option>
                ))}
              </select>

              <button
                id="add-custom-simulation"
                onClick={() => setIsRegisterOpen(!isRegisterOpen)}
                className="bg-natural-clover hover:bg-natural-sage text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-all shadow-sm active:scale-95"
              >
                + Register New
              </button>
            </div>
          </div>

        </div>

        {/* Info Strip (Time, Role details & verification info) - Warm/Soft Styling */}
        <div className="mt-3 pt-3 border-t border-natural-border/60 flex flex-wrap md:justify-between items-center text-[11px] text-natural-sage gap-2">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="flex items-center gap-1">
              <span className="text-natural-sand font-bold font-mono">CURRENT ROLE:</span>
              <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider border ${
                currentUser.role === 'student' 
                  ? 'bg-natural-cream text-natural-clay border-natural-apricot' 
                  : 'bg-white text-natural-sage border-natural-border'
              }`}>
                {currentUser.role}
              </span>
            </span>

            <span className="flex items-center gap-1.5">
              <span className="text-natural-sand font-bold font-mono">TICKET STATUS:</span>
              {currentUser.role === 'student' ? (
                <span className="text-natural-clover font-bold flex items-center gap-0.5 font-mono">
                  ✦ FREE PERMANENT POSTING ACCESS
                </span>
              ) : currentUser.isPremium ? (
                <span className="text-natural-clay font-bold flex items-center gap-0.5 font-mono">
                  ★ PREMIUM UNLIMITED DIRECT CHAT ACTIVE
                </span>
              ) : (
                <span className="text-natural-bronze font-bold flex items-center gap-0.5 font-mono">
                  ⚠️ STANDARD PROFILE (LIMITED - SUBSCRIPTION REQUIRED TO CHAT)
                </span>
              )}
            </span>

            {currentUser.isVerified && (
              <span className="bg-natural-cream text-natural-bronze border border-natural-apricot px-2 py-0.5 rounded font-mono font-bold flex items-center gap-1 shrink-0">
                <UserCheck className="w-3 h-3 text-natural-bronze" />
                VERIFIED MENTOR BADGE: {currentUser.badgeCode}
              </span>
            )}
          </div>

          <div className="text-natural-sand font-mono">
            Secure Environment // UTC Clock Active
          </div>
        </div>
      </div>

      {/* Interactive Registration Overlay Dialog - Warm Natural colors */}
      {isRegisterOpen && (
        <div className="absolute top-full right-4 mt-2 bg-white p-5 rounded-2xl border border-natural-border shadow-xl w-80 text-natural-dark z-50 animate-in fade-in slide-in-from-top-3 duration-200">
          <h3 className="text-sm font-bold text-natural-heading mb-3 flex items-center gap-1.5 border-b border-natural-border pb-2 font-serif italic">
            <Sparkles className="w-4 h-4 text-natural-clay" />
            Initialize Simulation Profile
          </h3>
          <form onSubmit={handleRegister} className="space-y-3.5">
            <div>
              <label className="block text-[10px] font-bold text-natural-sage uppercase tracking-wide mb-1 font-mono">Full Name</label>
              <input
                type="text"
                value={newRegName}
                onChange={(e) => setNewRegName(e.target.value)}
                placeholder="e.g. Liam Patterson"
                required
                className="w-full bg-natural-muted border border-natural-border rounded-lg px-3 py-2 text-xs text-natural-dark focus:outline-none focus:ring-1 focus:ring-natural-clover"
              />
            </div>
            
            <div>
              <label className="block text-[10px] font-bold text-natural-sage uppercase tracking-wide mb-1 font-mono">Account Role</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setNewRegRole('student')}
                  className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                    newRegRole === 'student'
                      ? 'bg-natural-cream text-natural-clay border-natural-apricot'
                      : 'bg-natural-muted text-natural-sage border-natural-border hover:border-natural-sand'
                  }`}
                >
                  Student (Free)
                </button>
                <button
                  type="button"
                  onClick={() => setNewRegRole('mentor')}
                  className={`py-2 text-xs font-bold rounded-lg border transition-all ${
                    newRegRole === 'mentor'
                      ? 'bg-white text-natural-clover border-natural-clover'
                      : 'bg-natural-muted text-natural-sage border-natural-border hover:border-natural-sand'
                  }`}
                >
                  Mentor (Paid Option)
                </button>
              </div>
              <p className="text-[10px] text-natural-sage mt-1.5 leading-relaxed">
                {newRegRole === 'student' 
                  ? '✓ Free posting on board, unlimited messages, access to moving escort deposits.' 
                  : '⚠ Subscription required for active out-reach, matching metrics lookups & message initiates.'}
              </p>
            </div>

            <div className="flex gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsRegisterOpen(false)}
                className="w-1/2 bg-natural-muted hover:bg-natural-border/50 text-xs py-2 rounded-lg font-semibold text-natural-sage"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-1/2 bg-natural-clay hover:bg-natural-clay/90 text-xs py-2 rounded-lg font-bold text-white shadow-md active:scale-95"
              >
                Spawn Profile
              </button>
            </div>
          </form>
        </div>
      )}
    </header>
  );
};

