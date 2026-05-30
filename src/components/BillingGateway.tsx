import React from 'react';
import { Post, User } from '../types';
import { CreditCard, DollarSign, ShieldCheck, Sparkles, Receipt, HelpCircle, CheckCircle } from 'lucide-react';

interface BillingGatewayProps {
  currentUser: User;
  onSubscriptionSuccess: () => void;
  escrowTargetPost: Post | null;
  onClearEscrowTarget: () => void;
}

export const BillingGateway: React.FC<BillingGatewayProps> = ({
  currentUser,
  onSubscriptionSuccess,
  escrowTargetPost,
  onClearEscrowTarget
}) => {
  // Billing mode: 'mentor_sub' or 'hold_deposit'
  const [activePlan, setActivePlan] = React.useState<'standard' | 'unlimited'>('unlimited');
  const [cardNumber, setCardNumber] = React.useState('4000 1234 5678 9010');
  const [cardExpiry, setCardExpiry] = React.useState('12/28');
  const [cardCVC, setCardCVC] = React.useState('387');
  const [cardName, setCardName] = React.useState(currentUser.name);
  const [isLoading, setIsLoading] = React.useState(false);
  
  // Receipts output log state
  const [receipt, setReceipt] = React.useState<{
    success: boolean;
    receiptNumber: string;
    amountPaid?: number;
    escrowHoldId?: string;
    timestamp: string;
    securedBy: string;
    message: string;
  } | null>(null);

  const handleChargeSubscription = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setReceipt(null);
    try {
      const response = await fetch('/api/charge-subscription', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: currentUser.email,
          role: currentUser.role,
          cardNum: cardNumber,
          tier: activePlan
        })
      });
      if (response.ok) {
        const data = await response.json();
        setReceipt({
          success: data.success,
          receiptNumber: data.transactionId,
          amountPaid: data.amountPaid,
          timestamp: new Date().toISOString(),
          securedBy: 'The Only Intentional Cryptographic Engine',
          message: `Subscription successfully processed for mentor ${currentUser.name}! Direct messaging and publishing capabilities unlocked.`
        });
        onSubscriptionSuccess();
      }
    } catch (err) {
      console.error("Sub upgrade failed", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEscrowHold = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!escrowTargetPost) return;
    setIsLoading(true);
    setReceipt(null);
    try {
      const response = await fetch('/api/escrow-deposit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: currentUser.name,
          postTitle: escrowTargetPost.title,
          amount: escrowTargetPost.depositAmount || 100,
          cardNum: cardNumber
        })
      });
      if (response.ok) {
        const data = await response.json();
        setReceipt({
          success: data.success,
          receiptNumber: data.receiptNumber,
          escrowHoldId: data.escrowHoldId,
          timestamp: data.timestamp,
          securedBy: data.securedBy,
          message: data.message
        });
      }
    } catch (err) {
      console.error("Escrow setup failed", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id="payment-gateway-workspace" className="bg-white border border-natural-border rounded-3xl p-6 shadow-sm space-y-6">
      
      {/* Dynamic Workspace Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-natural-border pb-5 gap-4">
        <div>
          <h2 className="text-xl font-bold text-natural-heading font-serif italic flex items-center gap-2">
            Escrow & Subscription Gateway
          </h2>
          <p className="text-xs text-natural-sage">
            Secure billing interface handling mentor support subscriptions and student transfer protection deposits
          </p>
        </div>
        <div className="p-2.5 bg-natural-muted rounded-xl border border-natural-border shrink-0">
          <CreditCard className="w-5 h-5 text-natural-clay" />
        </div>
      </div>

      {/* RENDER DYNAMIC CHOICE BASED ON STATUS */}
      {escrowTargetPost ? (
        
        /* 1: ESCROW HOLD DEPOSIT INTERFACE FOR STUDENTS/ROOMMATES */
        <div className="space-y-4">
          <div className="bg-[#fffdf9] text-natural-dark border border-natural-apricot rounded-2xl p-4 flex gap-3 text-xs leading-relaxed">
            <ShieldCheck className="w-5 h-5 text-natural-bronze shrink-0 mt-0.5" />
            <div>
              <strong className="block text-natural-heading font-serif italic mb-0.5">Custodial Escrow Activation Required</strong>
              This student transfer/housing post holds a deposit condition of{' '}
              <strong className="text-natural-heading">${escrowTargetPost.depositAmount}</strong>. Processing this hold secures 
              the transportation assistance or room booking securely. Renters cannot withdraw these funds without mutual peer clearance.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left Col: Target summary Details */}
            <div className="bg-white p-5 rounded-2xl border border-natural-border space-y-3">
              <span className="text-[9px] font-mono font-bold text-natural-sand uppercase tracking-wider block">
                Target Hold Reference
              </span>
              <h3 className="text-sm font-bold text-natural-heading font-serif italic leading-tight">
                {escrowTargetPost.title}
              </h3>
              <p className="text-xs text-natural-dark">
                Posted by: <strong className="text-natural-heading">{escrowTargetPost.userName}</strong> ({escrowTargetPost.userRole})
              </p>

              <div className="pt-3 border-t border-natural-border grid grid-cols-2 gap-2 text-xs font-mono">
                <div>
                  <span className="text-natural-sand text-[10px] uppercase font-bold tracking-wider">ESCROW AMOUNT:</span>
                  <div className="text-lg font-serif font-black text-natural-clover italic mt-1">
                    ${escrowTargetPost.depositAmount}
                  </div>
                </div>
                <div>
                  <span className="text-natural-sand text-[10px] uppercase font-bold tracking-wider font-mono">PROTECTION REGION:</span>
                  <div className="text-xs font-bold text-natural-clay mt-2">
                    Berkeley/Frankfurt Ledger
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={onClearEscrowTarget}
                  className="text-xs text-natural-clay hover:text-natural-heading transition-colors font-serif italic cursor-pointer font-bold"
                >
                  ← Select alternate listing
                </button>
              </div>
            </div>

            {/* Right Col: Interactive checkout credit details card */}
            <form onSubmit={handleEscrowHold} className="bg-natural-muted/55 p-5 rounded-3xl border border-natural-border space-y-4 shadow-sm">
              <h4 className="text-xs font-bold text-natural-heading font-serif italic uppercase flex items-center gap-1.5">
                Secure Platform Credit Sandbox
              </h4>

              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] text-natural-sage font-mono uppercase mb-1">Card Holder Name</label>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    required
                    className="w-full bg-white text-xs text-natural-heading border border-natural-border rounded-xl px-3 py-1.5 outline-none focus:border-natural-clover"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-natural-sage font-mono uppercase mb-1">Card Number</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    required
                    className="w-full bg-white text-xs font-mono text-natural-heading border border-natural-border rounded-xl px-3 py-1.5 outline-none focus:border-natural-clover"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] text-natural-sage font-mono uppercase mb-1">Expiry</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      required
                      placeholder="MM/YY"
                      className="w-full bg-white text-xs font-mono text-natural-heading border border-natural-border rounded-xl px-3 py-1.5 outline-none focus:border-natural-clover"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-natural-sage font-mono uppercase mb-1">CVC</label>
                    <input
                      type="password"
                      value={cardCVC}
                      onChange={(e) => setCardCVC(e.target.value)}
                      required
                      placeholder="123"
                      className="w-full bg-white text-xs font-mono text-natural-heading border border-natural-border rounded-xl px-3 py-1.5 outline-none focus:border-natural-clover"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-natural-clover hover:bg-natural-sage text-white font-serif text-xs py-2.5 rounded-xl font-bold transition-all shadow-sm active:scale-95 disabled:bg-natural-border shrink-0 cursor-pointer"
              >
                {isLoading ? 'Processing protecting escrow...' : `Deposit $${escrowTargetPost.depositAmount} Hold Lock`}
              </button>
            </form>

          </div>
        </div>

      ) : (
        
        /* 2: MENTOR DIRECT SUBSCRIPTION PLAN SCREEN */
        <div className="space-y-4">
          <div className="bg-natural-muted/60 text-natural-dark border border-natural-border rounded-2xl p-4 flex gap-3 text-xs leading-relaxed">
            <Sparkles className="w-5 h-5 text-natural-clay shrink-0 mt-0.5" />
            <div>
              <strong className="block text-natural-heading font-serif italic mb-0.5">Mentor Subscriptions Maintain Security Standards</strong>
              Mentors provide vital integration help. To safeguard international students from predatory behavior, mentors contribute a subscription towards the platform verification checking database, while students enjoy 
              <span className="text-natural-clover font-bold"> permanently free </span> access.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left Col: Mentor Plans option selectors */}
            <div className="space-y-3.5">
              <span className="text-[10px] font-mono font-bold text-natural-sand uppercase tracking-wider block">
                Choose Subscription Plan
              </span>

              {/* standard plan */}
              <button
                type="button"
                onClick={() => setActivePlan('standard')}
                className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  activePlan === 'standard'
                    ? 'bg-white border-2 border-natural-clay shadow-sm'
                    : 'bg-white border border-natural-border hover:border-natural-sage'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-xs font-mono font-bold text-natural-heading">STANDARD MONTHLY PLAN</span>
                  <span className="text-sm font-black text-natural-clay font-mono">$14.99/mo</span>
                </div>
                <p className="text-[11px] text-natural-sage">
                  Unlocks direct posting in request boards plus 15 direct contacts of newly arrived exchange students daily.
                </p>
              </button>

              {/* unlimited plan */}
              <button
                type="button"
                onClick={() => setActivePlan('unlimited')}
                className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer ${
                  activePlan === 'unlimited'
                    ? 'bg-white border-2 border-natural-clover shadow-md'
                    : 'bg-white border border-natural-border hover:border-natural-sage'
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-mono font-bold text-natural-clover flex items-center gap-1">
                    ★ UNLIMITED PRO GUIDE PLAN
                  </span>
                  <span className="text-sm font-black text-natural-clover font-mono">$39.99/mo</span>
                </div>
                <p className="text-[11px] text-natural-sage font-sans">
                  Unlimited exchange dialogue initiates, premium guide rankings, direct visibility tags, and permanent verified credential submissions.
                </p>
              </button>
            </div>

            {/* Right Card checkout */}
            <form onSubmit={handleChargeSubscription} className="bg-natural-muted/55 p-5 rounded-3xl border border-natural-border space-y-4 shadow-sm">
              <h4 className="text-xs font-bold text-natural-heading font-serif italic uppercase">
                Secure Platform Billing Sandbox
              </h4>

              <div className="space-y-3">
                <div className="text-xs flex justify-between text-natural-sage font-mono pb-1 border-b border-natural-border mb-2">
                  <span>Upgrade active profile:</span>
                  <strong className="text-natural-heading font-sans font-bold">{currentUser.name}</strong>
                </div>

                <div>
                  <label className="block text-[10px] text-natural-sage font-mono uppercase mb-1">Card Holder Name</label>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    required
                    className="w-full bg-white text-xs text-natural-heading border border-natural-border rounded-xl px-3 py-1.5 outline-none focus:border-natural-clover"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-natural-sage font-mono uppercase mb-1">Simulated Card No.</label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    required
                    className="w-full bg-white text-xs font-mono text-natural-heading border border-natural-border rounded-xl px-3 py-1.5 outline-none focus:border-natural-clover"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] text-natural-sage font-mono uppercase mb-1">Expiry</label>
                    <input
                      type="text"
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      required
                      placeholder="MM/YY"
                      className="w-full bg-white text-xs font-mono text-natural-heading border border-natural-border rounded-xl px-3 py-1.5 outline-none focus:border-natural-clover"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] text-natural-sage font-mono uppercase mb-1">CVC</label>
                    <input
                      type="password"
                      value={cardCVC}
                      onChange={(e) => setCardCVC(e.target.value)}
                      required
                      placeholder="387"
                      className="w-full bg-white text-xs font-mono text-natural-heading border border-natural-border rounded-xl px-3 py-1.5 outline-none focus:border-natural-clover"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-natural-clover hover:bg-natural-sage text-white font-serif text-xs py-2.5 rounded-xl font-bold transition-all shadow-sm active:scale-95 disabled:bg-natural-border cursor-pointer"
              >
                {isLoading ? 'Processing upgrade...' : `Authorize Upgrade Plan - $${activePlan === 'unlimited' ? '39.99' : '14.99'}`}
              </button>
            </form>

          </div>
        </div>
      )}

      {/* RENDER TRANSACTION RECEIPT RESULT */}
      {receipt && (
        <div className="bg-[#fffdf9] border border-natural-apricot rounded-2xl p-5 mt-4 text-natural-dark animate-in fade-in duration-300">
          <div className="flex items-center gap-2 text-natural-bronze font-serif italic text-sm mb-3">
            <CheckCircle className="w-5 h-5 text-natural-bronze animate-pulse" />
            Transaction Completed Successfully
          </div>
          <div className="space-y-2 text-xs leading-relaxed">
            <p className="text-natural-dark font-sans font-medium">{receipt.message}</p>
            
            <div className="p-3 bg-white rounded-xl border border-natural-border/60 font-mono text-[11px] space-y-1 text-natural-sage shadow-[inset_0_1px_2px_rgba(0,0,0,0.01)]">
              <div className="flex justify-between">
                <span>RECEIPT REF:</span>
                <strong className="text-natural-heading select-all font-sans">{receipt.receiptNumber}</strong>
              </div>
              {receipt.escrowHoldId && (
                <div className="flex justify-between text-natural-clay">
                  <span>ESCROW LEDGER ID:</span>
                  <strong className="font-sans">{receipt.escrowHoldId}</strong>
                </div>
              )}
              {receipt.amountPaid && (
                <div className="flex justify-between text-natural-clover">
                  <span>CHARGED AMOUNT:</span>
                  <strong className="font-sans">${receipt.amountPaid}</strong>
                </div>
              )}
              <div className="flex justify-between">
                <span>GATEWAY SYSTEM:</span>
                <strong className="text-natural-heading font-sans">{receipt.securedBy}</strong>
              </div>
              <div className="flex justify-between text-[10px]">
                <span>TIMESTAMP STATUS:</span>
                <span>{new Date(receipt.timestamp).toLocaleString()}</span>
              </div>
            </div>
            
            <div className="pt-2 flex justify-between font-serif italic text-[11px]">
              <button
                type="button"
                onClick={() => setReceipt(null)}
                className="text-[10px] text-natural-sage hover:text-natural-heading cursor-pointer font-bold"
              >
                Dismiss receipt logs
              </button>
              {escrowTargetPost && (
                <button
                  type="button"
                  onClick={() => {
                    setReceipt(null);
                    onClearEscrowTarget();
                  }}
                  className="bg-natural-muted text-natural-clay px-3.5 py-1 rounded-xl text-[10px] border border-natural-border active:scale-95 cursor-pointer font-bold"
                >
                  Return to Board
                </button>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

