import { AppFrame } from './components/AppFrame';
import { NoteEditor } from './components/NoteEditor';
import { AIGenerator } from './components/AIGenerator';
import { ContentLibrary } from './components/ContentLibrary';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Toaster } from '@/components/ui/toaster';
import { useAccount } from 'wagmi';
import { useAppStore } from './store/appStore';
import { useEffect } from 'react';

function App() {
  const { address } = useAccount();
  const { setUser } = useAppStore();

  useEffect(() => {
    if (address) {
      setUser({ walletAddress: address });
    }
  }, [address, setUser]);

  return (
    <AppFrame>
      <div className="space-y-8">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold text-balance">
            Transform Your Ideas Into Engaging Content
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Use AI to turn your raw notes into polished blog posts, create summaries, 
            and monetize your content with seamless USDC micro-transactions.
          </p>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="create" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="create">Create Notes</TabsTrigger>
            <TabsTrigger value="generate">AI Tools</TabsTrigger>
            <TabsTrigger value="library">My Content</TabsTrigger>
          </TabsList>

          <TabsContent value="create" className="space-y-6">
            <NoteEditor variant="richText" />
          </TabsContent>

          <TabsContent value="generate" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <AIGenerator variant="draft" />
              <AIGenerator variant="summary" />
            </div>
          </TabsContent>

          <TabsContent value="library" className="space-y-6">
            <ContentLibrary />
          </TabsContent>
        </Tabs>

        {/* Features Grid */}
        <div className="grid gap-6 md:grid-cols-3 mt-16">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
              <FileText className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold">Smart Organization</h3>
            <p className="text-sm text-muted-foreground">
              Keep your ideas organized and easily accessible with our clean, minimal interface.
            </p>
          </div>

          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto">
              <Sparkles className="h-6 w-6 text-accent" />
            </div>
            <h3 className="font-semibold">AI-Powered Creation</h3>
            <p className="text-sm text-muted-foreground">
              Transform raw thoughts into polished content with advanced AI assistance.
            </p>
          </div>

          <div className="text-center space-y-2">
            <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mx-auto">
              <DollarSign className="h-6 w-6 text-secondary-foreground" />
            </div>
            <h3 className="font-semibold">Micro-Monetization</h3>
            <p className="text-sm text-muted-foreground">
              Monetize your content with seamless USDC transactions and on-chain payments.
            </p>
          </div>
        </div>
      </div>
      
      <Toaster />
    </AppFrame>
  );
}

export default App;