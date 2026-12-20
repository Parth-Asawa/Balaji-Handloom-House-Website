import React, { createContext, useContext, useState, useEffect } from 'react';
import { CatalogProduct, buildWhatsAppUrl } from '../data/catalog';

interface EnquiryContextType {
  shortlist: CatalogProduct[];
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
  toggleShortlist: (product: CatalogProduct) => void;
  isShortlisted: (id: string) => boolean;
  clearShortlist: () => void;
  shortlistWhatsAppUrl: string;
}

const EnquiryContext = createContext<EnquiryContextType>({
  shortlist: [],
  isDrawerOpen: false,
  setIsDrawerOpen: () => {},
  toggleShortlist: () => {},
  isShortlisted: () => false,
  clearShortlist: () => {},
  shortlistWhatsAppUrl: '',
});

const STORAGE_KEY = 'balaji_website_shortlist';

export const EnquiryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [shortlist, setShortlist] = useState<CatalogProduct[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch {}
    return [];
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(shortlist));
    } catch {}
  }, [shortlist]);

  const toggleShortlist = (product: CatalogProduct) => {
    setShortlist((prev) =>
      prev.some((p) => p.id === product.id)
        ? prev.filter((p) => p.id !== product.id)
        : [...prev, product]
    );
  };

  const isShortlisted = (id: string) => shortlist.some((p) => p.id === id);
  const clearShortlist = () => setShortlist([]);

  const shortlistWhatsAppUrl =
    shortlist.length === 0
      ? buildWhatsAppUrl('Namaste Balaji Handloom House! Please share your latest catalogue & prices.')
      : buildWhatsAppUrl(
          `Namaste Balaji Handloom House! I shortlisted these items on your website:\n\n${shortlist
            .map((p, idx) => `${idx + 1}. ${p.name} (${p.fabric})`)
            .join('\n')}\n\nPlease share available colors, photos & prices!`
        );

  return (
    <EnquiryContext.Provider
      value={{
        shortlist,
        isDrawerOpen,
        setIsDrawerOpen,
        toggleShortlist,
        isShortlisted,
        clearShortlist,
        shortlistWhatsAppUrl,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
};

export const useEnquiry = () => useContext(EnquiryContext);
