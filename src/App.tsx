import React from 'react';
import { initialUsers, initialPosts, initialMessages } from './initialData';
import { User, Post, Message } from './types';
import { Header } from './components/Header';
import { IntentSearch } from './components/IntentSearch';
import { Board } from './components/Board';
import { Messaging } from './components/Messaging';
import { BillingGateway } from './components/BillingGateway';
import { Compass, Sparkles, Building2, Shield, Info, Database } from 'lucide-react';

export default function App() {
  // Sync state with standard browser localStorage for responsive persistence
  const [users, setUsers] = React.useState<User[]>(() => {
    const saved = localStorage.getItem('intl_exchange_users');
    return saved ? JSON.parse(saved) : initialUsers;
  });

  const [posts, setPosts] = React.useState<Post[]>(() => {
    const saved = localStorage.getItem('intl_exchange_posts');
    return saved ? JSON.parse(saved) : initialPosts;
  });

  const [messages, setMessages] = React.useState<Message[]>(() => {
    const saved = localStorage.getItem('intl_exchange_messages');
    return saved ? JSON.parse(saved) : initialMessages;
  });

  const [currentUser, setCurrentUser] = React.useState<User>(() => {
    return users[0] || initialUsers[0];
  });

  // Navigation states
  const [activeBoardFilter, setActiveBoardFilter] = React.useState<string>('all');
  
  // Messaging flow
  const [activeContactId, setActiveContactId] = React.useState<string | null>(null);
  const [activeContactName, setActiveContactName] = React.useState<string | null>(null);

  // checkout escrow deposit targets
  const [activeEscrowPost, setActiveEscrowPost] = React.useState<Post | null>(null);

  // Persist states sequentially
  React.useEffect(() => {
    localStorage.setItem('intl_exchange_users', JSON.stringify(users));
  }, [users]);

  React.useEffect(() => {
    localStorage.setItem('intl_exchange_posts', JSON.stringify(posts));
  }, [posts]);

  React.useEffect(() => {
    localStorage.setItem('intl_exchange_messages', JSON.stringify(messages));
  }, [messages]);

  // Handle setting current user and syncing active privileges
  const handleUserChange = (selectedUser: User) => {
    setCurrentUser(selectedUser);
  };

  // Create new simulation accounts
  const handleAddUser = (name: string, role: 'student' | 'mentor') => {
    const newUser: User = {
      id: 'user-spawn-' + Date.now(),
      name,
      email: `${name.toLowerCase().replace(/\s+/g, '.')}@global-exchange.org`,
      role,
      isPremium: role === 'student', // Students are free by default
      isVerified: false,
      avatarColor: role === 'student' ? 'bg-cyan-500' : 'bg-slate-500',
      originCountry: 'International',
      targetCountry: 'United States',
      bio: `Newly spawned ${role} simulator profile. Ready to post and assist.`
    };

    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
  };

  // Creating listings on board
  const handleAddPost = (newPostData: Omit<Post, 'id' | 'createdAt' | 'userName' | 'userRole' | 'userVerified'>) => {
    const fullNewPost: Post = {
      ...newPostData,
      id: 'post-new-' + Date.now(),
      userName: currentUser.name,
      userRole: currentUser.role,
      userVerified: currentUser.isVerified,
      createdAt: new Date().toISOString()
    };

    setPosts((prev) => [fullNewPost, ...prev]);
  };

  // Contacts peer messaging route
  const handleInitiateContact = (recipientId: string, recipientName: string) => {
    setActiveContactId(recipientId);
    setActiveContactName(recipientName);

    // Scroll chat into view for better touch feedback
    const element = document.getElementById('secure-messaging-engine');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Direct checkout escrow activator
  const handleOpenEscrow = (post: Post) => {
    setActiveEscrowPost(post);
    
    // Scroll billing portal into view
    const element = document.getElementById('payment-gateway-workspace');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Upgrade active guide profile on checkout completion
  const handleSubscriptionSuccess = () => {
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, isPremium: true } : u))
    );
    setCurrentUser((prev) => ({ ...prev, isPremium: true }));
  };

  // Admin Verification check badge callback
  const handleVerifySuccess = (badgeCode: string) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === currentUser.id ? { ...u, isVerified: true, badgeCode } : u))
    );
    setCurrentUser((prev) => ({ ...prev, isVerified: true, badgeCode }));
  };

  // Messaging sending handler
  const handleSendMessage = (receiverId: string, receiverName: string, text: string) => {
    const symbols = ['E2E-SECURE-9A82F', 'E2E-PRO-F0A31', 'E2E-KEY-CA22B', 'E2E-KEY-8F12C'];
    const randomHash = symbols[Math.floor(Math.random() * symbols.length)];

    const newMsg: Message = {
      id: 'msg-new-' + Date.now(),
      senderId: currentUser.id,
      senderName: currentUser.name,
      receiverId,
      receiverName,
      content: text,
      timestamp: new Date().toISOString(),
      cipherGrid: [
        `0x${Date.now().toString(16).toUpperCase()} ❖ CELL-INTENT`,
        `0xFA1E8 ✦ 0x8C92B`
      ],
      secureHash: randomHash
    };

    setMessages((prev) => [...prev, newMsg]);
  };

  // Quick intent assistance poster linkage
  const handleIntentAssistedPost = (titleStr: string, locationStr: string, textStr: string) => {
    handleAddPost({
      userId: currentUser.id,
      type: 'moving_help',
      title: titleStr,
      content: textStr,
      location: locationStr,
      price: 150,
      depositAmount: 50,
      assistanceType: 'Airport Cargo Load Escort & Freight help',
      assistanceRequired: ['Airport Pick-Up', 'Heavy Suitcases transfer', 'Freight luggage check']
    });

    // Notify user to check board
    setTimeout(() => {
      const element = document.getElementById('offers-and-requests-board');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  return (
    <div className="min-h-screen bg-natural-light text-natural-dark flex flex-col selection:bg-natural-clover/20 selection:text-natural-clover">
      
      {/* Simulation persona & branding header */}
      <Header
        users={users}
        currentUser={currentUser}
        onUserChange={handleUserChange}
        onAddUser={handleAddUser}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 sm:px-6 lg:px-8 space-y-10">
        
        {/* Welcome Section */}
        <section id="system-intro-welcome" className="bg-white border border-natural-border rounded-3xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-natural-muted/20 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="max-w-2xl space-y-2">
            <div className="flex items-center gap-2 text-natural-clay font-mono text-[10px] uppercase font-bold tracking-wider">
              <Sparkles className="w-4 h-4 text-natural-clay" />
              Bilateral Relocation Safety Hub
            </div>
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-natural-heading font-serif italic leading-tight">
              Bridging Exchange Student Relocation & Verified Mentoring Safely
            </h2>
            <p className="text-xs md:text-sm text-natural-sage font-sans leading-relaxed">
              Find host homes, tutoring courses, and local peer meetups. Connect transferring students for flight luggage/transit escrows safely. Mentors pay registration subscription upkeep while students maintain completely free full-spectrum boards.
            </p>
          </div>

          <div className="bg-natural-muted p-4.5 rounded-2xl border border-natural-border shrink-0 text-xs font-sans max-w-xs space-y-2 select-none shadow-[inset_0_1px_2px_rgba(0,0,0,0.01)]">
            <div className="flex items-center gap-1.5 text-natural-heading font-serif font-bold italic">
              <Database className="w-4 h-4 text-natural-clay" />
              <span>Platform Integrity Status</span>
            </div>
            <div className="space-y-1 text-natural-sage text-[10px]">
              <div>• Free Posting: <span className="text-natural-clover font-bold font-sans">Students ONLY (100% Free)</span></div>
              <div>• Message Initiate: <span className="text-natural-clay font-bold font-sans">Students & Premium Mentors</span></div>
              <div>• Credentials checks: <span className="text-natural-bronze font-bold font-sans">Verified shield activated</span></div>
            </div>
          </div>
        </section>

        {/* SECTION 1: THE ONLY INTENTIONAL SEARCH BROWSER INSTANCE */}
        <IntentSearch
          currentUser={currentUser}
          onSelectCategoryFilter={(cat) => {
            setActiveBoardFilter(cat);
            const el = document.getElementById('offers-and-requests-board');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onPostHelpRequired={handleIntentAssistedPost}
        />

        {/* SECTION 2: REQUESTS & OFFERS BOARD */}
        <Board
          posts={posts}
          currentUser={currentUser}
          onAddPost={handleAddPost}
          onInitiateContact={handleInitiateContact}
          onOpenEscrow={handleOpenEscrow}
          onUpgradeMentor={handleSubscriptionSuccess}
          onVerifyMentor={handleVerifySuccess}
          activeFilter={activeBoardFilter}
          setActiveFilter={setActiveBoardFilter}
        />

        {/* SECTION 3: BENTO COLUMNS (MESSAGING & PAYMENT SANDBOXES) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          
          {/* Messages line */}
          <div className="md:col-span-1 h-full font-sans">
            <div className="mb-2 uppercase text-[9px] font-bold text-natural-sand font-mono tracking-wider">
              ✦ Cryptographic Communication Channels
            </div>
            <Messaging
              messages={messages}
              currentUser={currentUser}
              activeContactId={activeContactId}
              activeContactName={activeContactName}
              onSendMessage={handleSendMessage}
              onResetContact={() => {
                setActiveContactId(null);
                setActiveContactName(null);
              }}
            />
          </div>

          {/* Secure Billing checks */}
          <div className="md:col-span-1 h-full">
            <div className="mb-2 uppercase text-[9px] font-bold text-natural-sand font-mono tracking-wider">
              ✦ Custodial Protection Checkout Gateway
            </div>
            <BillingGateway
              currentUser={currentUser}
              onSubscriptionSuccess={handleSubscriptionSuccess}
              escrowTargetPost={activeEscrowPost}
              onClearEscrowTarget={() => setActiveEscrowPost(null)}
            />
          </div>

        </div>

        {/* Educational Research Dataset Guide info bar footer */}
        <footer className="bg-natural-muted p-5 rounded-3xl border border-natural-border text-center space-y-2">
          <div className="text-[11px] text-natural-sage font-serif italic flex items-center justify-center gap-1.5 flex-wrap">
            <Info className="w-3.5 h-3.5 text-natural-clay" />
            <span>THE ONLY INTENTIONAL SEARCH BROWSER : Secure database indexes parsed for active relocations in California, Munich, Toronto & London</span>
          </div>
          <p className="text-[10px] text-natural-sand max-w-2xl mx-auto leading-normal font-sans">
            By exchanging character matrix streams, we reduce corporate exposure to private exchange communications. Direct payment gateway holds are secured inside sandbox escrow containers strictly for peer verification.
          </p>
        </footer>

      </main>
    </div>
  );
}
