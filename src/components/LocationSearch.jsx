import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin } from 'lucide-react';
import { locationsWithSlugs } from '@/data/locationsData';
import { Input } from '@/components/ui/input';

const LocationSearch = ({ placeholder = "Search for a town or city..." }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (query.trim().length > 0) {
      const lowercaseQuery = query.toLowerCase();
      // Filter by first letter(s)
      const filtered = locationsWithSlugs
        .filter(loc => loc.name.toLowerCase().startsWith(lowercaseQuery))
        .sort((a, b) => a.name.localeCompare(b.name));
      
      setResults(filtered);
      setIsOpen(true);
    } else {
      setResults([]);
      setIsOpen(false);
    }
  }, [query]);

  const handleSelect = (slug) => {
    setIsOpen(false);
    setQuery('');
    navigate(`/locations/${slug}`);
  };

  const highlightMatch = (text, match) => {
    if (!match) return text;
    const startIndex = text.toLowerCase().indexOf(match.toLowerCase());
    if (startIndex !== 0) return text;
    
    const matchedPart = text.substring(0, match.length);
    const restPart = text.substring(match.length);
    
    return (
      <span>
        <span className="text-primary font-bold">{matchedPart}</span>
        {restPart}
      </span>
    );
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md mx-auto">
      <div className="relative group">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-primary group-focus-within:text-accent transition-colors" />
        <Input
          type="text"
          className="w-full pl-10 pr-4 py-6 bg-[#121212] text-[#F0F0F0] border-primary rounded-lg shadow-[0_0_10px_rgba(0,123,255,0.3)] focus:ring-0 focus:border-accent focus:shadow-[0_0_15px_hsl(var(--accent))] transition-all duration-300 text-lg"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => { if (query.trim().length > 0) setIsOpen(true); }}
        />
      </div>

      {isOpen && (
        <div className="absolute z-50 w-full mt-2 bg-[#0A0A0A] rounded-lg shadow-[0_10px_25px_rgba(0,123,255,0.4)] border border-primary max-h-80 overflow-y-auto">
          {results.length > 0 ? (
            <>
              <div className="px-4 py-2 border-b border-primary/20 text-xs text-gray-400">
                Showing {results.length} result{results.length !== 1 ? 's' : ''}
              </div>
              <ul className="py-2">
                {results.map((loc) => (
                  <li key={loc.slug}>
                    <button
                      className="w-full text-left px-4 py-3 hover:bg-[#121212] flex items-center space-x-3 transition-colors group border-l-2 border-transparent hover:border-accent"
                      onClick={() => handleSelect(loc.slug)}
                    >
                      <MapPin className="w-5 h-5 text-primary group-hover:text-accent flex-shrink-0 transition-colors" />
                      <div>
                        <span className="block font-medium text-white group-hover:text-accent transition-colors">
                          {highlightMatch(loc.name, query)}
                        </span>
                        <span className="block text-xs text-gray-400 truncate">
                          Services available: {loc.services.length}
                        </span>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="px-4 py-6 text-center text-gray-400">
              No locations found starting with "{query}"
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default LocationSearch;