import React from 'react';

const FloatingWidgets = () => {
  return (
    <>
      {/* WhatsApp support action */}
      <div className="fixed bottom-28 sm:bottom-36 right-8 z-[100] flex flex-col items-end gap-4">
        <div className="hidden group-hover:flex bg-white shadow-2xl rounded-2xl p-4 mb-2 animate-bounce flex items-center gap-3">
          <span className="material-symbols-outlined text-secondary">chat</span>
          <span className="text-xs font-bold text-primary">Chat with an expert</span>
        </div>
        <button className="w-16 h-16 bg-[#25D366] text-white rounded-full shadow-[0px_20px_40px_rgba(37,211,102,0.4)] flex items-center justify-center hover:scale-110 transition-transform active:scale-95 group">
          <span className="material-symbols-outlined text-3xl">chat</span>
        </button>
      </div>

    </>
  );
};

export default FloatingWidgets;
