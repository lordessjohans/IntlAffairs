import React from 'react';
import { Search, Database, Fingerprint, Shield, Sparkles, Binary, Compass, ArrowRight } from 'lucide-react';
import { IntentMatch, User } from '../types';

interface IntentSearchProps {
  currentUser: User;
  onSelectCategoryFilter: (categoryStr: string) => void;
  onPostHelpRequired: (titleStr: string, locationStr: string, textStr: string) => void;
}

export const IntentSearch: React.FC<IntentSearchProps> = ({
  currentUser,
  onSelectCategoryFilter,
  onPostHelpRequired
}) => {
  const [intentInput, setIntentInput] = React.useState(
    currentUser.role === 'student'
      ? `I am transferring from Tokyo to California next semester. I need airport pickups for heavy cargo, a shared host room, and a localized math tutor.`
      : `I am a verified academic guide willing to host local language meetups and assist newly arrived exchange students with visa paperwork.`
  );
  
  const [isLoading, setIsLoading] = React.useState(false);
  const [result, setResult] = React.useState<IntentMatch | null>(null);
  const [activeTab, setActiveTab] = React.useState<'overview' | 'datasets' | 'cipher'>('overview');
  const [selectedCipherChar, setSelectedCipherChar] = React.useState<string | null>(null);

  // Suggested quick prompts aligned with different exchange student intents
  const suggestionPrompts = [
    {
      title: "Relocating and needing luggage help",
      text: "Transferring from Delhi to Waterloo, Canada. Need heavy lifting support for four pieces of airport luggage plus initial accommodation setup help."
    },
    {
      title: "Looking for host family housing",
      text: "International exchange student seek private guest studio or house sharing in Munich Germany. Ready to put escrow deposit for safety."
    },
    {
      title: "Mentor wishing to tutor standard courses",
      text: "Academic guide offering German language integration and essay writing tutoring for foreign students."
    }
  ];

  const handleSearch = async (queryText: string) => {
    setIsLoading(true);
    setResult(null);
    try {
      const response = await fetch('/api/intent-search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ intent: queryText, role: currentUser.role })
      });
      if (response.ok) {
        const data = await response.json();
        setResult(data);
      } else {
        console.error("Endpoint responded with non-200");
      }
    } catch (e) {
      console.error("Failed to query intent search API", e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="intent-search-engine" className="bg-white border border-natural-border rounded-3xl p-6 shadow-sm relative overflow-hidden">
      
      {/* Decorative top background curve (natural style) */}
      <div className="absolute right-0 top-0 w-80 h-80 bg-natural-cream/30 rounded-full blur-3xl pointer-events-none"></div>
      
      {/* Segment Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-natural-border pb-5 mb-6 gap-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 bg-[#f5f5ee] text-natural-clover border border-natural-border rounded-2xl">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-natural-heading flex items-center gap-2 font-serif italic">
              Intent Interpretation Portal
            </h2>
            <p className="text-xs text-natural-sage">
              Parses the deep context of your words into secure character representation assets
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 self-start md:self-auto bg-natural-muted px-3 py-1 rounded-full border border-natural-border">
          <span className="w-2 h-2 rounded-full bg-natural-clover"></span>
          <span className="text-[10px] font-mono text-natural-sage uppercase tracking-widest font-bold">
            Fully Proprietary Status
          </span>
        </div>
      </div>

      {/* Description of Intent uniqueness */}
      <div className="bg-natural-muted rounded-2xl border border-natural-border p-5 mb-6 leading-relaxed">
        <h4 className="text-xs font-bold text-natural-clay flex items-center gap-1.5 mb-2 font-serif italic">
          <Fingerprint className="w-4 h-4 text-natural-clay" /> Core Unique Policy (Characters over Words)
        </h4>
        <p className="text-xs text-natural-dark">
          To maintain our unique market status, all interface lookups inside <strong className="font-serif italic text-natural-heading">The Only Intentional Search Browser</strong> translate requests directly into character-dense ciphers instead of readable public text. Below, query what you need and watch the engine identify 
          <span className="text-natural-clover font-bold"> real-world research datasets</span> to facilitate housing deposits, tutor qualifications, and safer moving.
        </p>
      </div>

      {/* Main Form query box */}
      <div className="space-y-4">
        <div>
          <label htmlFor="user-intent-input" className="block text-[10px] font-bold text-natural-sage uppercase tracking-wider mb-2 font-mono">
            Describe Your Intent in Natural Language:
          </label>
          <div className="relative">
            <textarea
              id="user-intent-input"
              rows={4}
              value={intentInput}
              onChange={(e) => setIntentInput(e.target.value)}
              placeholder="e.g. I am transferring next month and require temporary room assistance or local tutoring advice..."
              className="w-full bg-natural-muted text-xs text-natural-dark border border-natural-border rounded-2xl px-4 py-3.5 pr-12 focus:outline-none focus:border-natural-clover focus:ring-1 focus:ring-natural-clover transition-colors leading-relaxed placeholder:text-natural-sand"
            />
            <button
              id="trigger-intent-evaluation"
              disabled={isLoading || !intentInput.trim()}
              onClick={() => handleSearch(intentInput)}
              className="absolute right-3.5 bottom-3.5 bg-natural-clover hover:bg-natural-clover/90 disabled:bg-natural-sand disabled:text-white text-white p-2.5 px-4 rounded-xl transition-all shadow-md font-bold flex items-center justify-center gap-1.5 disabled:cursor-not-allowed group text-xs text-nowrap"
            >
              <Search className="w-3.5 h-3.5 text-white" />
              <span className="font-mono uppercase tracking-wider text-[10px]">Resolve Intent</span>
            </button>
          </div>
        </div>

        {/* Suggestion Bubbles */}
        <div>
          <span className="text-[10px] font-bold text-natural-sage uppercase tracking-wider block mb-1.5 font-mono">
            Or select a sample exchange scenario:
          </span>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {suggestionPrompts.map((s, index) => (
              <button
                key={index}
                onClick={() => {
                  setIntentInput(s.text);
                  handleSearch(s.text);
                }}
                className="bg-natural-muted hover:bg-white border border-natural-border hover:border-natural-clay text-left p-3 rounded-xl text-[10px] text-natural-dark transition-all cursor-pointer hover:shadow-sm"
              >
                <div className="font-bold text-natural-heading font-serif flex items-center gap-1 mb-1 italic">
                  <span className="w-1.5 h-1.5 rounded-full bg-natural-clay"></span>
                  {s.title}
                </div>
                <p className="line-clamp-2 text-natural-sage leading-relaxed">{s.text}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Loading State animation */}
      {isLoading && (
        <div className="mt-8 border border-natural-border bg-natural-muted rounded-2xl p-8 flex flex-col items-center justify-center text-center space-y-4">
          <div className="relative">
            <div className="w-12 h-12 rounded-full border-4 border-natural-apricot/30 border-t-natural-clover animate-spin"></div>
            <Binary className="w-5 h-5 text-natural-clover absolute inset-0 m-auto animate-pulse" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-natural-heading font-serif italic animate-pulse">
              [CONVERTING WORDS TO PROPRIETARY SECURE CHARACTER MATRIX]
            </h4>
            <p className="text-xs text-natural-sage mt-1 max-w-md">
              The Only Intentional Browser is executing server-side Gemini token parsing, mapping relocation parameters & exploring open research datasets.
            </p>
          </div>
        </div>
      )}

      {/* Results panel */}
      {result && (
        <div className="mt-6 border border-natural-border bg-natural-muted/20 rounded-2xl overflow-hidden animate-in fade-in duration-300">
          
          {/* Output Menu Bar tabs with natural styles */}
          <div className="bg-natural-muted border-b border-natural-border flex text-xs font-mono">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-5 py-3 border-b-2 font-bold flex items-center gap-1.5 transition-colors ${
                activeTab === 'overview'
                  ? 'border-natural-clover text-natural-clover bg-white'
                  : 'border-transparent text-natural-sage hover:text-natural-heading'
              }`}
            >
              <Compass className="w-3.5 h-3.5" /> Intent Breakdown
            </button>
            <button
              onClick={() => setActiveTab('datasets')}
              className={`px-5 py-3 border-b-2 font-bold flex items-center gap-1.5 transition-colors ${
                activeTab === 'datasets'
                  ? 'border-natural-clay text-natural-clay bg-white'
                  : 'border-transparent text-natural-sage hover:text-natural-heading'
              }`}
            >
              <Database className="w-3.5 h-3.5" /> Factual Research Datasets ({result.factualDatasets.length})
            </button>
            <button
              onClick={() => setActiveTab('cipher')}
              className={`px-5 py-3 border-b-2 font-bold flex items-center gap-1.5 transition-colors ${
                activeTab === 'cipher'
                  ? 'border-natural-sage text-natural-sage bg-white'
                  : 'border-transparent text-natural-sage hover:text-natural-heading'
              }`}
            >
              <Shield className="w-3.5 h-3.5" /> Cryptographic Representation
            </button>
          </div>

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="p-6 space-y-5 bg-white">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-natural-muted p-4 rounded-xl border border-natural-border">
                  <span className="text-[10px] font-bold text-natural-clover font-mono tracking-wider block mb-1">
                    INTERPRETED DESTINATION FOCUS
                  </span>
                  <div className="text-sm font-bold text-natural-heading mt-1 font-serif italic">
                    {result.targetLocation || "Global Network Match"}
                  </div>
                  <div className="text-xs text-natural-sage mt-2">
                    Detected Domain interest: <span className="text-natural-clay font-bold uppercase font-mono">{result.category}</span>
                  </div>
                </div>

                <div className="bg-natural-muted p-4 rounded-xl border border-natural-border">
                  <span className="text-[10px] font-bold text-natural-sage font-mono tracking-wider block mb-1">
                    UNIQUE ENCRYPTION HEX TOKEN
                  </span>
                  <div className="text-xs font-mono font-bold text-natural-clover mt-1 select-all bg-natural-cream/30 px-2 py-1 rounded inline-block border border-natural-apricot">
                    {result.symbolicCode}
                  </div>
                  <div className="text-[10px] text-natural-sage mt-2">
                    Characters replace plain readable messages in network transit for security.
                  </div>
                </div>
              </div>

              {/* Recommendations */}
              <div>
                <h4 className="text-xs font-bold text-natural-heading uppercase tracking-wider mb-2 font-mono">
                  Smart Actions & Recommendations:
                </h4>
                <ul className="space-y-2">
                  {result.smartRecommendations.map((rec, i) => (
                    <li key={i} className="flex gap-2.5 items-start text-xs text-natural-dark">
                      <span className="text-natural-clay font-mono font-bold">[{i+1}]</span>
                      <p className="leading-relaxed">{rec}</p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Handlers linking search and board */}
              <div className="pt-3 border-t border-natural-border flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onSelectCategoryFilter(result.category)}
                  className="bg-natural-muted hover:bg-natural-border hover:shadow-sm border border-natural-border text-natural-clover text-xs px-4 py-2.5 rounded-xl transition-all font-mono font-bold flex items-center gap-1.5"
                >
                  Filter Board: {result.category.toUpperCase()} Offers <ArrowRight className="w-3.5 h-3.5 text-natural-clover" />
                </button>

                {currentUser.role === 'student' && (
                  <button
                    type="button"
                    onClick={() => {
                      onSelectCategoryFilter('moving_help');
                      onPostHelpRequired(
                        `Transferee: Assistant required for ${result.targetLocation}`,
                        result.targetLocation,
                        `Need assistance with luggage and housing escrow connection for intent: ${result.analyzedIntent}`
                      );
                    }}
                    className="bg-natural-clay hover:bg-natural-clay/90 text-white text-xs px-4 py-2.5 rounded-xl transition-all font-bold shadow-sm"
                  >
                    Post Assist request directly with this Intent
                  </button>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: DATASETS */}
          {activeTab === 'datasets' && (
            <div className="p-6 bg-white">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xs font-bold text-natural-heading uppercase tracking-wider font-mono">
                  Factual Datasets Available For Further Academic & Social Research:
                </h3>
              </div>
              <div className="space-y-4">
                {result.factualDatasets && result.factualDatasets.length > 0 ? (
                  result.factualDatasets.map((ds, idx) => (
                    <div key={idx} className="bg-[#fcfcfa] border border-natural-border rounded-2xl p-4.5 hover:border-natural-clay hover:shadow-sm transition-all">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                        <span className="text-xs font-bold font-serif text-natural-clover flex items-center gap-1 italic">
                          <Database className="w-3 h-3 text-natural-clover" />
                          {ds.name}
                        </span>
                        <div className="flex gap-1.5">
                          <span className="text-[9px] font-mono font-bold bg-natural-muted text-natural-sage px-1.5 py-0.5 rounded border border-natural-border">
                            Provider: {ds.provider}
                          </span>
                          <span className="text-[9px] font-mono font-bold bg-natural-cream text-natural-clay px-1.5 py-0.5 rounded">
                            {ds.type}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-natural-dark leading-relaxed">
                        {ds.description}
                      </p>
                      <div className="mt-2.5 pt-2 border-t border-natural-border/50 text-[10px] text-natural-sand font-mono">
                        Dataset Reference Endpoint: <span className="text-natural-sage select-all">{ds.urlDescription}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-natural-sage font-mono text-center py-4">No datasets parsed for this search term.</p>
                )}
              </div>
              <div className="mt-4 bg-natural-muted p-4 rounded-xl border border-natural-border text-[11px] text-natural-sage leading-relaxed">
                <strong>Why Datasets?</strong> "The Only Intentional Search Browser" crawls educational integration and visa mobility vectors so newly transferring students get real-world proof about housing costs, school integrations, and flight baggage assist ratios rather than simple unsifted text block forum answers.
              </div>
            </div>
          )}

          {/* TAB 3: CIPHER MATRIX */}
          {activeTab === 'cipher' && (
            <div className="p-6 space-y-4 bg-white">
              <div className="bg-natural-muted p-5 rounded-2xl border border-natural-border text-center">
                <span className="text-[10px] font-mono font-bold text-natural-sage uppercase tracking-widest block mb-1">
                  CURRENT ENCRYPTED INTENT STATE REPRESENTATION
                </span>
                <p className="text-xs text-natural-dark max-w-lg mx-auto leading-relaxed mb-4">
                  These unique character indicators are exchanged with peer users. Interacting with characters preserves proprietary transfer parameters securely with higher fidelity than written statements!
                </p>

                {/* Character Matrix Visual representation Grid with theme colors */}
                <div className="grid grid-cols-1 gap-2 max-w-sm mx-auto font-mono text-sm bg-white p-4 rounded-2xl border border-natural-border">
                  {result.characterMatrix.map((rowText, rowIndex) => (
                    <div key={rowIndex} className="flex justify-center gap-1.5">
                      {rowText.split(' ').map((char, charIdx) => (
                        <button
                          key={charIdx}
                          onClick={() => setSelectedCipherChar(`${rowIndex}-${charIdx}:${char}`)}
                          className="bg-natural-muted hover:bg-natural-cream text-natural-clover hover:text-natural-clay border border-natural-border hover:border-natural-apricot px-2 py-1 rounded transition-all text-xs font-bold cursor-pointer"
                        >
                          {char}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>

                {selectedCipherChar && (
                  <div className="mt-3.5 text-xs text-natural-sage font-mono bg-white p-2.5 rounded-lg border border-natural-border max-w-xs mx-auto">
                    Inspect Token: <span className="text-natural-clay font-bold font-mono">{selectedCipherChar.split(':')[1]}</span>
                    <span className="block text-[10px] text-natural-sand mt-1">
                      Contains metadata concerning location context safety and deposit limits.
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>
      )}
    </section>
  );
};

