import { Portfolio, defaultPortfolio } from './portfolio-schema';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'portfolio_data';
const PORTFOLIO_ID_KEY = 'portfolio_id';

// Get portfolio from localStorage
export function getPortfolio(): Portfolio {
  if (typeof window === 'undefined') {
    return { ...defaultPortfolio, id: uuidv4() };
  }

  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const portfolio = JSON.parse(stored) as Portfolio;
      return portfolio;
    } catch (error) {
      console.error('Failed to parse portfolio data:', error);
      return { ...defaultPortfolio, id: uuidv4() };
    }
  }

  const newPortfolio = { ...defaultPortfolio, id: uuidv4() };
  savePortfolio(newPortfolio);
  return newPortfolio;
}

// Save portfolio to localStorage
export function savePortfolio(portfolio: Portfolio): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(portfolio));
    localStorage.setItem(PORTFOLIO_ID_KEY, portfolio.id);
  } catch (error) {
    console.error('Failed to save portfolio:', error);
  }
}

// Get portfolio by ID (for public view)
export function getPortfolioById(id: string): Portfolio | null {
  const portfolio = getPortfolio();
  if (portfolio.id === id) {
    return portfolio;
  }
  return null;
}

// Clear all portfolio data
export function clearPortfolio(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(PORTFOLIO_ID_KEY);
}

// Export portfolio as JSON
export function exportPortfolioAsJSON(portfolio: Portfolio): string {
  return JSON.stringify(portfolio, null, 2);
}

// Import portfolio from JSON
export function importPortfolioFromJSON(jsonString: string): Portfolio | null {
  try {
    const data = JSON.parse(jsonString);
    // Validate basic structure
    if (data.id && data.lastUpdated) {
      return data as Portfolio;
    }
    return null;
  } catch (error) {
    console.error('Failed to import portfolio:', error);
    return null;
  }
}

// Generate unique ID for attachments/entries
export function generateId(): string {
  return uuidv4();
}
