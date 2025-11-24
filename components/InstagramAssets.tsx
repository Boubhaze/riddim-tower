
import React from 'react';
import AsciiDisplay from './AsciiDisplay';

const InstagramAssets: React.FC<{ onClose: () => void }> = ({ onClose }) => {

  const downloadAsset = (id: string, filename: string, scale: number = 2) => {
      if (typeof window !== 'undefined' && window.html2canvas) {
          const element = document.getElementById(id);
          if(element) {
              window.html2canvas(element, { 
                  scale: scale, 
                  useCORS: true,
                  backgroundColor: null
              }).then((canvas: HTMLCanvasElement) => {
                  const link = document.createElement('a');
                  link.download = `RIDDIM_TOWER_${filename}.png`;
                  link.href = canvas.toDataURL('image/png');
                  link.click();
              });
          }
      } else {
          alert("Image generator not loaded. Please refresh.");
      }
  };

  const copyToClipboard = (text: string) => {
      navigator.clipboard.writeText(text).then(() => {
          alert("TEXT COPIED TO CLIPBOARD!");
      });
  };

  // --- HELPER: STATIC KNOB FOR ASSETS ---
  const StaticKnob: React.FC<{ label: string, value: number, size?: 'sm' | 'md' }> = ({ label, value, size = 'md' }) => {
      const pxSize = size === 'sm' ? 32 : 48;
      // 0 to 1 mapped to -135 to 135
      const angle = value * 270 - 135;
      return (
          <div className="flex flex-col items-center gap-2">
             <div style={{ width: pxSize, height: pxSize }} className="relative">
                <svg width={pxSize} height={pxSize} viewBox="0 0 100 100">
                     <circle cx="50" cy="50" r="48" fill="none" stroke="black" strokeWidth="1" />
                     <g transform={`rotate(${angle} 50 50)`}>
                        <circle cx="50" cy="50" r="46" fill="white" stroke="black" strokeWidth="1.5" />
                        <line x1="50" y1="50" x2="50" y2="10" stroke="black" strokeWidth="2" strokeLinecap="square" />
                     </g>
                </svg>
             </div>
             <span className="text-[9px] font-sans font-medium uppercase tracking-widest text-black">{label}</span>
          </div>
      )
  };

  // --- HELPER: STATIC FADER FOR CAROUSEL ---
  const StaticFader: React.FC<{ label: string, value: number, detail?: string }> = ({ label, value, detail }) => (
    <div className="flex flex-col items-center h-40 w-10 relative z-10 group">
        <div className="absolute top-0 bottom-8 w-[2px] bg-gray-200 left-1/2 -translate-x-1/2"></div>
        <div className="absolute top-0 bottom-8 w-[2px] bg-black left-1/2 -translate-x-1/2 origin-bottom" style={{ transform: `scaleY(${1-value})` }}></div>
        
        <div 
            className="absolute w-8 h-4 bg-white border-2 border-black flex items-center justify-center left-1/2 -translate-x-1/2 shadow-sm"
            style={{ bottom: `calc(${value * 70}% + 32px)` }}
        >
            <div className="w-4 h-[1px] bg-black"></div>
        </div>
        
        <div className="absolute bottom-0 w-full text-center">
            <div className="text-[10px] font-bold font-sans uppercase tracking-wider mb-1">{label}</div>
            {detail && <div className="text-[7px] font-mono text-gray-500 leading-tight whitespace-nowrap">{detail}</div>}
        </div>
    </div>
  );

  // Large ASCII Strings
  const ASCII_PREAMP_XL = `
 .---------------------------.
 |  5-WAY CROSSOVER CONTROL  |
 |---------------------------|
 |  SUB  BAS  MID  HIG  TOP  |
 |  .--. .--. .--. .--. .--. |
 |  |==| |  | |  | |  | |  | |
 |  |  | |==| |  | |  | |  | |
 |  |  | |  | |==| |==| |  | |
 |  |  | |  | |  | |  | |==| |
 |  '--' '--' '--' '--' '--' |
 |  [XX] [XX] [  ] [  ] [  ] |
 |                           |
 |  SIGNAL IN:  [|||||     ] |
 |  SIGNAL OUT: [|||||||   ] |
 '---------------------------'
  `;

  const ASCII_SIREN_XL = `
      .-----------------.
     /   NJ-DUB SIREN    /|
    +-----------------+ |
    |  [O]       [O]  | |
    |  PITCH     RATE | |
    |                 | |
    |   _      _      | |
    |  / \\    |_|     | |
    | (SQ )  (TR )    | |
    |                 | |
    |    [TRIGGER]    | |
    |      #####      | |
    +-----------------+ |
     |__________________|
  `;

  const ASCII_ECHO_XL = `
 .-----------------------------.
 |      TAPE DELAY UNIT        |
 |-----------------------------|
 |                             |
 |      / ~ ~ ~ ~ ~ ~ \\        |
 |     |  ( )     ( )  |       |
 |     |       @       |       |
 |      \\ ~ ~ ~ ~ ~ ~ /        |
 |                             |
 | [VU] :::::::                |
 |                             |
 | RATE   INTENS   VOL   BASS  |
 | (  )    (  )    (  )  (  )  |
 |  \\      /       |      |    |
 '-----------------------------'
  `;

    const ASCII_STACK_XL = `
  /======================\\
  || [TW]  [TW]  [TW]   ||
  || [MID] [MID] [MID]  ||
  ||====================||
  ||   _    _    _      ||
  ||  (_)  (_)  (_)     ||
  ||  / \\  / \\  / \\     ||
  || (___)(___)(___)    ||
  ||____________________||
  ||                    ||
  ||  |\\  |\\  |\\  |\\    ||
  ||  | \\ | \\ | \\ | \\   ||
  ||  | | | | | | | |   ||
  ||  | | | | | | | |   ||
  ||  |_| |_| |_| |_|   ||
  ||____________________||
  `;

  return (
    <div className="fixed inset-0 z-[100] bg-gray-900/95 backdrop-blur-sm overflow-y-auto overflow-x-hidden p-4 md:p-10 flex flex-col items-center gap-10">
      
      <div className="w-full max-w-[1200px] flex justify-between items-center text-white mb-4 sticky top-0 z-50 bg-gray-900/80 p-4 border-b border-gray-700">
        <div>
            <h2 className="font-mono text-xl font-bold">CREATIVE ASSETS GENERATOR</h2>
            <p className="text-xs font-mono text-gray-400">Stories (9:16) & Feed Posts (4:5)</p>
        </div>
        <button onClick={onClose} className="text-white hover:bg-white hover:text-black px-4 py-2 font-mono border border-white transition-colors">[CLOSE]</button>
      </div>

      <h3 className="text-white font-mono text-center border-b border-gray-700 w-full pb-2">STORIES (9:16)</h3>

      <div className="flex flex-wrap justify-center gap-16 pb-10 border-b border-gray-700 w-full">
        
        {/* --- ASSET 1: LAUNCH TEASER --- */}
        <div className="flex flex-col gap-4 items-center">
            <div id="asset-launch" className="w-[360px] h-[640px] bg-white text-black relative flex flex-col p-8 border-4 border-black shrink-0 overflow-hidden">
            <div className="absolute top-4 left-4 text-[10px] font-mono tracking-widest">RIDDIM_TOWER // V2.0</div>
            <div className="absolute top-4 right-4 text-[10px] font-mono tracking-widest">ONLINE</div>
            
            <div className="flex-1 flex flex-col justify-center items-center gap-8 z-10">
                <div className="scale-[0.6] pointer-events-none">
                    <AsciiDisplay />
                </div>
                <h1 className="text-6xl font-black tracking-tighter text-center leading-[0.85] font-sans uppercase">
                CONTROL<br/>THE<br/>SOUND
                </h1>
                <div className="h-1 w-20 bg-black"></div>
                <p className="font-mono text-xs text-center max-w-[200px] leading-relaxed">
                BROWSER-BASED PREAMP SIMULATOR.
                <br/>5-WAY CROSSOVER / KILL SWITCHES / DUB SIREN / SPACE ECHO.
                </p>
            </div>
            
            <div className="absolute bottom-0 left-0 w-full h-16 bg-black text-white flex items-center justify-center">
                <span className="font-bold tracking-widest text-sm font-sans">LINK IN BIO</span>
            </div>
            </div>
            <button onClick={() => downloadAsset('asset-launch', 'TEASER')} className="bg-white text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest hover:bg-gray-200">
                DOWNLOAD PNG
            </button>
        </div>

        {/* --- ASSET 2: OPERATOR GUIDE --- */}
        <div className="flex flex-col gap-4 items-center">
            <div id="asset-manual" className="w-[360px] h-[640px] bg-black text-white relative flex flex-col p-0 border-4 border-gray-200 shrink-0 overflow-hidden">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            
            <div className="p-8 relative z-10 h-full flex flex-col">
                <h2 className="text-4xl font-black mb-2 font-sans">OPERATOR<br/>MANUAL</h2>
                <div className="h-[2px] w-full bg-white mb-8"></div>

                <div className="space-y-5 font-mono">
                    <div className="flex items-start gap-3">
                        <div className="min-w-[30px] h-[30px] border border-white flex items-center justify-center text-xs font-bold bg-white text-black">LOAD</div>
                        <div>
                            <h3 className="font-bold text-sm">FILE LOADER</h3>
                            <p className="text-[9px] text-gray-400">IMPORT YOUR WAV/MP3 TRACKS.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="min-w-[30px] h-[30px] border border-white flex items-center justify-center text-xs font-bold bg-white text-black">1-5</div>
                        <div>
                            <h3 className="font-bold text-sm">PREAMP STRIP</h3>
                            <p className="text-[9px] text-gray-400">KILL SWITCHES & 5-WAY CROSSOVER.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="min-w-[30px] h-[30px] border border-white flex items-center justify-center text-xs font-bold bg-white text-black">6</div>
                        <div>
                            <h3 className="font-bold text-sm">DUB SIREN</h3>
                            <p className="text-[9px] text-gray-400">ANALOG OSCILLATOR WITH LFO.</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="min-w-[30px] h-[30px] border border-white flex items-center justify-center text-xs font-bold bg-white text-black">FX</div>
                        <div>
                            <h3 className="font-bold text-sm">TAPE ECHO</h3>
                            <p className="text-[9px] text-gray-400">FEEDBACK LOOPS & FILTERING.</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-3">
                        <div className="min-w-[30px] h-[30px] border border-white flex items-center justify-center text-xs font-bold bg-white text-black">EQ</div>
                        <div>
                            <h3 className="font-bold text-sm">10-BAND EQ</h3>
                            <p className="text-[9px] text-gray-400">FINE TUNE FREQUENCIES.</p>
                        </div>
                    </div>
                </div>

                <div className="mt-auto border border-white p-3 text-center">
                    <p className="text-[10px] font-mono uppercase tracking-widest mb-1">FULL CONTROL</p>
                    <p className="text-lg font-bold font-sans">START THE SESSION</p>
                </div>
            </div>
            </div>
            <button onClick={() => downloadAsset('asset-manual', 'MANUAL')} className="bg-white text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest hover:bg-gray-200">
                DOWNLOAD PNG
            </button>
        </div>

        {/* --- ASSET 3: QUOTE --- */}
        <div className="flex flex-col gap-4 items-center">
            <div id="asset-quote" className="w-[360px] h-[640px] bg-[#F4F4F4] text-black relative flex flex-col p-8 border-4 border-black shrink-0 overflow-hidden">
            {/* Reduced Circle size and pushed to top right */}
            <div className="absolute -top-16 -right-16 w-[200px] h-[200px] bg-black rounded-full"></div>
            
            {/* Increased top margin to avoid overlap */}
            <div className="mt-40 relative z-10">
                <h2 className="text-6xl font-black leading-[0.9] tracking-tighter mb-6 font-sans uppercase">
                    OPERATE<br/>THE<br/>PREAMP.
                </h2>
                <div className="w-20 h-2 bg-black"></div>
            </div>

            {/* Bars pushed to bottom to avoid text overlap */}
            <div className="mt-auto flex gap-3 items-end justify-start opacity-90 pb-8">
                <div className="w-4 h-24 bg-black"></div>
                <div className="w-4 h-40 bg-black"></div>
                <div className="w-4 h-16 bg-black"></div>
                <div className="w-4 h-32 bg-black"></div>
                <div className="w-4 h-20 bg-black"></div>
                <div className="w-4 h-48 bg-black"></div>
            </div>
            
            <div className="absolute bottom-6 right-6 text-right">
                <p className="font-mono text-xs font-bold tracking-widest">RIDDIM TOWER</p>
                <p className="font-mono text-[9px] text-gray-500">V2.0</p>
            </div>
            </div>
            <button onClick={() => downloadAsset('asset-quote', 'QUOTE')} className="bg-white text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest hover:bg-gray-200">
                DOWNLOAD PNG
            </button>
        </div>

        {/* --- ASSET 7: ASCII PREAMP XL --- */}
        <div className="flex flex-col gap-4 items-center">
            <div id="asset-ascii-preamp" className="w-[360px] h-[640px] bg-black text-white relative flex flex-col border-4 border-white shrink-0 p-6 items-center justify-center">
                <div className="absolute top-6 left-6 font-mono text-xs text-gray-500">VISUAL_DATA_01</div>
                <pre className="font-mono text-[14px] font-bold leading-[1.1] whitespace-pre text-white">
                    {ASCII_PREAMP_XL}
                </pre>
                <div className="absolute bottom-6 text-center">
                    <h3 className="font-sans font-bold text-2xl tracking-tight">PREAMP SIMULATOR</h3>
                    <p className="font-mono text-[10px] text-gray-400">FULL CONTROL</p>
                </div>
            </div>
            <button onClick={() => downloadAsset('asset-ascii-preamp', 'ASCII_PREAMP')} className="bg-white text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest hover:bg-gray-200">
                DOWNLOAD PNG
            </button>
        </div>

        {/* --- ASSET 8: ASCII SIREN XL --- */}
        <div className="flex flex-col gap-4 items-center">
            <div id="asset-ascii-siren" className="w-[360px] h-[640px] bg-[#F0F0F0] text-black relative flex flex-col border-4 border-black shrink-0 p-6 items-center justify-center">
                <div className="absolute top-6 right-6 font-mono text-xs text-gray-500">VISUAL_DATA_02</div>
                <pre className="font-mono text-[14px] font-bold leading-[1.1] whitespace-pre text-black">
                    {ASCII_SIREN_XL}
                </pre>
                 <div className="absolute bottom-6 text-center">
                    <h3 className="font-sans font-bold text-2xl tracking-tight">ANALOG SIREN</h3>
                    <p className="font-mono text-[10px] text-gray-600">OSCILLATOR MODULE</p>
                </div>
            </div>
            <button onClick={() => downloadAsset('asset-ascii-siren', 'ASCII_SIREN')} className="bg-white text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest hover:bg-gray-200">
                DOWNLOAD PNG
            </button>
        </div>

        {/* --- ASSET 9: ASCII ECHO XL --- */}
        <div className="flex flex-col gap-4 items-center">
            <div id="asset-ascii-echo" className="w-[360px] h-[640px] bg-black text-white relative flex flex-col border-4 border-white shrink-0 p-6 items-center justify-center">
                <div className="absolute top-6 left-6 font-mono text-xs text-gray-500">VISUAL_DATA_03</div>
                <pre className="font-mono text-[14px] font-bold leading-[1.1] whitespace-pre text-white">
                    {ASCII_ECHO_XL}
                </pre>
                 <div className="absolute bottom-6 text-center text-white">
                    <h3 className="font-sans font-bold text-2xl tracking-tight">TAPE DELAY</h3>
                    <p className="font-mono text-[10px] text-gray-400">ANALOG FX UNIT</p>
                </div>
            </div>
            <button onClick={() => downloadAsset('asset-ascii-echo', 'ASCII_ECHO')} className="bg-white text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest hover:bg-gray-200">
                DOWNLOAD PNG
            </button>
        </div>

        {/* --- ASSET 10: SIREN INTERFACE --- */}
        <div className="flex flex-col gap-4 items-center">
            <div id="asset-siren-schema" className="w-[360px] h-[640px] bg-white text-black relative flex flex-col border-4 border-black shrink-0 p-6 justify-center">
                <div className="h-10 border-b border-black flex items-center justify-between mb-8">
                    <h3 className="text-xs font-medium tracking-wide">ANALOG SIREN UNIT</h3>
                </div>
                <div className="flex flex-col gap-10">
                    <div className="flex justify-between items-start">
                        <StaticKnob label="PITCH" value={0.7} size="sm" />
                        <StaticKnob label="RATE" value={0.3} size="sm" />
                        <StaticKnob label="LEVEL" value={0.8} size="sm" />
                    </div>
                    <div className="flex border-t border-b border-gray-200 divide-x divide-gray-200">
                        <div className="flex-1 py-3 text-[9px] font-mono text-center uppercase bg-black text-white">DIGI</div>
                        <div className="flex-1 py-3 text-[9px] font-mono text-center uppercase text-gray-500">ALARM</div>
                    </div>
                    <div className="w-full h-16 border border-black bg-black text-white flex items-center justify-center">
                        <span className="font-sans font-bold text-xs tracking-widest">TRIGGER SIGNAL</span>
                    </div>
                </div>
                 <div className="absolute bottom-6 text-center w-full left-0">
                    <h3 className="font-sans font-bold text-xl tracking-tight">RIDDIM TOWER</h3>
                    <p className="font-mono text-[10px] text-gray-400">UNIT 02</p>
                </div>
            </div>
            <button onClick={() => downloadAsset('asset-siren-schema', 'SIREN_UI')} className="bg-white text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest hover:bg-gray-200">
                DOWNLOAD PNG
            </button>
        </div>

        {/* --- ASSET 11: DELAY INTERFACE --- */}
        <div className="flex flex-col gap-4 items-center">
            <div id="asset-delay-schema" className="w-[360px] h-[640px] bg-white text-black relative flex flex-col border-4 border-black shrink-0 p-6 justify-center">
                 <div className="h-10 border-b border-black flex items-center justify-between mb-8">
                    <h3 className="text-xs font-medium tracking-wide">ECHO UNIT (TAPE)</h3>
                </div>
                <div className="grid grid-cols-2 gap-x-8 gap-y-12">
                    <div className="col-span-2 flex justify-around border-b border-gray-100 pb-6">
                         <StaticKnob label="SEND M" value={0.4} size="sm" />
                         <StaticKnob label="SEND S" value={0.9} size="sm" />
                    </div>
                    <div className="flex justify-center"><StaticKnob label="TIME" value={0.3} size="md" /></div>
                    <div className="flex justify-center"><StaticKnob label="FDBK" value={0.6} size="md" /></div>
                     <div className="flex justify-center"><StaticKnob label="HPF" value={0.2} size="sm" /></div>
                    <div className="flex justify-center"><StaticKnob label="LPF" value={0.8} size="sm" /></div>
                </div>
                <div className="absolute bottom-6 text-center w-full left-0">
                    <h3 className="font-sans font-bold text-xl tracking-tight">RIDDIM TOWER</h3>
                    <p className="font-mono text-[10px] text-gray-400">UNIT 03</p>
                </div>
            </div>
            <button onClick={() => downloadAsset('asset-delay-schema', 'DELAY_UI')} className="bg-white text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest hover:bg-gray-200">
                DOWNLOAD PNG
            </button>
        </div>

      </div>

      <h3 className="text-white font-mono text-center border-b border-gray-700 w-full pb-2">SINGLE FEED POSTS (4:5)</h3>

      <div className="flex flex-wrap justify-center gap-16 pb-10 border-b border-gray-700 w-full">
        
        {/* --- POST 1: LAUNCH TEASER --- */}
        <div className="flex flex-col gap-4 items-center">
            <div id="asset-launch-post" className="w-[360px] h-[450px] bg-white text-black relative flex flex-col p-6 border-4 border-black shrink-0 overflow-hidden">
                <div className="flex justify-between items-center w-full border-b border-black pb-2 shrink-0">
                    <div className="text-[10px] font-mono tracking-widest">RIDDIM_TOWER // V2.0</div>
                    <div className="text-[10px] font-mono tracking-widest">ONLINE</div>
                </div>
                
                <div className="flex-1 flex flex-col justify-center items-center gap-4 z-10">
                    <div className="scale-[0.5] origin-center pointer-events-none -mb-4">
                        <AsciiDisplay />
                    </div>
                    <h1 className="text-5xl font-black tracking-tighter text-center leading-[0.85] font-sans uppercase">
                    CONTROL THE<br/>SOUNDSYSTEM
                    </h1>
                </div>
            </div>
            <button onClick={() => downloadAsset('asset-launch-post', 'TEASER_POST', 3)} className="bg-white text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest hover:bg-gray-200">
                DOWNLOAD PNG
            </button>
        </div>

        {/* --- POST 2: OPERATOR GUIDE --- */}
        <div className="flex flex-col gap-4 items-center">
            <div id="asset-manual-post" className="w-[360px] h-[450px] bg-black text-white relative flex flex-col p-0 border-4 border-gray-200 shrink-0 overflow-hidden">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                
                <div className="p-6 relative z-10 h-full flex flex-col">
                    <h2 className="text-3xl font-black mb-2 font-sans">OPERATOR<br/>MANUAL</h2>
                    <div className="h-[2px] w-full bg-white mb-4"></div>

                    <div className="space-y-3 font-mono">
                        <div className="flex items-center gap-3">
                            <div className="min-w-[24px] h-[24px] border border-white flex items-center justify-center text-[10px] font-bold bg-white text-black">1-5</div>
                            <h3 className="font-bold text-xs">PREAMP KILLS</h3>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="min-w-[24px] h-[24px] border border-white flex items-center justify-center text-[10px] font-bold bg-white text-black">6</div>
                            <h3 className="font-bold text-xs">DUB SIREN</h3>
                        </div>
                         <div className="flex items-center gap-3">
                            <div className="min-w-[24px] h-[24px] border border-white flex items-center justify-center text-[10px] font-bold bg-white text-black">FX</div>
                            <h3 className="font-bold text-xs">TAPE ECHO</h3>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="min-w-[24px] h-[24px] border border-white flex items-center justify-center text-[10px] font-bold bg-white text-black">EQ</div>
                            <h3 className="font-bold text-xs">10-BAND EQ</h3>
                        </div>
                    </div>

                    <div className="mt-auto border border-white p-2 text-center">
                        <p className="text-md font-bold font-sans">START THE SESSION</p>
                    </div>
                </div>
            </div>
            <button onClick={() => downloadAsset('asset-manual-post', 'MANUAL_POST', 3)} className="bg-white text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest hover:bg-gray-200">
                DOWNLOAD PNG
            </button>
        </div>

        {/* --- POST 3: QUOTE --- */}
        <div className="flex flex-col gap-4 items-center">
            <div id="asset-quote-post" className="w-[360px] h-[450px] bg-[#F4F4F4] text-black relative flex flex-col p-6 border-4 border-black shrink-0 overflow-hidden justify-center">
                <div className="absolute -top-16 -right-16 w-[150px] h-[150px] bg-black rounded-full"></div>
                
                <div className="relative z-10 mt-8">
                    <h2 className="text-5xl font-black leading-[0.9] tracking-tighter mb-4 font-sans uppercase">
                        OPERATE<br/>THE<br/>PREAMP.
                    </h2>
                    <div className="w-16 h-2 bg-black"></div>
                </div>

                <div className="absolute bottom-0 flex gap-3 items-end justify-start opacity-90 pb-0">
                    <div className="w-4 h-16 bg-black"></div>
                    <div className="w-4 h-28 bg-black"></div>
                    <div className="w-4 h-12 bg-black"></div>
                    <div className="w-4 h-20 bg-black"></div>
                    <div className="w-4 h-10 bg-black"></div>
                </div>
                
                <div className="absolute bottom-4 right-4 text-right">
                    <p className="font-mono text-[10px] font-bold tracking-widest">RIDDIM TOWER</p>
                </div>
            </div>
            <button onClick={() => downloadAsset('asset-quote-post', 'QUOTE_POST', 3)} className="bg-white text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest hover:bg-gray-200">
                DOWNLOAD PNG
            </button>
        </div>

        {/* --- POST 4: ASCII PREAMP --- */}
        <div className="flex flex-col gap-4 items-center">
             <div id="asset-ascii-preamp-post" className="w-[360px] h-[450px] bg-black text-white relative flex flex-col border-4 border-white shrink-0 p-4 items-center justify-center">
                <pre className="font-mono text-[12px] font-bold leading-[1.1] whitespace-pre text-white origin-center scale-90">
                    {ASCII_PREAMP_XL}
                </pre>
                <div className="absolute bottom-4 text-center">
                    <h3 className="font-sans font-bold text-xl tracking-tight">PREAMP SIMULATOR</h3>
                </div>
            </div>
            <button onClick={() => downloadAsset('asset-ascii-preamp-post', 'ASCII_PREAMP_POST', 3)} className="bg-white text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest hover:bg-gray-200">
                DOWNLOAD PNG
            </button>
        </div>

        {/* --- POST 5: ASCII SIREN --- */}
        <div className="flex flex-col gap-4 items-center">
            <div id="asset-ascii-siren-post" className="w-[360px] h-[450px] bg-[#F0F0F0] text-black relative flex flex-col border-4 border-black shrink-0 p-4 items-center justify-center">
                <pre className="font-mono text-[12px] font-bold leading-[1.1] whitespace-pre text-black origin-center scale-90">
                    {ASCII_SIREN_XL}
                </pre>
                 <div className="absolute bottom-4 text-center">
                    <h3 className="font-sans font-bold text-xl tracking-tight">ANALOG SIREN</h3>
                </div>
            </div>
            <button onClick={() => downloadAsset('asset-ascii-siren-post', 'ASCII_SIREN_POST', 3)} className="bg-white text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest hover:bg-gray-200">
                DOWNLOAD PNG
            </button>
        </div>

        {/* --- POST 6: ASCII ECHO --- */}
        <div className="flex flex-col gap-4 items-center">
            <div id="asset-ascii-echo-post" className="w-[360px] h-[450px] bg-black text-white relative flex flex-col border-4 border-white shrink-0 p-4 items-center justify-center">
                <pre className="font-mono text-[12px] font-bold leading-[1.1] whitespace-pre text-white origin-center scale-90">
                    {ASCII_ECHO_XL}
                </pre>
                 <div className="absolute bottom-4 text-center text-white">
                    <h3 className="font-sans font-bold text-xl tracking-tight">TAPE DELAY</h3>
                </div>
            </div>
            <button onClick={() => downloadAsset('asset-ascii-echo-post', 'ASCII_ECHO_POST', 3)} className="bg-white text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest hover:bg-gray-200">
                DOWNLOAD PNG
            </button>
        </div>

        {/* --- POST 7: SIREN UI --- */}
        <div className="flex flex-col gap-4 items-center">
            <div id="asset-siren-schema-post" className="w-[360px] h-[450px] bg-white text-black relative flex flex-col border-4 border-black shrink-0 p-6 justify-center">
                <div className="h-8 border-b border-black flex items-center justify-between mb-6">
                    <h3 className="text-xs font-medium tracking-wide">SIREN UNIT</h3>
                </div>
                <div className="flex flex-col gap-6">
                    <div className="flex justify-between items-start">
                        <StaticKnob label="PITCH" value={0.7} size="sm" />
                        <StaticKnob label="RATE" value={0.3} size="sm" />
                        <StaticKnob label="LEVEL" value={0.8} size="sm" />
                    </div>
                    <div className="flex border-t border-b border-gray-200 divide-x divide-gray-200">
                        <div className="flex-1 py-2 text-[9px] font-mono text-center uppercase bg-black text-white">DIGI</div>
                        <div className="flex-1 py-2 text-[9px] font-mono text-center uppercase text-gray-500">ALARM</div>
                    </div>
                    <div className="w-full h-12 border border-black bg-black text-white flex items-center justify-center">
                        <span className="font-sans font-bold text-[10px] tracking-widest">TRIGGER</span>
                    </div>
                </div>
            </div>
            <button onClick={() => downloadAsset('asset-siren-schema-post', 'SIREN_UI_POST', 3)} className="bg-white text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest hover:bg-gray-200">
                DOWNLOAD PNG
            </button>
        </div>

        {/* --- POST 8: DELAY UI --- */}
         <div className="flex flex-col gap-4 items-center">
            <div id="asset-delay-schema-post" className="w-[360px] h-[450px] bg-white text-black relative flex flex-col border-4 border-black shrink-0 p-6 justify-center">
                 <div className="h-8 border-b border-black flex items-center justify-between mb-6">
                    <h3 className="text-xs font-medium tracking-wide">ECHO UNIT</h3>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-6">
                    <div className="col-span-2 flex justify-around border-b border-gray-100 pb-4">
                         <StaticKnob label="SEND M" value={0.4} size="sm" />
                         <StaticKnob label="SEND S" value={0.9} size="sm" />
                    </div>
                    <div className="flex justify-center"><StaticKnob label="TIME" value={0.3} size="sm" /></div>
                    <div className="flex justify-center"><StaticKnob label="FDBK" value={0.6} size="sm" /></div>
                </div>
            </div>
            <button onClick={() => downloadAsset('asset-delay-schema-post', 'DELAY_UI_POST', 3)} className="bg-white text-black px-4 py-2 font-mono text-xs font-bold uppercase tracking-widest hover:bg-gray-200">
                DOWNLOAD PNG
            </button>
        </div>

      </div>

      {/* ============================================================
            SEAMLESS CAROUSEL (4 SLIDES, 1080x1350)
            Concept: Audio Path (Input -> Preamp -> FX -> Output)
            Visual Flow: Grey Sine Wave connecting all slides
            Aesthetic: Black & White, ASCII, Technical
           ============================================================ */}
        
        <div className="w-full border-t border-gray-700 pt-10">
            <h3 className="text-white font-mono text-center mb-10 text-xl">SEAMLESS CAROUSEL (FEED 4:5)</h3>
            <div className="flex flex-wrap justify-center gap-4 border-b border-gray-700 pb-10 w-full">
                
                {/* SLIDE 1: INPUT */}
                <div className="flex flex-col items-center gap-2">
                    <div id="asset-carousel-1" className="w-[360px] h-[450px] bg-white text-black border-4 border-black relative overflow-hidden flex flex-col">
                        {/* Background Grid */}
                        <div className="absolute inset-0 z-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '10px 10px' }}></div>
                        
                        {/* SINE WAVE PART 1 (Light Grey, Z-Index 0) */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" preserveAspectRatio="none">
                            <path d="M 0 350 C 100 350, 200 100, 360 100" fill="none" stroke="#E5E5E5" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>

                        {/* Content */}
                        <div className="p-6 relative z-10 h-full">
                            <div className="font-mono text-[10px] mb-4 bg-black text-white inline-block px-1">SLIDE_01 // INPUT</div>
                            <h2 className="text-6xl font-black leading-none tracking-tighter mb-4">SIGNAL<br/>INPUT.</h2>
                            <p className="text-xs font-mono max-w-[200px] border-l-2 border-black pl-2 bg-white/80 backdrop-blur-sm">
                                WEB-BASED PREAMP SIMULATOR.<br/>
                                VERSION 2.0 ONLINE.
                            </p>

                            {/* Dense Technical Text */}
                            <div className="absolute bottom-12 left-6 font-mono text-[8px] leading-tight text-gray-500 w-40">
                                SYSTEM_VER: 2.0.4<br/>
                                STATUS: ONLINE<br/>
                                CORE: AUDIO_CTX_RUNNING<br/>
                                <br/>
                                MODULES:<br/>
                                - 5-WAY CROSSOVER<br/>
                                - 24dB/OCT FILTERS<br/>
                                - TAPE ECHO EMULATION<br/>
                                - ANALOG SIREN OSC<br/>
                                - 10-BAND EQ<br/>
                            </div>
                        </div>
                    </div>
                    <button onClick={() => downloadAsset('asset-carousel-1', 'SLIDE_1', 3)} className="bg-white text-black px-4 py-1 font-mono text-[10px] font-bold uppercase hover:bg-gray-200">PNG (1080x1350)</button>
                </div>

                {/* SLIDE 2: PREAMP (REDESIGNED CENTERED) */}
                <div className="flex flex-col items-center gap-2">
                    <div id="asset-carousel-2" className="w-[360px] h-[450px] bg-white text-black border-4 border-black relative overflow-hidden flex flex-col">
                         {/* SINE WAVE PART 2 (Light Grey, Z-Index 0) */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" preserveAspectRatio="none">
                            <path d="M 0 100 C 150 100, 200 400, 360 400" fill="none" stroke="#E5E5E5" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>

                         <div className="p-6 relative z-10 flex flex-col h-full pointer-events-none">
                            <div className="flex justify-between items-start shrink-0">
                                <h2 className="text-3xl font-black tracking-tighter">5-WAY<br/>CONTROL.</h2>
                                <div className="font-mono text-[10px] bg-black text-white px-1 h-fit">SLIDE_02 // PREAMP</div>
                            </div>
                            
                            {/* CENTERED VISUAL: 5 Faders Aligned Technical */}
                            <div className="flex-1 flex flex-col justify-center">
                                <div className="flex justify-between items-end gap-2 px-2">
                                    <StaticFader label="SUB" value={0.9} detail="<90Hz" />
                                    <StaticFader label="BAS" value={0.7} detail="90-250" />
                                    <StaticFader label="MID" value={0.5} detail="250-1.5k" />
                                    <StaticFader label="HIG" value={0.6} detail="1.5-7k" />
                                    <StaticFader label="TOP" value={0.8} detail=">7kHz" />
                                </div>
                            </div>

                            <div className="shrink-0 border-t border-black pt-2 flex justify-between items-end">
                                <div className="font-mono text-[9px] text-gray-500">24dB/OCT CROSSOVER</div>
                                <div className="font-mono text-[9px] text-gray-500">KILL SWITCHES ENABLED</div>
                            </div>
                        </div>
                    </div>
                    <button onClick={() => downloadAsset('asset-carousel-2', 'SLIDE_2', 3)} className="bg-white text-black px-4 py-1 font-mono text-[10px] font-bold uppercase hover:bg-gray-200">PNG (1080x1350)</button>
                </div>

                {/* SLIDE 3: FX (SIREN & ECHO) */}
                <div className="flex flex-col items-center gap-2">
                    <div id="asset-carousel-3" className="w-[360px] h-[450px] bg-white text-black border-4 border-black relative overflow-hidden flex flex-col">
                        {/* SINE WAVE PART 3 (Light Grey, Z-Index 0) */}
                         <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" preserveAspectRatio="none">
                            <path d="M 0 400 C 150 400, 200 225, 360 225" fill="none" stroke="#E5E5E5" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>

                         <div className="p-6 relative z-10">
                            <div className="font-mono text-[10px] bg-black text-white px-1 inline-block">SLIDE_03 // FX UNIT</div>
                        </div>

                        {/* Visual: ASCII Siren & Echo (Z-Index 10 to sit on top of wave) */}
                        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-full flex flex-col items-center gap-4 z-10">
                             <div className="bg-white/80 backdrop-blur-sm p-2 border border-black/20 scale-75 origin-top">
                                <pre className="text-[10px] font-bold leading-[1.0] text-black">{ASCII_SIREN_XL}</pre>
                            </div>
                            <div className="bg-black text-white p-2 border border-white scale-75 origin-top -mt-8">
                                <pre className="text-[10px] font-bold leading-[1.0]">{ASCII_ECHO_XL}</pre>
                            </div>
                        </div>

                         <div className="absolute bottom-6 right-6 text-right z-30">
                            <h3 className="font-sans font-bold text-2xl bg-white px-2 border border-black inline-block">ANALOG FX PROCESSING</h3>
                            <p className="font-mono text-[9px] mt-1 bg-white inline-block">SIREN + TAPE DELAY</p>
                        </div>
                    </div>
                    <button onClick={() => downloadAsset('asset-carousel-3', 'SLIDE_3', 3)} className="bg-white text-black px-4 py-1 font-mono text-[10px] font-bold uppercase hover:bg-gray-200">PNG (1080x1350)</button>
                </div>

                {/* SLIDE 4: OUTPUT (PREAMP + CTA) */}
                <div className="flex flex-col items-center gap-2">
                    <div id="asset-carousel-4" className="w-[360px] h-[450px] bg-black text-white border-4 border-white relative overflow-hidden flex flex-col">
                        
                         {/* SINE WAVE PART 4 (Light Grey, Z-Index 0) */}
                         <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" preserveAspectRatio="none">
                             <path d="M 0 225 C 100 225, 250 225, 320 225" fill="none" stroke="#333" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
                             <path d="M 310 205 L 340 225 L 310 245" fill="none" stroke="#333" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>

                        <div className="p-6 relative z-10 flex justify-end">
                            <div className="font-mono text-[10px] text-gray-400">SLIDE_04 // OUTPUT</div>
                        </div>
                        
                        {/* Visual: Massive ASCII Preamp */}
                        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 scale-90">
                            <pre className="font-mono text-[10px] font-bold leading-[1.0] text-white bg-black p-4 border border-white/20">
                                {ASCII_PREAMP_XL}
                            </pre>
                        </div>

                        <div className="mt-auto p-8 text-center z-20 bg-black/80 backdrop-blur-sm border-t border-white">
                            <h2 className="text-4xl font-black mb-2">JOIN THE SESSION</h2>
                            <p className="font-mono text-xs">ONLINE SIMULATOR.</p>
                            <p className="font-mono text-[10px] text-gray-500 mt-1">RIDDIM TOWER</p>
                        </div>
                    </div>
                    <button onClick={() => downloadAsset('asset-carousel-4', 'SLIDE_4', 3)} className="bg-white text-black px-4 py-1 font-mono text-[10px] font-bold uppercase hover:bg-gray-200">PNG (1080x1350)</button>
                </div>

            </div>
        </div>

        {/* ============================================================
            TEXT ASSETS / BIOS
            Concept: Copy-paste ASCII bios for Instagram
           ============================================================ */}

        <h3 className="text-white font-mono text-center border-b border-gray-700 w-full pb-2 mt-8">TEXT ASSETS / BIOS</h3>
        <div className="w-full flex flex-wrap justify-center gap-8 pb-10 border-b border-gray-700">

            {/* BIO 1: BOOT SEQUENCE */}
            <div className="bg-black border border-gray-700 p-6 rounded max-w-[300px] w-full flex flex-col">
                <h4 className="text-xs font-mono text-gray-500 mb-4">STYLE: BOOT SEQUENCE</h4>
                <div className="font-mono text-xs text-white whitespace-pre-wrap leading-relaxed bg-gray-900 p-4 rounded mb-4 border border-gray-800">
{`SYSTEM_BOOT... [OK]
AUDIO_CORE... [ONLINE]
> LOADING RIDDIM_TOWER V2.0
> 5-WAY PREAMP SIMULATOR
> DUB SIREN + TAPE ECHO
// READY FOR SESSION.
🔗 LINK IN BIO`}
                </div>
                <button 
                    onClick={() => copyToClipboard(`SYSTEM_BOOT... [OK]\nAUDIO_CORE... [ONLINE]\n> LOADING RIDDIM_TOWER V2.0\n> 5-WAY PREAMP SIMULATOR\n> DUB SIREN + TAPE ECHO\n// READY FOR SESSION.\n🔗 LINK IN BIO`)}
                    className="mt-auto bg-white text-black py-2 font-mono text-xs font-bold uppercase hover:bg-gray-200"
                >
                    COPY
                </button>
            </div>

            {/* BIO 2: THE OPERATOR */}
            <div className="bg-black border border-gray-700 p-6 rounded max-w-[300px] w-full flex flex-col">
                <h4 className="text-xs font-mono text-gray-500 mb-4">STYLE: THE OPERATOR</h4>
                <div className="font-mono text-xs text-white whitespace-pre-wrap leading-relaxed bg-gray-900 p-4 rounded mb-4 border border-gray-800">
{`[///] RIDDIM TOWER OPERATOR
---------------------------
STATUS: ONLINE
LOC: WORLDWIDE
---
Full Stack Dub Simulator.
Control the Frequencies.
Build the Vibes.
---------------------------
[>>>] ENTER SESSION BELOW`}
                </div>
                <button 
                    onClick={() => copyToClipboard(`[///] RIDDIM TOWER OPERATOR\n---------------------------\nSTATUS: ONLINE\nLOC: WORLDWIDE\n---\nFull Stack Dub Simulator.\nControl the Frequencies.\nBuild the Vibes.\n---------------------------\n[>>>] ENTER SESSION BELOW`)}
                    className="mt-auto bg-white text-black py-2 font-mono text-xs font-bold uppercase hover:bg-gray-200"
                >
                    COPY
                </button>
            </div>

            {/* BIO 3: LOADING BAR */}
            <div className="bg-black border border-gray-700 p-6 rounded max-w-[300px] w-full flex flex-col">
                <h4 className="text-xs font-mono text-gray-500 mb-4">STYLE: LOADING BAR</h4>
                <div className="font-mono text-xs text-white whitespace-pre-wrap leading-relaxed bg-gray-900 p-4 rounded mb-4 border border-gray-800">
{`INSTALLING DUB VIBES...
██████████████] 99%
> COMPLETE.
.
Web-Based Sound System.
Preamp / Siren / Echo / EQ.
.
JOIN THE SESSION ⬇️`}
                </div>
                <button 
                    onClick={() => copyToClipboard(`INSTALLING DUB VIBES...\n██████████████] 99%\n> COMPLETE.\n.\nWeb-Based Sound System.\nPreamp / Siren / Echo / EQ.\n.\nJOIN THE SESSION ⬇️`)}
                    className="mt-auto bg-white text-black py-2 font-mono text-xs font-bold uppercase hover:bg-gray-200"
                >
                    COPY
                </button>
            </div>
        </div>

        {/* ============================================================
            TEXT ASSETS / CAPTIONS
            Concept: Copy-paste technical descriptions for Posts
           ============================================================ */}

        <h3 className="text-white font-mono text-center border-b border-gray-700 w-full pb-2 mt-8">TEXT ASSETS / CAPTIONS</h3>
        <div className="w-full flex flex-wrap justify-center gap-8 pb-10">
            
            {/* CAPTION 1: PREAMP */}
            <div className="bg-black border border-gray-700 p-6 rounded max-w-[300px] w-full flex flex-col">
                <h4 className="text-xs font-mono text-gray-500 mb-4">POST: PREAMP</h4>
                <div className="font-mono text-xs text-white whitespace-pre-wrap leading-relaxed bg-gray-900 p-4 rounded mb-4 border border-gray-800">
{`[SYSTEM_COMPONENT: PREAMP]
// SIGNAL_PATH: ACTIVE
5-Way Frequency Splitter.
Sub / Bass / Mid / High / Top.
Precision Kill Switches for full dynamic control.
Sculpt the sound. Feel the weight.
#riddimtower #soundsystem #dub #preamp #webseries`}
                </div>
                <button 
                    onClick={() => copyToClipboard(`[SYSTEM_COMPONENT: PREAMP]\n// SIGNAL_PATH: ACTIVE\n5-Way Frequency Splitter.\nSub / Bass / Mid / High / Top.\nPrecision Kill Switches for full dynamic control.\nSculpt the sound. Feel the weight.\n#riddimtower #soundsystem #dub #preamp #webseries`)}
                    className="mt-auto bg-white text-black py-2 font-mono text-xs font-bold uppercase hover:bg-gray-200"
                >
                    COPY
                </button>
            </div>

            {/* CAPTION 2: SIREN */}
            <div className="bg-black border border-gray-700 p-6 rounded max-w-[300px] w-full flex flex-col">
                <h4 className="text-xs font-mono text-gray-500 mb-4">POST: SIREN</h4>
                <div className="font-mono text-xs text-white whitespace-pre-wrap leading-relaxed bg-gray-900 p-4 rounded mb-4 border border-gray-800">
{`[SYSTEM_COMPONENT: SIREN]
// TYPE: NJD_STYLE_ANALOG
Oscillator Module Online.
> LFO Rate: Variable
> Pitch: Modulated
> Mode: Digi / Alarm
Inject tension into the rhythm.
Signal flow established.
#dubsiren #analog #oscillator #dub #soundoperator`}
                </div>
                <button 
                    onClick={() => copyToClipboard(`[SYSTEM_COMPONENT: SIREN]\n// TYPE: NJD_STYLE_ANALOG\nOscillator Module Online.\n> LFO Rate: Variable\n> Pitch: Modulated\n> Mode: Digi / Alarm\nInject tension into the rhythm.\nSignal flow established.\n#dubsiren #analog #oscillator #dub #soundoperator`)}
                    className="mt-auto bg-white text-black py-2 font-mono text-xs font-bold uppercase hover:bg-gray-200"
                >
                    COPY
                </button>
            </div>

             {/* CAPTION 3: DELAY */}
             <div className="bg-black border border-gray-700 p-6 rounded max-w-[300px] w-full flex flex-col">
                <h4 className="text-xs font-mono text-gray-500 mb-4">POST: TAPE ECHO</h4>
                <div className="font-mono text-xs text-white whitespace-pre-wrap leading-relaxed bg-gray-900 p-4 rounded mb-4 border border-gray-800">
{`[SYSTEM_COMPONENT: ECHO]
// MODEL: TAPE_DELAY_FX
Feedback Loop: Infinite.
Saturation: Analog Emulation.
Filter Cutoff: Active.
Add space and texture to the mix.
Let the frequencies float.
#tapedelay #spaceecho #dubwise #fxunit #delay`}
                </div>
                <button 
                    onClick={() => copyToClipboard(`[SYSTEM_COMPONENT: ECHO]\n// MODEL: TAPE_DELAY_FX\nFeedback Loop: Infinite.\nSaturation: Analog Emulation.\nFilter Cutoff: Active.\nAdd space and texture to the mix.\nLet the frequencies float.\n#tapedelay #spaceecho #dubwise #fxunit #delay`)}
                    className="mt-auto bg-white text-black py-2 font-mono text-xs font-bold uppercase hover:bg-gray-200"
                >
                    COPY
                </button>
            </div>

        </div>

      </div>
  );
};

export default InstagramAssets;
