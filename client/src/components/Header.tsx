import React from 'react';

interface HeaderProps {
  onAddContact: () => void;
  onSearch: (query: string) => void;
  searchQuery: string;
}

const Header: React.FC<HeaderProps> = ({ onAddContact, onSearch, searchQuery }) => {
  return (
    <header className="header">
      <div className="header-content">
        <h1>Contact Manager</h1>
        <div className="search-container">
          <input
            type="text"
            placeholder="Search contacts..."
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
            className="search-input"
          />
          <button onClick={onAddContact} className="add-button">
            + Add Contact
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
