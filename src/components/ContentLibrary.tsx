import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/appStore';
import { formatDate, truncateText } from '@/lib/utils';
import { PayButton } from './PayButton';
import { FileText, Sparkles, Trash2, Copy, Share2, Lock } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { useState } from 'react';

export function ContentLibrary() {
  const { contents, notes, deleteContent, deleteNote } = useAppStore();
  const { toast } = useToast();
  const [unlockedContent, setUnlockedContent] = useState<Set<string>>(new Set());

  const handleCopy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    toast({
      title: 'Copied!',
      description: 'Content copied to clipboard',
    });
  };

  const handleShare = () => {
    toast({
      title: 'Share to Farcaster',
      description: 'Farcaster integration coming soon!',
    });
  };

  const handlePaymentSuccess = (contentId: string) => {
    setUnlockedContent(prev => new Set([...prev, contentId]));
  };

  const isContentUnlocked = (contentId: string) => {
    return unlockedContent.has(contentId);
  };

  return (
    <div className="space-y-6">
      {/* Generated Content */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Sparkles className="h-5 w-5" />
            <span>Generated Content</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {contents.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No generated content yet. Use the AI tools above to create drafts and summaries.
            </p>
          ) : (
            <div className="space-y-4">
              {contents.map((content) => (
                <div key={content.id} className="border rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      {content.type === 'draft' ? (
                        <FileText className="h-4 w-4" />
                      ) : (
                        <Sparkles className="h-4 w-4" />
                      )}
                      <span className="font-medium capitalize">{content.type}</span>
                      <span className="text-sm text-muted-foreground">
                        {formatDate(content.createdAt)}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      {content.price && !isContentUnlocked(content.id) ? (
                        <>
                          <Lock className="h-4 w-4 text-muted-foreground" />
                          <PayButton
                            variant="usdc"
                            amount={content.price}
                            onPaymentSuccess={() => handlePaymentSuccess(content.id)}
                          />
                        </>
                      ) : (
                        <>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleCopy(content.generatedContent)}
                          >
                            <Copy className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={handleShare}
                          >
                            <Share2 className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteContent(content.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Original:</p>
                      <p className="text-sm">
                        {truncateText(content.originalContent, 150)}
                      </p>
                    </div>
                    
                    {(!content.price || isContentUnlocked(content.id)) ? (
                      <div>
                        <p className="text-sm font-medium text-muted-foreground">Generated:</p>
                        <div className="bg-muted p-3 rounded text-sm">
                          {truncateText(content.generatedContent, 200)}
                        </div>
                      </div>
                    ) : (
                      <div className="bg-muted p-3 rounded text-sm text-center text-muted-foreground">
                        <Lock className="h-4 w-4 mx-auto mb-2" />
                        Pay {content.price} USDC to unlock this content
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Saved Notes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <FileText className="h-5 w-5" />
            <span>Saved Notes</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {notes.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No saved notes yet. Create your first note using the editor above.
            </p>
          ) : (
            <div className="space-y-3">
              {notes.map((note) => (
                <div key={note.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">
                      {formatDate(note.createdAt)}
                    </span>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleCopy(note.content)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteNote(note.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm whitespace-pre-wrap">
                    {truncateText(note.content, 300)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}