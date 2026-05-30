import React from 'react';
import { Post, User, PostType } from '../types';
import { Building2, BookOpen, Users, Truck, MessageSquare, DollarSign, BadgeCheck, HelpCircle, UserCheck } from 'lucide-react';

interface BoardProps {
  posts: Post[];
  currentUser: User;
  onAddPost: (post: Omit<Post, 'id' | 'createdAt' | 'userName' | 'userRole' | 'userVerified'>) => void;
  onInitiateContact: (recipientId: string, recipientName: string) => void;
  onOpenEscrow: (post: Post) => void;
  onUpgradeMentor: () => void;
  onVerifyMentor: (badgeCodeStr: string) => void;
  activeFilter: string;
  setActiveFilter: (filterStr: string) => void;
}

export const Board: React.FC<BoardProps> = ({
  posts,
  currentUser,
  onAddPost,
  onInitiateContact,
  onOpenEscrow,
  onUpgradeMentor,
  onVerifyMentor,
  activeFilter,
  setActiveFilter
}) => {
  const [isSubmitOpen, setIsSubmitOpen] = React.useState(false);
  
  // Submit Form State
  const [postType, setPostType] = React.useState<PostType>('housing');
  const [title, setTitle] = React.useState('');
  const [content, setContent] = React.useState('');
  const [location, setLocation] = React.useState('');
  const [price, setPrice] = React.useState('');
  const [deposit, setDeposit] = React.useState('');
  const [assistanceType, setAssistanceType] = React.useState('');
  const [assistanceRequired, setAssistanceRequired] = React.useState<string[]>([]);
  const [tempAssistanceInput, setTempAssistanceInput] = React.useState('');

  // Mentor Verification Trigger Modal State
  const [isVerifyOpen, setIsVerifyOpen] = React.useState(false);
  const [credDetails, setCredDetails] = React.useState('');

  const handleCreatePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !location.trim()) return;

    onAddPost({
      userId: currentUser.id,
      type: postType,
      title,
      content,
      location,
      price: price ? parseFloat(price) : undefined,
      depositAmount: deposit ? parseFloat(deposit) : undefined,
      assistanceType: postType === 'moving_help' ? assistanceType : undefined,
      assistanceRequired: postType === 'moving_help' ? assistanceRequired : undefined
    });

    // Reset fields
    setTitle('');
    setContent('');
    setLocation('');
    setPrice('');
    setDeposit('');
    setAssistanceType('');
    setAssistanceRequired([]);
    setTempAssistanceInput('');
    setIsSubmitOpen(false);
  };

  const handleAddAssistanceTag = () => {
    if (tempAssistanceInput.trim()) {
      setAssistanceRequired([...assistanceRequired, tempAssistanceInput.trim()]);
      setTempAssistanceInput('');
    }
  };

  const handleRequestVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const token = '✦-MNT-' + (Math.floor(Math.random() * 8999) + 1000) + 'X';
    onVerifyMentor(token);
    setIsVerifyOpen(false);
    setCredDetails('');
  };

  const filteredPosts = posts.filter(
    p => activeFilter === 'all' || p.type === activeFilter
  );

  return (
    <div id="offers-and-requests-board" className="bg-white border border-natural-border rounded-3xl p-6 shadow-sm space-y-6">
      
      {/* Post Board Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-natural-border pb-5 gap-4">
        <div>
          <h2 className="text-xl font-bold text-natural-heading font-serif italic flex items-center gap-2">
            Requests & Offers Directory
          </h2>
          <p className="text-xs text-natural-sage">
            Secure boards matching exchange students with apartments, guidance mentors, and group meetups
          </p>
        </div>

        <div className="flex items-center gap-2">
          {currentUser.role === 'mentor' && !currentUser.isVerified && (
            <button
              id="apply-for-mentor-verification"
              onClick={() => setIsVerifyOpen(true)}
              className="bg-natural-muted hover:bg-natural-border/60 text-natural-clover border border-natural-sand text-xs px-3.5 py-2 rounded-xl transition-all font-mono font-bold flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              Verify Credentials
            </button>
          )}

          <button
            id="open-post-form-button"
            onClick={() => {
              if (currentUser.role === 'mentor' && !currentUser.isPremium) {
                alert("Unpaid Mentors cannot post directly on the directory. Upgrade your subscription to Premium to continue!");
                onUpgradeMentor();
              } else {
                setIsSubmitOpen(!isSubmitOpen);
              }
            }}
            className="bg-natural-clover hover:bg-natural-sage text-white text-xs px-4 py-2 rounded-xl transition-all font-bold shadow-sm flex items-center gap-1.5 cursor-pointer"
          >
            Create Offer / Listing
          </button>
        </div>
      </div>

      {/* Filter Buttons Navigation with premium styles */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-natural-muted p-1.5 rounded-2xl border border-natural-border gap-2">
        <div className="flex flex-wrap gap-1">
          {[
            { value: 'all', label: 'All Listings', icon: HelpCircle },
            { value: 'housing', label: 'Housing Offers', icon: Building2 },
            { value: 'tutoring', label: 'Local Tutoring', icon: BookOpen },
            { value: 'meetup', label: 'Meetups', icon: Users },
            { value: 'moving_help', label: 'Transfer Assists', icon: Truck },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.value}
                id={`filter-tab-${tab.value}`}
                onClick={() => setActiveFilter(tab.value)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                  activeFilter === tab.value
                    ? 'bg-natural-clover text-white font-bold shadow-sm'
                    : 'text-natural-sage hover:text-natural-heading hover:bg-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
        <span className="text-[10px] font-mono text-natural-sand pr-2 font-bold uppercase tracking-wider">
          {filteredPosts.length} matches
        </span>
      </div>

      {/* SUBMIT FORM INTERFACE MODAL */}
      {isSubmitOpen && (
        <div className="bg-natural-muted/50 border border-natural-border rounded-2xl p-5 animate-in slide-in-from-top-4 duration-300">
          <h3 className="text-sm font-bold text-natural-heading font-serif italic mb-4 pb-2 border-b border-natural-border flex items-center gap-2">
            Create New Listing on Board (Posting as {currentUser.name})
          </h3>
          <form onSubmit={handleCreatePostSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-natural-sage uppercase tracking-wide mb-1 font-mono">Category</label>
                <select
                  id="form-post-type"
                  value={postType}
                  onChange={(e) => setPostType(e.target.value as PostType)}
                  className="w-full bg-white text-xs text-natural-dark border border-natural-border rounded-xl px-3 py-2 outline-none focus:border-natural-clover"
                >
                  <option value="housing">Housing (Offered / Requested)</option>
                  <option value="tutoring">Tutoring & Academic Guidance</option>
                  <option value="meetup">Community Meetup Connection</option>
                  <option value="moving_help">Student Transfer assist (Cargo / Cargo Hold assistance)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-natural-sage uppercase tracking-wide mb-1 font-mono">Listing Location</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Berkeley CA or Frankfurt Main"
                  required
                  className="w-full bg-white text-xs text-natural-dark border border-natural-border rounded-xl px-3 py-2 outline-none focus:border-natural-clover"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-natural-sage uppercase tracking-wide mb-1 font-mono">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Brief descriptive headline..."
                required
                className="w-full bg-white text-xs text-natural-dark border border-natural-border rounded-xl px-3 py-2 outline-none focus:border-natural-clover font-serif italic text-sm"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-natural-sage uppercase tracking-wide mb-1 font-mono">Post Message Contents</label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={4}
                placeholder="Elaborate on details, requirements, times, visa compatibility requirements..."
                required
                className="w-full bg-white text-xs text-natural-dark border border-natural-border rounded-xl px-3 py-2 outline-none focus:border-natural-clover"
              />
            </div>

            {/* Conditional Sub-Form items based on board type */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-white rounded-xl border border-natural-border">
              <div>
                <label className="block text-[10px] font-bold text-natural-sage uppercase tracking-wide mb-1 font-mono">
                  {postType === 'housing' ? 'Monthly Rent ($)' : postType === 'tutoring' ? 'Hourly rate ($)' : 'Compensation Offered ($)'}
                </label>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="e.g. 800"
                  className="w-full bg-natural-muted text-xs text-natural-dark border border-natural-border rounded-xl px-3 py-2 outline-none"
                />
              </div>

              {(postType === 'housing' || postType === 'moving_help') && (
                <div>
                  <label className="block text-[10px] font-bold text-natural-sage uppercase tracking-wide mb-1 font-mono">
                    Security Escrow Deposit amount ($)
                  </label>
                  <input
                    type="number"
                    value={deposit}
                    onChange={(e) => setDeposit(e.target.value)}
                    placeholder="e.g. 200"
                    className="w-full bg-natural-muted text-xs text-natural-dark border border-natural-border rounded-xl px-3 py-2 outline-none"
                  />
                  <p className="text-[9px] text-natural-sage mt-1">
                    Protects both student cargo loaders and property owners via Custodial Holding Gateway.
                  </p>
                </div>
              )}

              {postType === 'moving_help' && (
                <div className="md:col-span-2 space-y-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-natural-sage uppercase tracking-wide mb-1 font-mono">Relocation Cargo Type</label>
                      <input
                        type="text"
                        value={assistanceType}
                        onChange={(e) => setAssistanceType(e.target.value)}
                        placeholder="e.g. 4 suitcases & Flight pickup assistance"
                        className="w-full bg-natural-muted text-xs text-natural-dark border border-natural-border rounded-xl px-3 py-2 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-natural-sage uppercase tracking-wide mb-1 font-mono">Logistics Requirements Tags</label>
                      <div className="flex gap-1.5">
                        <input
                          type="text"
                          value={tempAssistanceInput}
                          onChange={(e) => setTempAssistanceInput(e.target.value)}
                          placeholder="e.g. Van needed"
                          className="w-full bg-natural-muted text-xs text-natural-dark border border-natural-border rounded-xl px-3 py-2 outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleAddAssistanceTag}
                          className="bg-natural-clover hover:bg-natural-sage text-white font-bold px-3 text-xs rounded-xl"
                        >
                          Add
                        </button>
                      </div>
                    </div>
                  </div>

                  {assistanceRequired.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {assistanceRequired.map((tag, idx) => (
                        <span key={idx} className="bg-natural-muted text-[10px] px-2.5 py-1 text-natural-sage border border-natural-border rounded font-mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="flex gap-2 pt-2 justify-end">
              <button
                type="button"
                onClick={() => setIsSubmitOpen(false)}
                className="bg-natural-muted hover:bg-natural-border px-4 py-2 rounded-xl text-xs text-natural-sage border border-natural-border"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-natural-clay hover:bg-natural-clay/90 text-xs text-white px-5 py-2 rounded-xl font-bold font-mono uppercase"
              >
                Publish Listing
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MENTOR CREDENTIALS VERIFICATION DIALOG */}
      {isVerifyOpen && (
        <div className="bg-[#fffdf9] border border-natural-apricot rounded-2xl p-5 animate-in slide-in-from-top-2 duration-200 border-2 shadow-xl">
          <h3 className="text-sm font-bold text-natural-bronze uppercase flex items-center gap-1.5 mb-2 font-serif italic">
            <UserCheck className="w-5 h-5 text-natural-bronze" /> Verified Academic Mentor Badge Center
          </h3>
          <p className="text-xs text-natural-sage mb-4 leading-relaxed">
            Students face significant risks from fake housing offers and unaccredited tutoring. Build trust in our exchange community. Upload academic affiliations, ID references, or local guides credentials below to unlock the verified checkmark instantly!
          </p>
          <form onSubmit={handleRequestVerifySubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-natural-sage uppercase tracking-widest font-mono mb-1">
                Academic Association / Guide Credentials Detail
              </label>
              <textarea
                value={credDetails}
                onChange={(e) => setCredDetails(e.target.value)}
                rows={3}
                required
                placeholder="e.g. Senior lecturer at Frankfurt University, 5 years exp coordinating international host houses."
                className="w-full bg-white text-xs text-natural-dark border border-natural-border rounded-xl px-3 py-2 outline-none focus:border-natural-clay"
              />
            </div>
            <div className="flex justify-end gap-2 text-xs">
              <button
                type="button"
                onClick={() => setIsVerifyOpen(false)}
                className="bg-natural-muted hover:bg-natural-border px-4 py-2 rounded-xl text-natural-sage border border-natural-border"
              >
                Decline
              </button>
              <button
                type="submit"
                className="bg-natural-clover hover:bg-natural-sage text-white px-5 py-2 rounded-xl font-bold"
              >
                Grant Verified Badge
              </button>
            </div>
          </form>
        </div>
      )}

      {/* LIST OF DIRECTORY ITEMS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => {
            const isTargetPostUsers = post.userId === currentUser.id;
            return (
              <div
                key={post.id}
                id={`post-card-${post.id}`}
                className="bg-white border border-natural-border rounded-3xl p-5 hover:border-natural-clay/40 transition-shadow flex flex-col justify-between hover:shadow-md"
              >
                <div>
                  
                  {/* Card Header metadata with Premium styles */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <span className={`text-[9px] font-bold uppercase font-sans tracking-wide px-2 py-0.5 rounded-full border ${
                      post.type === 'housing' ? 'bg-blue-50 text-blue-500 border-blue-100' :
                      post.type === 'tutoring' ? 'bg-orange-50 text-orange-500 border-orange-100' :
                      post.type === 'meetup' ? 'bg-purple-50 text-purple-500 border-purple-100' :
                      'bg-pink-50 text-pink-500 border-pink-100'
                    }`}>
                      {post.type === 'housing' ? 'Housing Offer' :
                       post.type === 'tutoring' ? 'Tutoring course' :
                       post.type === 'meetup' ? 'Exchange Meetup' : 'Relocation Assist'}
                    </span>

                    <span className="text-[10px] text-natural-sand font-mono font-bold">
                      {new Date(post.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  {/* Title font-serif italic */}
                  <h3 className="text-base font-bold text-natural-heading mb-2 leading-tight font-serif italic">
                    {post.title}
                  </h3>

                  {/* Content body */}
                  <p className="text-xs text-natural-dark/95 line-clamp-4 leading-relaxed mb-4">
                    {post.content}
                  </p>

                  {/* Pricing and Deposit Information block - Natural Styling */}
                  <div className="bg-[#fffdfb] p-3.5 rounded-2xl border border-natural-border/70 text-xs space-y-1 text-natural-dark font-sans mb-4 shadow-[inset_0_1px_2px_rgba(0,0,0,0.01)]">
                    <div className="flex justify-between">
                      <span className="text-natural-sage font-medium">Location:</span>
                      <strong className="text-natural-heading">{post.location}</strong>
                    </div>
                    {post.price !== undefined && (
                      <div className="flex justify-between">
                        <span className="text-natural-sage font-medium">Rate / Cost:</span>
                        <strong className="text-natural-clover font-serif font-bold italic">${post.price}</strong>
                      </div>
                    )}
                    {post.depositAmount !== undefined && (
                      <div className="flex justify-between text-natural-clay font-medium bg-natural-cream/30 p-1 rounded border border-natural-apricot/35">
                        <span className="text-natural-sage font-medium pl-1">Escrow protection deposit:</span>
                        <strong className="pr-1">${post.depositAmount}</strong>
                      </div>
                    )}

                    {post.assistanceType && (
                      <div className="pt-2 border-t border-natural-border/40 mt-2">
                        <span className="block text-[9px] font-bold text-natural-sand uppercase tracking-wider">RELOCATION ASSIST NEEDED:</span>
                        <p className="text-xs text-natural-dark font-serif italic mt-0.5">{post.assistanceType}</p>
                      </div>
                    )}
                  </div>

                </div>

                {/* Card Footer: Poster bio details & actionable buttons */}
                <div className="pt-3 border-t border-natural-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs mt-auto">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <div className="w-7 h-7 rounded-full bg-natural-muted font-serif font-black text-xs text-natural-clay border border-natural-border flex items-center justify-center shrink-0">
                      {post.userName.charAt(0)}
                    </div>
                    <div className="text-[10px] min-w-0">
                      <div className="font-bold text-natural-heading truncate flex items-center gap-1 font-sans">
                        {post.userName}
                        {post.userVerified && (
                          <BadgeCheck className="w-3.5 h-3.5 text-natural-bronze active:scale-110" title="Verified Exchange Academic Mentor Builder" />
                        )}
                      </div>
                      <span className="text-natural-sand uppercase font-mono tracking-widest text-[8px] font-bold block">{post.userRole}</span>
                    </div>
                  </div>

                  {/* Actions buttons and escrow checkouts with custom Natural styling */}
                  <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                    {!isTargetPostUsers && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            if (currentUser.role === 'mentor' && !currentUser.isPremium) {
                              alert("Subscription required! As standard mentor, you must join Premium to message transferring students.");
                              onUpgradeMentor();
                            } else {
                              onInitiateContact(post.userId, post.userName);
                            }
                          }}
                          className="bg-natural-muted hover:bg-natural-border border border-natural-border text-natural-clover text-[11px] px-3.5 py-1.5 rounded-xl font-mono font-bold transition-all flex items-center gap-1 active:scale-95 cursor-pointer shadow-xs"
                        >
                          <MessageSquare className="w-3 h-3 text-natural-clover" />
                          Chat
                        </button>

                        {post.depositAmount && (
                          <button
                            type="button"
                            onClick={() => onOpenEscrow(post)}
                            className="bg-natural-cream hover:bg-natural-cream/80 border border-natural-apricot text-natural-clay text-[11px] px-3 py-1.5 rounded-xl transition-all font-bold flex items-center gap-0.5 active:scale-95 cursor-pointer animate-pulse"
                          >
                            <DollarSign className="w-3 h-3 text-natural-clay" /> Escrow
                          </button>
                        )}
                      </>
                    )}
                  </div>

                </div>

              </div>
            );
          })
        ) : (
          <div className="md:col-span-2 bg-[#fffdfa] border border-natural-border rounded-3xl p-12 text-center text-natural-sage font-serif italic">
            No active postings listed under category <span className="text-natural-clay font-bold font-sans not-italic">{activeFilter}</span>. Switch tags above or create a new listing!
          </div>
        )}
      </div>

    </div>
  );
};

