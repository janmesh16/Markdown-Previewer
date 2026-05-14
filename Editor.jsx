import React from 'react';
import '../styles/Editor.css';
import Toolbar from './Toolbar';

const Editor = ({ value, onChange, onInsert, editorRef }) => {
  return (
    <div className="editor-container panel">
      <Toolbar onInsert={onInsert} />
      <textarea
        ref={editorRef}
        className="editor-textarea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter your markdown here..."
        spellCheck="false"
      />
    </div>
  );
};

export default Editor;
