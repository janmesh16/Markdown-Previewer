import React from 'react';
import { FaMarkdown, FaMoon, FaSun, FaTrashAlt, FaDownload } from 'react-icons/fa';
import '../styles/Header.css';

const Header = ({ wordCount, charCount, theme, toggleTheme, onClear, onDownload }) => {
  return (
    <header className="header">
      <div className="header-brand">
        <FaMarkdown />
        <span>Markdown Previewer</span>
      </div>
      
      <div className="header-actions">
        <div className="stats">
          <span>{wordCount} words</span>
          <span>{charCount} chars</span>
        </div>
        
        <button 
          className="icon-btn" 
          onClick={toggleTheme} 
          title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        >
          {theme === 'light' ? <FaMoon /> : <FaSun />}
        </button>
        
        <button className="icon-btn" onClick={onClear} title="Clear Editor">
          <FaTrashAlt />
        </button>
        
        <button className="btn-primary" onClick={onDownload} title="Download .md">
          <FaDownload /> Download
        </button>
      </div>
    </header>
  );
};

export default Header;
