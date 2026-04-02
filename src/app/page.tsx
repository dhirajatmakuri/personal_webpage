"use client";

import { useState } from "react";

function WindowsIcon({ type }: { type: "computer" | "folder" | "ie" | "notepad" | "recycle" }) {
  const icons = {
    computer: (
      <svg viewBox="0 0 32 32" className="w-8 h-8">
        <rect x="4" y="4" width="24" height="18" fill="#808080" stroke="#000" strokeWidth="1"/>
        <rect x="5" y="5" width="22" height="14" fill="#000080"/>
        <rect x="6" y="6" width="20" height="12" fill="#008080"/>
        <rect x="10" y="22" width="12" height="2" fill="#808080"/>
        <rect x="8" y="24" width="16" height="3" fill="#C0C0C0" stroke="#000" strokeWidth="0.5"/>
      </svg>
    ),
    folder: (
      <svg viewBox="0 0 32 32" className="w-8 h-8">
        <path d="M2 8 L2 26 L30 26 L30 10 L14 10 L12 8 Z" fill="#FFC000" stroke="#996600" strokeWidth="1"/>
        <path d="M2 10 L30 10 L30 26 L2 26 Z" fill="#FFE066"/>
      </svg>
    ),
    ie: (
      <svg viewBox="0 0 32 32" className="w-8 h-8">
        <circle cx="16" cy="16" r="12" fill="#0078D4" stroke="#004080" strokeWidth="1"/>
        <ellipse cx="16" cy="16" rx="10" ry="4" fill="none" stroke="#FFF" strokeWidth="2" transform="rotate(-30 16 16)"/>
        <text x="13" y="20" fill="#FFF" fontSize="12" fontWeight="bold">e</text>
      </svg>
    ),
    notepad: (
      <svg viewBox="0 0 32 32" className="w-8 h-8">
        <rect x="6" y="2" width="20" height="28" fill="#FFFFCC" stroke="#000" strokeWidth="1"/>
        <rect x="6" y="2" width="20" height="4" fill="#0000AA"/>
        <line x1="8" y1="10" x2="24" y2="10" stroke="#000" strokeWidth="0.5"/>
        <line x1="8" y1="14" x2="24" y2="14" stroke="#000" strokeWidth="0.5"/>
        <line x1="8" y1="18" x2="24" y2="18" stroke="#000" strokeWidth="0.5"/>
        <line x1="8" y1="22" x2="20" y2="22" stroke="#000" strokeWidth="0.5"/>
      </svg>
    ),
    recycle: (
      <svg viewBox="0 0 32 32" className="w-8 h-8">
        <path d="M8 8 L24 8 L26 28 L6 28 Z" fill="#D4D0C8" stroke="#808080" strokeWidth="1"/>
        <rect x="10" y="4" width="12" height="4" fill="#D4D0C8" stroke="#808080" strokeWidth="1"/>
        <line x1="12" y1="12" x2="12" y2="24" stroke="#808080" strokeWidth="1"/>
        <line x1="16" y1="12" x2="16" y2="24" stroke="#808080" strokeWidth="1"/>
        <line x1="20" y1="12" x2="20" y2="24" stroke="#808080" strokeWidth="1"/>
      </svg>
    ),
  };
  return icons[type];
}

function TitleBarButton({ icon, onClick }: { icon: "min" | "max" | "close"; onClick?: () => void }) {
  const symbols = {
    min: "_",
    max: "□",
    close: "×",
  };
  return (
    <button
      className="win-titlebar-button"
      onClick={onClick}
    >
      <span className="text-black leading-none">{symbols[icon]}</span>
    </button>
  );
}

function DesktopIcon({ icon, label, onClick }: { icon: "computer" | "folder" | "ie" | "notepad" | "recycle"; label: string; onClick?: () => void }) {
  return (
    <div className="flex flex-col items-center gap-1 p-2 cursor-pointer hover:bg-[#0A246A]/30" onClick={onClick}>
      <WindowsIcon type={icon} />
      <span className="win-icon-label text-xs max-w-16 text-center leading-tight">{label}</span>
    </div>
  );
}

function WindowsWindow({ 
  title, 
  children, 
  onClose,
  className = "",
  style = {}
}: { 
  title: string; 
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div className={`win-window ${className}`} style={style}>
      <div className="win-titlebar">
        <div className="flex items-center gap-2">
          <span className="text-white drop-shadow-sm">{title}</span>
        </div>
        <div className="flex gap-0.5">
          <TitleBarButton icon="min" />
          <TitleBarButton icon="max" />
          <TitleBarButton icon="close" onClick={onClose} />
        </div>
      </div>
      <div className="win-menu-bar">
        <span className="win-menu-item"><u>F</u>ile</span>
        <span className="win-menu-item"><u>E</u>dit</span>
        <span className="win-menu-item"><u>V</u>iew</span>
        <span className="win-menu-item"><u>H</u>elp</span>
      </div>
      <div className="p-4 bg-[#D4D0C8]">
        {children}
      </div>
      <div className="win-status-bar">
        <div className="win-status-section flex-1">Ready</div>
        <div className="win-status-section w-24 text-center">My Computer</div>
      </div>
    </div>
  );
}

function DialogBox({
  title,
  message,
  onOk,
  onCancel,
  icon = "info"
}: {
  title: string;
  message: string;
  onOk?: () => void;
  onCancel?: () => void;
  icon?: "info" | "warning" | "error" | "question";
}) {
  const iconSvg = {
    info: (
      <svg viewBox="0 0 32 32" className="w-8 h-8">
        <circle cx="16" cy="16" r="14" fill="#0078D4"/>
        <text x="16" y="22" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">i</text>
      </svg>
    ),
    warning: (
      <svg viewBox="0 0 32 32" className="w-8 h-8">
        <path d="M16 2 L30 28 L2 28 Z" fill="#FFD700" stroke="#000" strokeWidth="1"/>
        <text x="16" y="24" textAnchor="middle" fill="black" fontSize="18" fontWeight="bold">!</text>
      </svg>
    ),
    error: (
      <svg viewBox="0 0 32 32" className="w-8 h-8">
        <circle cx="16" cy="16" r="14" fill="#C00000"/>
        <text x="16" y="22" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">×</text>
      </svg>
    ),
    question: (
      <svg viewBox="0 0 32 32" className="w-8 h-8">
        <circle cx="16" cy="16" r="14" fill="#0078D4"/>
        <text x="16" y="22" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">?</text>
      </svg>
    ),
  };

  return (
    <div className="win-window w-80">
      <div className="win-titlebar">
        <span className="text-white drop-shadow-sm">{title}</span>
        <div className="flex gap-0.5">
          <TitleBarButton icon="close" onClick={onCancel || onOk} />
        </div>
      </div>
      <div className="p-4 bg-[#D4D0C8] flex gap-4">
        {iconSvg[icon]}
        <p className="flex-1 text-sm" style={{ fontFamily: "'Tahoma', 'MS Sans Serif', sans-serif" }}>
          {message}
        </p>
      </div>
      <div className="p-3 bg-[#D4D0C8] flex justify-center gap-2 border-t border-[#808080]">
        <button className="win-button" onClick={onOk}>OK</button>
        {onCancel && <button className="win-button" onClick={onCancel}>Cancel</button>}
      </div>
    </div>
  );
}

export default function Home() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [showAbout, setShowAbout] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  useState(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  });

  return (
    <div 
      className="min-h-screen flex flex-col"
      style={{ 
        background: "linear-gradient(135deg, #3A6EA5 0%, #1E4E8C 50%, #0A246A 100%)",
        fontFamily: "'Tahoma', 'MS Sans Serif', sans-serif"
      }}
    >
      {/* Desktop Area */}
      <div className="flex-1 p-4 relative">
        {/* Desktop Icons */}
        <div className="flex flex-col gap-2 absolute top-4 left-4">
          <DesktopIcon icon="computer" label="My Computer" onClick={() => setShowAbout(true)} />
          <DesktopIcon icon="folder" label="My Documents" />
          <DesktopIcon icon="ie" label="Internet Explorer" />
          <DesktopIcon icon="notepad" label="Notepad" />
          <DesktopIcon icon="recycle" label="Recycle Bin" />
        </div>

        {/* Welcome Window */}
        {showWelcome && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <WindowsWindow 
              title="Welcome to Windows 2000" 
              onClose={() => setShowWelcome(false)}
              className="w-[500px]"
            >
              <div className="flex flex-col gap-4">
                <div className="win-inset bg-white p-4">
                  <h1 className="text-xl font-bold text-[#0A246A] mb-2">Welcome to Next.js</h1>
                  <p className="text-sm text-gray-700 mb-4">
                    Windows 2000 Professional Style Edition
                  </p>
                  <div className="win-inset bg-[#FFFFCC] p-3 mb-4">
                    <p className="text-sm">
                      <strong>Tip:</strong> To get started, edit the <code className="bg-[#D4D0C8] px-1">page.tsx</code> file.
                    </p>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Looking for a starting point or more instructions? Check out the resources below:
                  </p>
                </div>
                
                <div className="flex flex-col gap-2">
                  <a
                    href="https://vercel.com/templates?framework=next.js"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="win-button text-center flex items-center justify-center gap-2"
                  >
                    <svg viewBox="0 0 16 16" className="w-4 h-4">
                      <path d="M8 0 L16 14 L0 14 Z" fill="#000"/>
                    </svg>
                    Browse Templates
                  </a>
                  <a
                    href="https://nextjs.org/learn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="win-button text-center flex items-center justify-center gap-2"
                  >
                    <svg viewBox="0 0 16 16" className="w-4 h-4">
                      <rect x="1" y="1" width="14" height="14" fill="#FFC000" stroke="#996600"/>
                      <text x="8" y="12" textAnchor="middle" fontSize="10" fill="#000">?</text>
                    </svg>
                    Learning Center
                  </a>
                  <a
                    href="https://nextjs.org/docs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="win-button text-center flex items-center justify-center gap-2"
                  >
                    <svg viewBox="0 0 16 16" className="w-4 h-4">
                      <rect x="2" y="1" width="12" height="14" fill="#FFFFCC" stroke="#000"/>
                      <line x1="4" y1="5" x2="12" y2="5" stroke="#000" strokeWidth="0.5"/>
                      <line x1="4" y1="8" x2="12" y2="8" stroke="#000" strokeWidth="0.5"/>
                      <line x1="4" y1="11" x2="10" y2="11" stroke="#000" strokeWidth="0.5"/>
                    </svg>
                    Documentation
                  </a>
                </div>

                <div className="flex justify-end gap-2 pt-2 border-t border-[#808080]">
                  <a
                    href="https://vercel.com/new?utm_source=create-next-app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="win-button flex items-center gap-2"
                  >
                    <svg viewBox="0 0 16 16" className="w-4 h-4">
                      <path d="M8 0 L16 14 L0 14 Z" fill="#000"/>
                    </svg>
                    Deploy Now
                  </a>
                  <button className="win-button" onClick={() => setShowWelcome(false)}>
                    Close
                  </button>
                </div>
              </div>
            </WindowsWindow>
          </div>
        )}

        {/* About Dialog */}
        {showAbout && (
          <div className="absolute top-1/3 left-1/3">
            <DialogBox
              title="About Windows 2000"
              message="Microsoft Windows 2000 Professional. Build 2195. Next.js Web Edition. This retro-styled page is powered by Next.js, Tailwind CSS, and nostalgia."
              icon="info"
              onOk={() => setShowAbout(false)}
            />
          </div>
        )}
      </div>

      {/* Taskbar */}
      <div className="win-taskbar h-8 fixed bottom-0 left-0 right-0">
        <div className="flex items-center gap-2">
          <button className="win-start-button">
            <svg viewBox="0 0 16 16" className="w-4 h-4">
              <rect x="0" y="0" width="7" height="7" fill="#FF0000"/>
              <rect x="8" y="0" width="7" height="7" fill="#00FF00"/>
              <rect x="0" y="8" width="7" height="7" fill="#0000FF"/>
              <rect x="8" y="8" width="7" height="7" fill="#FFFF00"/>
            </svg>
            <span>Start</span>
          </button>
          
          {/* Quick Launch */}
          <div className="h-6 border-l-2 border-l-[#808080] border-r-2 border-r-[#FFFFFF] mx-1"></div>
          
          {/* Active Windows */}
          {showWelcome && (
            <button 
              className="win-button text-xs px-3 py-0.5 min-w-[120px] text-left flex items-center gap-1"
              style={{ borderTopColor: '#808080', borderLeftColor: '#808080', borderRightColor: '#FFFFFF', borderBottomColor: '#FFFFFF' }}
            >
              <svg viewBox="0 0 16 16" className="w-3 h-3">
                <rect x="1" y="1" width="14" height="14" fill="#D4D0C8" stroke="#000"/>
              </svg>
              Welcome to Win...
            </button>
          )}
        </div>
        
        {/* System Tray */}
        <div className="win-tray">
          <svg viewBox="0 0 16 16" className="w-4 h-4">
            <rect x="2" y="4" width="12" height="10" fill="#808080"/>
            <rect x="3" y="5" width="10" height="7" fill="#00AA00"/>
            <rect x="6" y="2" width="4" height="2" fill="#808080"/>
          </svg>
          <span>{currentTime}</span>
        </div>
      </div>
    </div>
  );
}
