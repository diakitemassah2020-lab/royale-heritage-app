import { useEffect, useRef } from 'react';
import type { Clothing, PhotoSession, BeverageSale, GameSession, Beverage } from '../types';

interface ReceiptProps {
  type: 'clothing' | 'photo' | 'beverage' | 'game';
  data: Clothing | PhotoSession | BeverageSale | GameSession;
  beverageData?: Beverage;
  onClose: () => void;
}

export default function Receipt({ type, data, beverageData, onClose }: ReceiptProps) {
  const receiptRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto-print on mount
    const timer = setTimeout(() => {
      window.print();
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const renderReceiptContent = () => {
    switch (type) {
      case 'clothing':
        const clothing = data as Clothing;
        return (
          <>
            <h3 className="text-lg font-bold mb-4">Reçu de vente - Couture</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium">Client:</span>
                <span>{clothing.clientName}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium">Modèle:</span>
                <span>{clothing.model}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium">Date:</span>
                <span>{new Date(clothing.dateSold || clothing.dateCompleted || clothing.dateOrdered).toLocaleDateString('fr-FR')}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium">Statut:</span>
                <span className="capitalize">{clothing.status}</span>
              </div>
              <div className="flex justify-between pt-4 text-lg font-bold">
                <span>Total:</span>
                <span>{clothing.price.toLocaleString('fr-FR')} FCFA</span>
              </div>
            </div>
          </>
        );

      case 'photo':
        const session = data as PhotoSession;
        return (
          <>
            <h3 className="text-lg font-bold mb-4">Reçu de séance - Studio Photo</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium">Client:</span>
                <span>{session.clientName}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium">Service:</span>
                <span className="capitalize">{session.serviceType}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium">Date:</span>
                <span>{new Date(session.date).toLocaleDateString('fr-FR')}</span>
              </div>
              {session.duration && (
                <div className="flex justify-between border-b pb-2">
                  <span className="font-medium">Durée:</span>
                  <span>{session.duration} minutes</span>
                </div>
              )}
              {session.notes && (
                <div className="border-b pb-2">
                  <span className="font-medium">Notes:</span>
                  <p className="mt-1 text-xs">{session.notes}</p>
                </div>
              )}
              <div className="flex justify-between pt-4 text-lg font-bold">
                <span>Total:</span>
                <span>{session.price.toLocaleString('fr-FR')} FCFA</span>
              </div>
            </div>
          </>
        );

      case 'beverage':
        const sale = data as BeverageSale;
        return (
          <>
            <h3 className="text-lg font-bold mb-4">Reçu de vente - Mini-bar</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium">Article:</span>
                <span>{beverageData?.name || 'Boisson'}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium">Quantité:</span>
                <span>{sale.quantity}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium">Prix unitaire:</span>
                <span>{beverageData ? beverageData.price.toLocaleString('fr-FR') : '-'} FCFA</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium">Date:</span>
                <span>{new Date(sale.date).toLocaleDateString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="flex justify-between pt-4 text-lg font-bold">
                <span>Total:</span>
                <span>{sale.totalPrice.toLocaleString('fr-FR')} FCFA</span>
              </div>
            </div>
          </>
        );

      case 'game':
        const gameSession = data as GameSession;
        return (
          <>
            <h3 className="text-lg font-bold mb-4">Reçu de session - Game Center</h3>
            <div className="space-y-2 text-sm">
              {gameSession.clientName && (
                <div className="flex justify-between border-b pb-2">
                  <span className="font-medium">Client:</span>
                  <span>{gameSession.clientName}</span>
                </div>
              )}
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium">Type:</span>
                <span>{gameSession.gameType}</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium">Durée:</span>
                <span>{gameSession.duration} minutes</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium">Tarif horaire:</span>
                <span>{gameSession.pricePerHour.toLocaleString('fr-FR')} FCFA</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium">Date:</span>
                <span>{new Date(gameSession.date).toLocaleDateString('fr-FR', { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="flex justify-between pt-4 text-lg font-bold">
                <span>Total:</span>
                <span>{gameSession.totalPrice.toLocaleString('fr-FR')} FCFA</span>
              </div>
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {/* Screen overlay */}
      <div className="fixed inset-0 bg-black/50 z-50 print:hidden" onClick={onClose} />
      
      {/* Receipt preview */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 print:hidden">
        <div className="bg-white rounded-lg shadow-2xl p-6 max-w-md w-full">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Aperçu du reçu</h2>
            <button onClick={onClose} className="text-slate-600 hover:text-slate-900">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div ref={receiptRef} className="border-2 border-dashed border-slate-300 p-6 rounded-lg">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold">Gestion Comptable</h2>
              <p className="text-sm text-slate-600">Système de caisse</p>
            </div>
            
            {renderReceiptContent()}
            
            <div className="mt-8 pt-4 border-t text-center text-xs text-slate-500">
              <p>Merci de votre visite !</p>
              <p className="mt-1">{new Date().toLocaleString('fr-FR')}</p>
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => window.print()}
              className="flex-1 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              Imprimer
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 transition-colors"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>

      {/* Print-only content */}
      <div className="hidden print:block">
        <div className="max-w-sm mx-auto p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold">Gestion Comptable</h2>
            <p className="text-sm text-slate-600">Système de caisse</p>
          </div>
          
          {renderReceiptContent()}
          
          <div className="mt-8 pt-4 border-t text-center text-xs text-slate-500">
            <p>Merci de votre visite !</p>
            <p className="mt-1">{new Date().toLocaleString('fr-FR')}</p>
          </div>
        </div>
      </div>
    </>
  );
}
