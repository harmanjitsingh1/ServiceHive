import React, { useState, useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
import { MapPin, Loader2, Navigation } from 'lucide-react';

export function LocationAutocomplete({ 
  value, 
  onChange, 
  placeholder,
  className 
}: { 
  value: string, 
  onChange: (val: string) => void, 
  placeholder?: string,
  className?: string
}) {
  const [query, setQuery] = useState(value || '');
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (value !== query) {
      setQuery(value || '');
    }
  }, [value]);

  const fetchSuggestions = async (searchQuery: string) => {
    if (!searchQuery || searchQuery.length < 3) {
      setSuggestions([]);
      return;
    }
    
    setIsLoading(true);
    try {
      // Use OpenStreetMap Nominatim API for free geolocation search
      const response = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchQuery)}&format=json&addressdetails=1&limit=5`, {
        headers: {
          'Accept-Language': 'en-US,en;q=0.9'
        }
      });
      const data = await response.json();
      setSuggestions(data || []);
    } catch (error) {
      console.error('Error fetching locations:', error);
      setSuggestions([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    onChange(val); 
    setIsOpen(true);

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }

    debounceTimerRef.current = setTimeout(() => {
      fetchSuggestions(val);
    }, 500);
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const formatAddress = (item: any) => {
    const parts = [];
    if (item.address?.city || item.address?.town || item.address?.village) {
      parts.push(item.address.city || item.address.town || item.address.village);
    } else if (item.name) {
      parts.push(item.name);
    }
    if (item.address?.state) parts.push(item.address.state);
    if (item.address?.country) parts.push(item.address.country);
    return parts.join(', ');
  };

  return (
    <div ref={wrapperRef} className={`relative w-full ${className || ''}`}>
      <div className="relative">
        <Input
          value={query}
          onChange={handleInputChange}
          onFocus={() => {
            if (query && query.length >= 3 && suggestions.length === 0) {
              fetchSuggestions(query);
            }
            setIsOpen(true);
          }}
          placeholder={placeholder || "Search for location..."}
          className="pl-9"
        />
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      </div>
      
      {isOpen && (query.length >= 3) && (suggestions.length > 0 || isLoading) && (
        <div className="absolute z-50 w-full mt-1 bg-popover text-popover-foreground border rounded-md shadow-md overflow-hidden animate-in fade-in-0 zoom-in-95">
          {isLoading ? (
            <div className="flex items-center justify-center p-4">
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
              <span className="ml-2 text-sm text-muted-foreground">Searching details...</span>
            </div>
          ) : (
            <ul className="max-h-[300px] overflow-auto py-1">
              {suggestions.map((item) => {
                const formattedName = formatAddress(item);
                return (
                  <li
                    key={item.place_id}
                    className="flex flex-col px-4 py-2 text-sm cursor-pointer hover:bg-accent hover:text-accent-foreground"
                    onClick={() => {
                      setQuery(formattedName);
                      onChange(formattedName);
                      setIsOpen(false);
                    }}
                  >
                    <span className="font-medium text-foreground flex items-center truncate">
                      <Navigation className="h-3 w-3 mr-2 text-primary flex-shrink-0" />
                      {item.name || formattedName.split(',')[0]}
                    </span>
                    <span className="text-xs text-muted-foreground truncate ml-5">
                      {formattedName}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
