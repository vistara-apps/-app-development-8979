import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store/appStore';
import { Save, Plus } from 'lucide-react';

interface NoteEditorProps {
  variant?: 'richText' | 'markdown';
}

export function NoteEditor({ variant = 'richText' }: NoteEditorProps) {
  const { currentNote, setCurrentNote, addNote } = useAppStore();
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!currentNote.trim()) return;
    
    setIsSaving(true);
    addNote(currentNote);
    setCurrentNote('');
    setIsSaving(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.ctrlKey && e.key === 's') {
      e.preventDefault();
      handleSave();
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Plus className="h-5 w-5" />
          <span>New Note</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="Start writing your thoughts and ideas..."
          value={currentNote}
          onChange={(e) => setCurrentNote(e.target.value)}
          onKeyDown={handleKeyDown}
          className="min-h-[200px] resize-none"
        />
        <div className="flex justify-between items-center">
          <p className="text-sm text-muted-foreground">
            {variant === 'markdown' ? 'Markdown supported' : 'Rich text editing'}
            {' • '}
            Ctrl+S to save
          </p>
          <Button 
            onClick={handleSave} 
            disabled={!currentNote.trim() || isSaving}
            className="flex items-center space-x-2"
          >
            <Save className="h-4 w-4" />
            <span>{isSaving ? 'Saving...' : 'Save Note'}</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}