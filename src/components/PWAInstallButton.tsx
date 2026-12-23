import React, { useState, useEffect } from 'react';
import { Download, Smartphone } from 'lucide-react';
import { AnimatedModal } from './AnimatedModal';

export const PWAInstallButton: React.FC = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [showIOSModal, setShowIOSModal] = useState(false);

  useEffect(() => {
    const standalone = window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone === true;
    setIsInstalled(standalone);

    const userAgent = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(userAgent));

    const handleBeforeInstall = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstall = async () => {
    if (isIOS) {
      setShowIOSModal(true);
      return;
    }
    if (!deferredPrompt) {
      alert('O aplicativo já está instalado ou o navegador não suporta instalação direta. Use o menu do navegador para Adicionar à Tela Inicial.');
      return;
    }
    deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
    }
  };

  if (isInstalled) return null;

  return (
    <>
      <button
        onClick={handleInstall}
        className="flex items-center gap-2.5 px-4 py-2 bg-gradient-to-r from-[#A65B45] to-[#435B50] text-white text-xs font-semibold rounded-xl hover:opacity-95 transition shadow-md whitespace-nowrap"
        title="Instalar Aplicativo Laços"
      >
        <img
          src="/assets/aistudio/_cone_La_os__Abra_o_em_Cores_85c968ad.png"
          alt="Ícone Laços"
          className="w-5 h-5 rounded-lg object-cover shadow-sm border border-white/20"
          referrerPolicy="no-referrer"
        />
        <span>Instalar Laços PWA</span>
      </button>

      <AnimatedModal
        isOpen={showIOSModal}
        onClose={() => setShowIOSModal(false)}
        maxWidthClass="max-w-sm"
        paddingClass="p-6"
      >
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/assets/aistudio/_cone_La_os__Abra_o_em_Cores_85c968ad.png"
              alt="Ícone Laços"
              className="w-12 h-12 rounded-xl object-cover shadow-md"
              referrerPolicy="no-referrer"
            />
            <div>
              <h3 className="text-base font-serif font-bold text-[#263B32] dark:text-white">Instalar no iPhone / iPad</h3>
              <p className="text-xs text-[#263B32]/70 dark:text-[#E8BFA7]/80">Leve o Laços para sua tela inicial</p>
            </div>
          </div>

          <div className="text-xs text-[#263B32]/80 dark:text-gray-200 space-y-2 bg-white dark:bg-white/10 p-4 rounded-xl border border-[#263B32]/10 dark:border-white/10">
            <p>1. Toque no botão <strong>Compartilhar</strong> (ícone de seta no Safari).</p>
            <p>2. Role para baixo e selecione <strong>Adicionar à Tela Inicial</strong>.</p>
            <p>3. Confirme tocando em <strong>Adicionar</strong>.</p>
          </div>

          <button
            onClick={() => setShowIOSModal(false)}
            className="w-full py-2.5 bg-[#A65B45] text-white text-xs font-medium rounded-xl hover:bg-[#A65B45]/90 transition"
          >
            Entendido
          </button>
        </div>
      </AnimatedModal>
    </>
  );
};
