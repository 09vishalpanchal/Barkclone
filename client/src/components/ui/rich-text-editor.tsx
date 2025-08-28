import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Bold, 
  Italic, 
  Underline, 
  List, 
  ListOrdered, 
  Link,
  Heading1,
  Heading2,
  Heading3
} from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export function RichTextEditor({ value, onChange, placeholder, className }: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [isEditorFocused, setIsEditorFocused] = useState(false);

  useEffect(() => {
    if (editorRef.current && value !== editorRef.current.innerHTML) {
      editorRef.current.innerHTML = value || '';
    }
  }, [value]);

  const execCommand = (command: string, value?: string) => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
    editorRef.current?.focus();
  };

  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Handle Ctrl+B for bold
    if (e.ctrlKey && e.key === 'b') {
      e.preventDefault();
      execCommand('bold');
    }
    // Handle Ctrl+I for italic
    if (e.ctrlKey && e.key === 'i') {
      e.preventDefault();
      execCommand('italic');
    }
    // Handle Ctrl+U for underline
    if (e.ctrlKey && e.key === 'u') {
      e.preventDefault();
      execCommand('underline');
    }
  };

  const toolbarButtons = [
    { command: 'bold', icon: Bold, label: 'Bold' },
    { command: 'italic', icon: Italic, label: 'Italic' },
    { command: 'underline', icon: Underline, label: 'Underline' },
    { command: 'formatBlock', value: 'h1', icon: Heading1, label: 'Heading 1' },
    { command: 'formatBlock', value: 'h2', icon: Heading2, label: 'Heading 2' },
    { command: 'formatBlock', value: 'h3', icon: Heading3, label: 'Heading 3' },
    { command: 'insertUnorderedList', icon: List, label: 'Bullet List' },
    { command: 'insertOrderedList', icon: ListOrdered, label: 'Numbered List' },
  ];

  return (
    <div className={`rich-text-editor border border-gray-300 rounded-md ${className}`}>
      {/* Toolbar */}
      <div className="flex items-center gap-1 p-2 border-b border-gray-200 bg-gray-50 rounded-t-md">
        {toolbarButtons.map((button) => {
          const IconComponent = button.icon;
          return (
            <Button
              key={button.command + (button.value || '')}
              type="button"
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onMouseDown={(e) => {
                e.preventDefault();
                execCommand(button.command, button.value);
              }}
              title={button.label}
            >
              <IconComponent className="h-4 w-4" />
            </Button>
          );
        })}
      </div>

      {/* Editor */}
      <div
        ref={editorRef}
        contentEditable
        className="min-h-[120px] p-3 outline-none focus:ring-0"
        onInput={handleInput}
        onFocus={() => setIsEditorFocused(true)}
        onBlur={() => setIsEditorFocused(false)}
        onKeyDown={handleKeyDown}
        style={{
          whiteSpace: 'pre-wrap',
        }}
        data-placeholder={placeholder}
        suppressContentEditableWarning={true}
      />

      {/* Custom styles for placeholder */}
      <style dangerouslySetInnerHTML={{
        __html: `
          .rich-text-editor [contenteditable]:empty:before {
            content: attr(data-placeholder);
            color: #9ca3af;
            pointer-events: none;
          }
          .rich-text-editor [contenteditable]:focus:before {
            content: none;
          }
          .rich-text-editor h1 { font-size: 1.5rem; font-weight: bold; margin: 0.5rem 0; }
          .rich-text-editor h2 { font-size: 1.25rem; font-weight: bold; margin: 0.4rem 0; }
          .rich-text-editor h3 { font-size: 1.1rem; font-weight: bold; margin: 0.3rem 0; }
          .rich-text-editor ul, .rich-text-editor ol { margin: 0.5rem 0; padding-left: 1.5rem; }
          .rich-text-editor li { margin: 0.25rem 0; }
          .rich-text-editor p { margin: 0.5rem 0; }
        `
      }} />
    </div>
  );
}