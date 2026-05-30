import React from 'react';
import { Message, User } from '../types';
import { MessageSquare, HelpCircle, Send, Binary, EyeOff, Lock } from 'lucide-react';

interface MessagingProps {
  messages: Message[];
  currentUser: User;
  activeContactId: string | null;
  activeContactName: string | null;
  onSendMessage: (receiverId: string, receiverName: string, textStr: string) => void;
  onResetContact: () => void;
}

export const Messaging: React.FC<MessagingProps> = ({
  messages,
  currentUser,
  activeContactId,
  activeContactName,
  onSendMessage,
  onResetContact
}) => {
  const [typedMessage, setTypedMessage] = React.useState('');
  
  // Unique system toggle: Characters over words
  const [cipherViewEnabled, setCipherViewEnabled] = React.useState(false);

  // Generate encrypted symbol arrays for UI visualization
  const generateCipherPreview = (plainText: string) => {
    const symbols = ['✦', '❖', '◈', '✹', '✹', '✹', '▲', '◆', '✚', '☀', '★', '☼', '♫'];
    const parts = plainText.split('').map((char, index) => {
      const code = char.charCodeAt(0).toString(16).toUpperCase();
      const symbol = symbols[index % symbols.length];
      return `0x${code}${symbol}`;
    });
    return parts.slice(0, 10).join(' ') + (parts.length > 10 ? ' ...' : '');
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim() || !activeContactId || !activeContactName) return;

    onSendMessage(activeContactId, activeContactName, typedMessage);
    setTypedMessage('');
  };

  // Filter messages between current user and active contact
  const activeMessages = messages.filter(
    m => 
      (m.senderId === currentUser.id && m.receiverId === activeContactId) ||
      (m.senderId === activeContactId && m.receiverId === currentUser.id)
  );

  return (
    <div id="secure-messaging-engine" className="bg-white border border-natural-border rounded-3xl p-6 shadow-sm grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      {/* Messaging Info / Cryptography Sidebar Description */}
      <div className="bg-natural-muted/60 border border-natural-border rounded-2xl p-5 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-natural-clay font-mono text-xs uppercase font-extrabold pb-3 border-b border-natural-border">
            <Lock className="w-4 h-4 text-natural-clay" />
            Proprietary Integrity Engine
          </div>
          
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-natural-heading font-serif italic">How Messaging Is Secured</h4>
            <p className="text-[11px] text-natural-dark/95 leading-relaxed">
              When international exchange students convey sensitive transit credentials, passport scans, or rent payment deposit details, raw sentences are vulnerable.
            </p>
            <p className="text-[11px] text-natural-clover font-serif font-semibold italic bg-white p-2.5 rounded-xl border border-natural-border/60">
              To secure data, communications utilize character blocks more than plain words.
            </p>
          </div>

          <div className="bg-white p-3.5 rounded-xl border border-natural-border/60 text-[10px] space-y-2 text-natural-dark font-sans shadow-[inset_0_1px_2px_rgba(0,0,0,0.01)]">
            <strong className="text-natural-heading font-serif font-bold italic">Active Encryption Cipher:</strong>
            <p className="text-[9px] text-natural-sage leading-normal font-sans">
              Letters compile into a character network representation. Toggling "Cipher view" demonstrates how this data transits securely.
            </p>
          </div>
        </div>

        {/* Interactive Cipher view switcher */}
        <div className="pt-4 border-t border-natural-border/60 mt-4">
          <label className="block text-[10px] font-bold text-natural-sand uppercase tracking-wider font-mono mb-2">
            Visualization Toggle:
          </label>
          <button
            type="button"
            onClick={() => setCipherViewEnabled(!cipherViewEnabled)}
            className={`w-full py-2.5 rounded-xl border font-mono text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer ${
              cipherViewEnabled
                ? 'bg-natural-clover/10 text-natural-clover border-natural-clover shadow-xs'
                : 'bg-white text-natural-sage border-natural-border hover:border-natural-sage'
            }`}
          >
            {cipherViewEnabled ? (
              <>
                <Binary className="w-4 h-4 text-natural-clover animate-pulse" />
                CHAR CIPHER VIEW ON
              </>
            ) : (
              <>
                <EyeOff className="w-4 h-4 text-natural-sand" />
                NORMAL ENGLISH TEXT
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Threaded Chat Area */}
      <div className="lg:col-span-2 flex flex-col h-[400px] bg-white rounded-2xl border border-natural-border overflow-hidden">
        
        {/* Dynamic header containing selected user */}
        <div className="bg-natural-cream/20 p-4 border-b border-natural-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-natural-clover animate-ping"></div>
            {activeContactId ? (
              <div>
                <h3 className="text-xs font-bold text-natural-heading font-serif italic">
                  Secure messaging dialogue with {activeContactName}
                </h3>
                <span className="text-[9px] font-mono text-natural-sage font-bold uppercase tracking-wider">
                  Channel established // cryptogate-ready
                </span>
              </div>
            ) : (
              <div>
                <h3 className="text-xs font-bold text-natural-sage font-mono uppercase">
                  No Active Thread Selected
                </h3>
                <span className="text-[9px] text-natural-sand font-serif italic">Select tutoring or housing post details to unlock chat pipeline</span>
              </div>
            )}
          </div>

          {activeContactId && (
            <button
              onClick={onResetContact}
              className="text-[10px] text-natural-sage hover:text-natural-heading font-serif bg-white border border-natural-border px-2.5 py-1 rounded-lg"
            >
              Clear Chat
            </button>
          )}
        </div>

        {/* Scrollable messages logs */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 font-sans text-xs bg-[#fafcfb]/30">
          {activeContactId ? (
            activeMessages.length > 0 ? (
              activeMessages.map((msg) => {
                const isMe = msg.senderId === currentUser.id;
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col max-w-[80%] ${isMe ? 'ml-auto items-end hover:items-end' : 'mr-auto items-start'}`}
                  >
                    {/* Timestamp metadata */}
                    <span className="text-[9px] text-natural-sand mb-1 font-mono font-bold">
                      {msg.senderName} ({new Date(msg.timestamp).toLocaleTimeString()})
                    </span>

                    {/* Chat Bubble container */}
                    <div className={`p-3 rounded-2xl leading-relaxed whitespace-pre-wrap transition-all duration-300 ${
                       isMe 
                         ? 'bg-natural-clover text-white rounded-tr-none' 
                         : 'bg-natural-muted text-natural-heading border border-natural-border rounded-tl-none'
                    }`}>
                      {cipherViewEnabled ? (
                        <div className="font-mono text-[11px] text-natural-clay space-y-1">
                          <div className={`text-[10px] pb-1 mb-1 border-b ${isMe ? 'text-white/60 border-white/10' : 'text-natural-sage border-natural-border/40'}`}>
                            ✦ SECURE_CHARACTER_COMPILATION
                          </div>
                          <div className={isMe ? 'text-white' : 'text-natural-heading'}>{generateCipherPreview(msg.content)}</div>
                          <div className={`text-[9px] pt-1 text-right italic ${isMe ? 'text-white/60' : 'text-natural-sage'}`}>
                            Hash: {msg.secureHash}
                          </div>
                        </div>
                      ) : (
                        <p>{msg.content}</p>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-natural-sage p-8">
                <MessageSquare className="w-8 h-8 text-natural-sand mb-2 animate-bounce" />
                <p className="font-serif italic text-xs text-natural-heading">This secure channel is presently vacant.</p>
                <p className="text-[10px] text-natural-sage mt-1 font-sans">Send a friendly greeting below to negotiate agreement parameters!</p>
              </div>
            )
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center text-natural-sage p-8 space-y-2">
              <HelpCircle className="w-10 h-10 text-natural-sand" />
              <p className="font-serif italic text-sm text-natural-heading">Unlock Secure Chat Pipeline</p>
              <p className="text-[11px] text-natural-sage max-w-sm mx-auto leading-relaxed">
                Connect and trade credentials securely. Choose an active student listing or academic mentor mentor from the board grid and click <strong className="text-natural-clay font-bold font-sans">"Chat"</strong>.
              </p>
            </div>
          )}
        </div>

        {/* Input Text Form footer */}
        {activeContactId && (
          <form onSubmit={handleSend} className="bg-white p-4 border-t border-natural-border flex gap-2">
            <input
              type="text"
              value={typedMessage}
              onChange={(e) => setTypedMessage(e.target.value)}
              placeholder={`Send message to ${activeContactName}... (e.g. Is the security escrow deposit required up front?)`}
              required
              className="flex-1 bg-white border border-natural-border rounded-xl px-4 py-2 text-xs text-natural-heading outline-none focus:border-natural-clover font-sans"
            />
            <button
              type="submit"
              className="bg-natural-clover hover:bg-natural-sage text-white px-4 py-2 rounded-xl text-xs font-bold font-mono flex items-center gap-1 active:scale-95 transition-all cursor-pointer shadow-xs"
            >
              <Send className="w-3.5 h-3.5" /> Send
            </button>
          </form>
        )}

      </div>

    </div>
  );
};

