import React, { useMemo } from 'react';
import { marked } from 'marked';
import DOMPurify from 'dompurify';
import hljs from 'highlight.js';
import '../styles/Preview.css';

// Configure marked with highlight.js
marked.setOptions({
  highlight: function (code, lang) {
    const language = hljs.getLanguage(lang) ? lang : 'plaintext';
    return hljs.highlight(code, { language }).value;
  },
  breaks: true,
  gfm: true,
});

const Preview = ({ markdown }) => {
  const getSanitizedHtml = useMemo(() => {
    // Parse markdown to HTML
    const rawHtml = marked.parse(markdown || '');
    // Sanitize HTML
    return DOMPurify.sanitize(rawHtml);
  }, [markdown]);

  return (
    <div className="preview-container panel">
      <div className="preview-header">
        Live Preview
      </div>
      <div 
        className="preview-content"
        dangerouslySetInnerHTML={{ __html: getSanitizedHtml }}
      />
    </div>
  );
};

export default Preview;
