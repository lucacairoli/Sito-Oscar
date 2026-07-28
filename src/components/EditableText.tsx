import { useState, useRef, useEffect } from 'react';
import { useEditable } from '@/contexts/EditableContext';
import { Pencil, Check, X } from 'lucide-react';

interface EditableTextProps {
  contentKey: string;
  children?: React.ReactNode;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div' | 'label';
  multiline?: boolean;
}

export function EditableText({
  contentKey,
  children,
  className = '',
  as: Component = 'span',
  multiline = false,
}: EditableTextProps) {
  const { isEditMode, content, updateContent } = useEditable();
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  const displayValue = content[contentKey] || (typeof children === 'string' ? children : '');

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  const handleClick = () => {
    if (isEditMode && !isEditing) {
      setIsEditing(true);
      setEditValue(displayValue);
    }
  };

  const handleSave = () => {
    updateContent(contentKey, editValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditValue(displayValue);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !multiline) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  // In edit mode but not currently editing this element
  if (isEditMode && !isEditing) {
    return (
      <Component
        className={`relative group cursor-text ${className}`}
        onClick={handleClick}
      >
        <span className="relative">
          {displayValue}
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#ffb9a3] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
        </span>
        <span className="absolute -right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
          <Pencil className="w-3 h-3 text-[#ffb9a3]" />
        </span>
      </Component>
    );
  }

  // Currently editing
  if (isEditing) {
    return (
      <span className={`inline-flex items-center gap-2 ${className}`}>
        {multiline ? (
          <textarea
            ref={inputRef as React.RefObject<HTMLTextAreaElement>}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleSave}
            className="bg-white border-2 border-[#ffb9a3] rounded-lg px-3 py-2 text-[#272e48] min-w-[200px] min-h-[80px] resize-y focus:outline-none focus:ring-2 focus:ring-[#ffb9a3]/50"
          />
        ) : (
          <input
            ref={inputRef as React.RefObject<HTMLInputElement>}
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onBlur={handleSave}
            className="bg-white border-2 border-[#ffb9a3] rounded-lg px-3 py-1 text-[#272e48] min-w-[150px] focus:outline-none focus:ring-2 focus:ring-[#ffb9a3]/50"
          />
        )}
        <button
          onClick={handleSave}
          className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center hover:bg-green-600 transition-colors"
        >
          <Check className="w-3 h-3" />
        </button>
        <button
          onClick={handleCancel}
          className="w-6 h-6 rounded-full bg-red-500 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
        >
          <X className="w-3 h-3" />
        </button>
      </span>
    );
  }

  // Normal mode - just render the text
  return <Component className={className}>{displayValue}</Component>;
}

// Edit Mode Toggle Button
export function EditModeToggle() {
  const { isEditMode, toggleEditMode } = useEditable();

  return (
    <button
      onClick={toggleEditMode}
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 rounded-full shadow-lg transition-all duration-300 ${
        isEditMode
          ? 'bg-[#ffb9a3] text-[#272e48] hover:bg-[#ff9a7e]'
          : 'bg-[#272e48] text-white hover:bg-[#272e48]/90'
      }`}
    >
      <Pencil className="w-4 h-4" />
      <span className="text-sm font-medium">
        {isEditMode ? 'Fine Modifica' : 'Modifica Testi'}
      </span>
    </button>
  );
}
