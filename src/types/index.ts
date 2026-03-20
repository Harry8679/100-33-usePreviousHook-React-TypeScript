// Types pour previous - AUCUN ANY

export interface FormData {
  username: string;
  email: string;
  bio: string;
}

export interface SearchResult {
  id: string;
  query: string;
  timestamp: Date;
  resultsCount: number;
}

export interface ColorHistory {
  color: string;
  timestamp: Date;
}