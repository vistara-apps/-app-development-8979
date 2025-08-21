import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Sparkles, FileText, DollarSign } from 'lucide-react';

interface AppFrameProps {
  children: React.ReactNode;
}

export function AppFrame({ children }: AppFrameProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-6 w-6 text-accent" />
              <h1 className="text-xl font-semibold text-foreground">AgentFlow</h1>
              <span className="text-sm text-muted-foreground">
                AI Notes to Blog
              </span>
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      <main className="container max-w-4xl mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="border-t border-border bg-card mt-16">
        <div className="container max-w-4xl mx-auto px-4 py-6">
          <div className="flex items-center justify-center space-x-6 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span>AI-Powered Content</span>
            </div>
            <div className="flex items-center space-x-2">
              <DollarSign className="h-4 w-4" />
              <span>USDC Micro-transactions</span>
            </div>
            <div className="flex items-center space-x-2">
              <Sparkles className="h-4 w-4" />
              <span>Farcaster Integration</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}