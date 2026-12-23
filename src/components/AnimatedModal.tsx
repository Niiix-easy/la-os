import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface AnimatedModalProps {
  isOpen: boolean;
  onClose: () => void;
  maxWidthClass?: string;
  children: React.ReactNode;
  paddingClass?: string;
  transitionPreset?: 'default' | 'booking' | 'chat';
}

const PRESET_CLASSES = {
  default: {
    backdropEnter: 'modal-backdrop-enter',
    backdropExit: 'modal-backdrop-exit',
    panelEnter: 'modal-panel-enter',
    panelExit: 'modal-panel-exit',
    exitMs: 210
  },
  booking: {
    backdropEnter: 'modal-backdrop-booking-enter',
    backdropExit: 'modal-backdrop-booking-exit',
    panelEnter: 'modal-booking-enter',
    panelExit: 'modal-booking-exit',
    exitMs: 250
  },
  chat: {
    backdropEnter: 'modal-backdrop-chat-enter',
    backdropExit: 'modal-backdrop-chat-exit',
    panelEnter: 'modal-chat-enter',
    panelExit: 'modal-chat-exit',
    exitMs: 230
  }
} as const;

export const AnimatedModal: React.FC<AnimatedModalProps> = ({
  isOpen,
  onClose,
  maxWidthClass = 'max-w-lg',
  paddingClass = 'p-6 sm:p-8',
  transitionPreset = 'default',
  children,
}) => {
  const [shouldRender, setShouldRender] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);
  const preset = PRESET_CLASSES[transitionPreset];

  useEffect(() => {
    if (isOpen) {
      setShouldRender(true);
      setIsClosing(false);
    } else if (shouldRender) {
      setIsClosing(true);
      const timer = setTimeout(() => {
        setShouldRender(false);
        setIsClosing(false);
      }, preset.exitMs);
      return () => clearTimeout(timer);
    }
  }, [isOpen, shouldRender, preset.exitMs]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!shouldRender) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex ${
        transitionPreset === 'chat' ? 'items-end sm:items-center' : 'items-center'
      } justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto ${
        isClosing ? preset.backdropExit : preset.backdropEnter
      }`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`bg-[#F5EFE6] dark:bg-[#1A2621] w-full ${maxWidthClass} rounded-2xl ${paddingClass} shadow-2xl border border-[#263B32]/15 dark:border-white/15 relative my-8 ${
          isClosing ? preset.panelExit : preset.panelEnter
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-gray-500 hover:text-[#263B32] dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/10 rounded-full transition-all duration-200 hover:scale-110 active:scale-95 z-10"
          aria-label="Fechar modal"
        >
          <X className="w-5 h-5" />
        </button>
        {children}
      </div>
    </div>
  );
};
