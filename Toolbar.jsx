import React from 'react';
import { 
  FaBold, FaItalic, FaHeading, FaLink, FaImage, 
  FaCode, FaListUl, FaListOl, FaQuoteLeft, FaMinus 
} from 'react-icons/fa';
import '../styles/Toolbar.css';

const Toolbar = ({ onInsert }) => {
  return (
    <div className="toolbar">
      <button className="toolbar-btn" onClick={() => onInsert('heading')} title="Heading">
        <FaHeading />
      </button>
      <button className="toolbar-btn" onClick={() => onInsert('bold')} title="Bold">
        <FaBold />
      </button>
      <button className="toolbar-btn" onClick={() => onInsert('italic')} title="Italic">
        <FaItalic />
      </button>
      <div className="toolbar-divider"></div>
      <button className="toolbar-btn" onClick={() => onInsert('quote')} title="Blockquote">
        <FaQuoteLeft />
      </button>
      <button className="toolbar-btn" onClick={() => onInsert('code')} title="Code Block">
        <FaCode />
      </button>
      <button className="toolbar-btn" onClick={() => onInsert('link')} title="Link">
        <FaLink />
      </button>
      <button className="toolbar-btn" onClick={() => onInsert('image')} title="Image">
        <FaImage />
      </button>
      <div className="toolbar-divider"></div>
      <button className="toolbar-btn" onClick={() => onInsert('ul')} title="Unordered List">
        <FaListUl />
      </button>
      <button className="toolbar-btn" onClick={() => onInsert('ol')} title="Ordered List">
        <FaListOl />
      </button>
      <button className="toolbar-btn" onClick={() => onInsert('hr')} title="Horizontal Rule">
        <FaMinus />
      </button>
    </div>
  );
};

export default Toolbar;
