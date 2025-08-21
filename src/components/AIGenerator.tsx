import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useAI } from '@/hooks/useAI';
import { useAppStore } from '@/store/appStore';
import { useToast } from '@/components/ui/use-toast';
import { Sparkles, FileText, Copy, Share2 } from 'lucide-react';

interface AIGeneratorProps {
  variant: 'draft' | 'summary';
}

export function AIGenerator({ variant }: AIGeneratorProps) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const { generateDraft, generateSummary, loading, error } = useAI();
  const { addContent } = useAppStore();
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!input.trim()) return;

    try {
      const generated = variant === 'draft' 
        ? await generateDraft(input)
        : await generateSummary(input);
      
      setResult(generated);
      
      addContent({
        type: variant,
        originalContent: input,
        generatedContent: generated,
        status: 'completed'
      });

      toast({
        title: `${variant === 'draft' ? 'Draft' : 'Summary'} Generated`,
        description: 'Your AI-generated content is ready!',
      });
    } catch (err) {
      toast({
        title: 'Generation Failed',
        description: error || 'Failed to generate content',
        variant: 'destructive',
      });
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result);
    toast({
      title: 'Copied!',
      description: 'Content copied to clipboard',
    });
  };

  const handleShare = () => {
    // In a real app, this would integrate with Farcaster
    toast({
      title: 'Share to Farcaster',
      description: 'Farcaster integration coming soon!',
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          {variant === 'draft' ? <FileText className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
          <span>
            {variant === 'draft' ? 'AI Blog Draft Generator' : 'AI Content Summarizer'}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder={
            variant === 'draft'
              ? 'Paste your raw notes or ideas to transform into a blog post...'
              : 'Paste the content you want to summarize...'
          }
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="min-h-[120px]"
        />
        
        <Button 
          onClick={handleGenerate} 
          disabled={!input.trim() || loading}
          className="w-full"
        >
          <Sparkles className="h-4 w-4 mr-2" />
          {loading 
            ? `Generating ${variant}...` 
            : `Generate ${variant === 'draft' ? 'Blog Draft' : 'Summary'}`
          }
        </Button>

        {result && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">Generated {variant === 'draft' ? 'Draft' : 'Summary'}:</h4>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={handleCopy}>
                  <Copy className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={handleShare}>
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            <div className="bg-muted p-4 rounded-md">
              <pre className="whitespace-pre-wrap text-sm font-mono">
                {result}
              </pre>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}