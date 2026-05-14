import { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import Editor from './components/Editor';
import Preview from './components/Preview';
import './styles/App.css';

const DEFAULT_MARKDOWN = `# The Gentleman's Game: A Deep Dive into Cricket

Cricket is a bat-and-ball game played between two teams of eleven players on a field at the centre of which is a 22-yard (20-metre) pitch with a wicket at each end, comprising two bails balanced on three stumps.

## The Formats

The sport is played in three primary formats, each demanding a distinct set of skills and strategies:

1. **Test Cricket**: The purest form of the game, played over five days. It tests the endurance, technique, and mental fortitude of players. 
2. **One Day Internationals (ODIs)**: Introduced in the 1970s, this format is limited to 50 overs per side, typically lasting an entire day.
3. **Twenty20 (T20)**: The most modern and explosive format, limited to 20 overs per side. It usually concludes in about three hours.

### Key Terminology

- **Googly**: A delivery bowled by a right-arm leg spinner that turns the opposite way to a normal leg break.
- **Yorker**: A ball bowled so that it pitches immediately under the bat.
- **Reverse Swing**: A phenomenon where an older cricket ball swings in the opposite direction to its conventional swing.

## Strategic Nuances

Cricket is often compared to a game of chess played on a field. The captain's role is paramount, requiring constant tactical adjustments.

> "Cricket is a most precarious profession; it is called a team game but, in fact, no one is so lonely as a batsman facing a bowler supported by ten fieldsmen and observed by two umpires to ensure that his error does not go unpunished."
> — John Arlott

### The Art of Spin Bowling

Spin bowling relies on imparting rotation to the ball, causing it to deviate upon pitching.

\`\`\`javascript
// A simple model of a spinner's strategy
function bowlDelivery(pitchCondition, batterWeakness) {
  if (pitchCondition === 'dusty' && batterWeakness === 'turning ball') {
    return 'Off-break aimed at rough patch';
  } else if (batterWeakness === 'flighted deliveries') {
    return 'Looped delivery dipping on the toes';
  }
  return 'Stock delivery on off-stump';
}
\`\`\`

## Major Tournaments

| Tournament | Format | Frequency |
| ---------- | ------ | --------- |
| ICC Cricket World Cup | ODI | Every 4 years |
| ICC T20 World Cup | T20I | Every 2 years |
| The Ashes | Test | Every 2 years (approx) |
| World Test Championship | Test | Every 2 years (Final) |

## The Global Phenomenon

Today, cricket boasts a massive following, particularly in the Indian subcontinent, the UK, Australia, and parts of Africa. 

![Cricket Pitch Layout](https://upload.wikimedia.org/wikipedia/commons/c/cb/Cricket_pitch.svg)

Whether you enjoy the slow burn of a Test match or the frantic energy of a T20, cricket's complex tapestry of rules, statistics, and history offers endless fascination.

[Visit the Official ICC Cricket Website](https://www.icc-cricket.com/)
`;

function App() {
  const [markdown, setMarkdown] = useState(() => {
    const saved = localStorage.getItem('markdown-content-v4');
    return saved !== null ? saved : DEFAULT_MARKDOWN;
  });
  
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('markdown-theme') || 'dark';
  });

  const editorRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('markdown-content-v4', markdown); // Auto-save markdown content
  }, [markdown]);

  useEffect(() => {
    localStorage.setItem('markdown-theme', theme); // Handle theme changes
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleClear = () => {
    setMarkdown('');
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([markdown], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = 'document.md';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleInsert = (type) => {
    const textarea = editorRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = markdown.substring(start, end);
    
    let syntax = '';
    let offset = 0; // Where to put the cursor after insertion
    
    switch (type) {
      case 'bold':
        syntax = `**${selectedText || 'bold text'}**`;
        offset = selectedText ? syntax.length : 2;
        break;
      case 'italic':
        syntax = `_${selectedText || 'italic text'}_`;
        offset = selectedText ? syntax.length : 1;
        break;
      case 'heading':
        syntax = `\n### ${selectedText || 'Heading'}\n`;
        offset = selectedText ? syntax.length : 5;
        break;
      case 'quote':
        syntax = `\n> ${selectedText || 'Blockquote'}\n`;
        offset = selectedText ? syntax.length : 3;`ˀˀ`
        break;
      case 'code':
        syntax = selectedText.includes('\\n') 
          ? '\\n```\\n' + (selectedText || 'code block') + '\\n```\\n'
          : '`' + (selectedText || 'inline code') + '`';
        offset = selectedText ? syntax.length : 1;
        break;
      case 'link':
        syntax = `[${selectedText || 'link text'}](url)`;
        offset = selectedText ? syntax.length : 1;
        break;
      case 'image':
        syntax = `![${selectedText || 'alt text'}](image_url)`;
        offset = selectedText ? syntax.length : 2;
        break;
      case 'ul':
        syntax = `\n- ${selectedText || 'List item'}\n`;
        offset = selectedText ? syntax.length : 3;
        break;
      case 'ol':
        syntax = `\n1. ${selectedText || 'List item'}\n`;
        offset = selectedText ? syntax.length : 4;
        break;
      case 'hr':
        syntax = `\n---\n`;
        offset = syntax.length;
        break;
      default:
        break;
    }

    const newMarkdown = markdown.substring(0, start) + syntax + markdown.substring(end);
    setMarkdown(newMarkdown);

    // Set cursor position back
    setTimeout(() => {
      textarea.focus();
      if (!selectedText && offset > 0) {
        textarea.setSelectionRange(start + offset, start + syntax.length - (syntax.length - offset - (selectedText ? 0 : 2))); // Basic approximation
      }
    }, 0);
  };

  const wordCount = markdown.trim() === '' ? 0 : markdown.trim().split(/\\s+/).length;
  const charCount = markdown.length;

  return (
    <div className="app-container">
      <Header 
        wordCount={wordCount}
        charCount={charCount}
        theme={theme}
        toggleTheme={toggleTheme}
        onClear={handleClear}
        onDownload={handleDownload}
      />
      <main className="main-content">
        <Editor 
          value={markdown} 
          onChange={setMarkdown} 
          onInsert={handleInsert}
          editorRef={editorRef}
        />
        <Preview markdown={markdown} />
      </main>
    </div>
  );
}

export default App;
