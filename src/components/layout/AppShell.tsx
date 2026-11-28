import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CreditCard, Radio } from 'lucide-react';

interface AppShellProps {
  children: ReactNode;
  hideNav?: boolean;
}

export function AppShell({ children, hideNav = false }: AppShellProps) {
  const { pathname } = useLocation();
  const isScanActive = pathname === '/scan' || pathname.startsWith('/book/');
  const isCardsActive = pathname === '/cards';

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-[#f7f3ea] text-[#24352e] shadow-[0_0_40px_-20px_rgba(32,59,50,0.22)] sm:border-x sm:border-[#ded6c8]">
      <div className={hideNav ? 'flex-1' : 'flex-1 pb-[calc(5.75rem+env(safe-area-inset-bottom))]'}>
        {children}
      </div>

      {!hideNav && (
        <nav
          aria-label="Navegación principal"
          className="fixed right-0 bottom-0 left-0 z-30 mx-auto w-full max-w-md border-t border-[#ded6c8] bg-[#f7f3ea]/92 px-4 pt-2 pb-[calc(0.65rem+env(safe-area-inset-bottom))] backdrop-blur-md"
        >
          <div className="grid grid-cols-2 items-center gap-2.5">
            <Link
              to="/scan"
              className={`flex min-h-12 items-center justify-center gap-2 rounded-2xl px-4 text-xs font-semibold transition-all active:scale-[0.98] ${
                isScanActive
                  ? 'bg-[#203b32] text-[#fbf8f0] shadow-[0_10px_20px_-14px_rgba(32,59,50,0.85)]'
                  : 'text-[#52645a] hover:bg-[#ece4d5]/70 hover:text-[#203b32]'
              }`}
            >
              <Radio className="h-4 w-4" strokeWidth={1.9} />
              <span>Lector</span>
            </Link>

            <Link
              to="/cards"
              className={`flex min-h-12 items-center justify-center gap-2 rounded-2xl px-4 text-xs font-semibold transition-all active:scale-[0.98] ${
                isCardsActive
                  ? 'bg-[#203b32] text-[#fbf8f0] shadow-[0_10px_20px_-14px_rgba(32,59,50,0.85)]'
                  : 'text-[#52645a] hover:bg-[#ece4d5]/70 hover:text-[#203b32]'
              }`}
            >
              <CreditCard className="h-4 w-4" strokeWidth={1.9} />
              <span>Tarjetas</span>
            </Link>
          </div>
        </nav>
      )}
    </div>
  );
}
