import { MessageCircle, Phone } from 'lucide-react';

export function MobileQuickBar({ whatsappUrl, telHref }) {
  return (
    <nav
      aria-label="Accesos rápidos de contacto"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/97 backdrop-blur-md px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] shadow-[0_-8px_24px_-16px_rgba(15,61,76,0.3)] sm:hidden"
    >
      <div className="grid grid-cols-2 gap-3">
        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-primary px-3 text-sm font-semibold text-white"
          >
            <MessageCircle className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
            WhatsApp
          </a>
        )}
        {telHref && (
          <a
            href={telHref}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-primary/20 bg-surface px-3 text-sm font-semibold text-primary"
          >
            <Phone className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
            Llamar
          </a>
        )}
      </div>
    </nav>
  );
}

export default MobileQuickBar;
