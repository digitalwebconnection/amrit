import React, { useState } from 'react';
import { Send, ChevronDown, Smile } from 'lucide-react';

const WHATSAPP_WALLPAPER_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140" viewBox="0 0 140 140" fill="none" stroke="#b9b2a8" stroke-width="1.3" stroke-opacity="0.28">
    <circle cx="24" cy="24" r="9"/>
    <path d="M21 23h.01M27 23h.01M20 27c1.8 2 6.2 2 8 0"/>
    <path d="M72 16l10 6-4 11H66l-4-11 10-6z"/>
    <rect x="104" y="18" width="18" height="14" rx="4"/>
    <path d="M108 32l-3 5 6-5"/>
    <circle cx="116" cy="70" r="10"/>
    <path d="M116 64v6l4 2"/>
    <path d="M22 68c0-6 10-6 10 0 0 4-5 8-5 8s-5-4-5-8z"/>
    <path d="M62 74l8-14 8 14H62z"/>
    <rect x="16" y="104" width="18" height="12" rx="2"/>
    <path d="M16 106l9 6 9-6"/>
    <circle cx="72" cy="112" r="8"/>
    <path d="M68 112l3 3 5-6"/>
    <path d="M108 106h16l-3 12h-10l-3-12z"/>
  </svg>`
);

export const WhatsAppWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [openedTime] = useState(() => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  });
  const phoneNumber = '+919700705020';

  const trimmed = message.trim();

  const handleSend = () => {
    const textToSend = trimmed || 'Hello! I have an enquiry.';
    const whatsappUrl = `https://wa.me/${phoneNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(textToSend)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end font-sans">
      {isOpen && (
        <div className="w-[calc(100vw-2rem)] max-w-80 sm:w-88 rounded-xl shadow-2xl overflow-hidden mb-3 flex flex-col border border-black/10">
          {/* HEADER */}
          <div className="bg-[#4b9e76] text-white px-4 py-3 flex items-center justify-between shadow-xs">
            <div className="flex items-center">
              <svg viewBox="0 0 32 32" className="w-7 h-7 fill-current text-white" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.002 2c-7.714 0-13.969 6.255-13.969 13.97 0 2.457.644 4.852 1.868 6.969l-1.996 7.29 7.458-1.956c2.036 1.121 4.343 1.71 6.638 1.711 7.71 0 13.965-6.255 13.965-13.97 0-3.738-1.455-7.248-4.098-9.89-2.643-2.643-6.155-4.098-9.893-4.098h.027v-.026zM15.998 27.56c-2.072 0-4.108-.557-5.882-1.609l-.422-.25-4.372 1.147 1.168-4.262-.275-.436c-1.157-1.84-1.767-3.977-1.767-6.177 0-6.38 5.191-11.571 11.575-11.571 3.093 0 5.998 1.205 8.184 3.393s3.393 5.093 3.393 8.184c0 6.381-5.194 11.571-11.574 11.571h-.028v.01zM22.348 18.895c-.347-.174-2.057-1.016-2.375-1.132-.319-.116-.55-.174-.783.174-.231.348-.899 1.131-1.102 1.363-.203.232-.405.262-.752.088-.348-.174-1.468-.541-2.796-1.724-1.033-.921-1.731-2.059-1.934-2.408-.203-.347-.022-.534.152-.708.156-.156.348-.406.522-.609.174-.204.232-.348.348-.58.116-.232.058-.435-.029-.609-.087-.174-.783-1.886-1.072-2.583-.283-.679-.571-.586-.783-.597-.198-.01-.43-.012-.662-.012s-.609.087-.927.435c-.319.348-1.218 1.19-1.218 2.899s1.247 3.364 1.421 3.596c.174.232 2.451 3.743 5.94 5.251.83.359 1.478.574 1.984.734.832.264 1.589.227 2.188.137.671-.101 2.057-.841 2.347-1.653.289-.811.289-1.508.203-1.653-.087-.145-.319-.232-.667-.406h.001z" />
              </svg>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-11 h-11 lg:w-8 lg:h-8 rounded-full hover:bg-white/15 text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close WhatsApp chat"
            >
              <ChevronDown size={22} strokeWidth={2.2} />
            </button>
          </div>

          {/* CHAT BODY WITH WHATSAPP WALLPAPER */}
          <div
            className="bg-[#efeae2] p-4 flex flex-col justify-between h-[min(20rem,52dvh)] sm:h-80"
            style={{
              backgroundImage: `url("data:image/svg+xml,${WHATSAPP_WALLPAPER_SVG}")`,
              backgroundRepeat: 'repeat',
              backgroundSize: '140px 140px',
            }}
          >
            {/* Incoming Message Bubble */}
            <div className="pt-1 pl-1">
              <div className="relative inline-block max-w-[85%] bg-white text-slate-800 rounded-lg rounded-tl-none px-4 py-2.5 shadow-[0_1px_1px_rgba(0,0,0,0.08)]">
                {/* Left Speech Bubble Tail */}
                <span
                  aria-hidden="true"
                  className="absolute -left-2 top-0 w-0 h-0 border-t-8 border-t-white border-l-8 border-l-transparent"
                />
                <p className="text-[15px] leading-snug text-slate-800">How can I help you? :)</p>
                <p className="text-[11px] text-slate-400 mt-1 leading-none">{openedTime}</p>
              </div>
            </div>

            {/* Bottom Input Pill & Circular Send Button */}
            <div className="flex items-center gap-2.5 pt-3">
              <div className="flex-1 flex items-center gap-2.5 bg-white rounded-full px-3.5 py-2 shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
                <Smile size={20} className="text-slate-400 shrink-0" />
                <input
                  type="text"
                  id="whatsapp_message"
                  name="whatsapp_message"
                  autoComplete="off"
                  className="w-full bg-transparent text-base lg:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Write your message..."
                />
              </div>

              <button
                type="button"
                onClick={handleSend}
                aria-label="Send WhatsApp message"
                className={`w-11 h-11 lg:w-10 lg:h-10 rounded-full flex items-center justify-center text-white shrink-0 shadow-xs transition-colors cursor-pointer ${
                  trimmed
                    ? 'bg-[#4b9e76] hover:bg-[#3f8764]'
                    : 'bg-[#b3c7d6] hover:bg-[#9bb5c8]'
                }`}
              >
                <Send size={17} className="-ml-0.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Launcher Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full shadow-lg flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
          aria-label="Open WhatsApp Chat"
        >
          <svg viewBox="0 0 32 32" className="w-7 h-7 fill-current" xmlns="http://www.w3.org/2000/svg">
            <path d="M16.002 2c-7.714 0-13.969 6.255-13.969 13.97 0 2.457.644 4.852 1.868 6.969l-1.996 7.29 7.458-1.956c2.036 1.121 4.343 1.71 6.638 1.711 7.71 0 13.965-6.255 13.965-13.97 0-3.738-1.455-7.248-4.098-9.89-2.643-2.643-6.155-4.098-9.893-4.098h.027v-.026zM15.998 27.56c-2.072 0-4.108-.557-5.882-1.609l-.422-.25-4.372 1.147 1.168-4.262-.275-.436c-1.157-1.84-1.767-3.977-1.767-6.177 0-6.38 5.191-11.571 11.575-11.571 3.093 0 5.998 1.205 8.184 3.393s3.393 5.093 3.393 8.184c0 6.381-5.194 11.571-11.574 11.571h-.028v.01zM22.348 18.895c-.347-.174-2.057-1.016-2.375-1.132-.319-.116-.55-.174-.783.174-.231.348-.899 1.131-1.102 1.363-.203.232-.405.262-.752.088-.348-.174-1.468-.541-2.796-1.724-1.033-.921-1.731-2.059-1.934-2.408-.203-.347-.022-.534.152-.708.156-.156.348-.406.522-.609.174-.204.232-.348.348-.58.116-.232.058-.435-.029-.609-.087-.174-.783-1.886-1.072-2.583-.283-.679-.571-.586-.783-.597-.198-.01-.43-.012-.662-.012s-.609.087-.927.435c-.319.348-1.218 1.19-1.218 2.899s1.247 3.364 1.421 3.596c.174.232 2.451 3.743 5.94 5.251.83.359 1.478.574 1.984.734.832.264 1.589.227 2.188.137.671-.101 2.057-.841 2.347-1.653.289-.811.289-1.508.203-1.653-.087-.145-.319-.232-.667-.406h.001z" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default WhatsAppWidget;
