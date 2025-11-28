export enum AppMode {
  TEXT = 'text',
  IMAGE = 'image',
  TRENDING = 'trending',
}

export interface HashtagGroup {
  category: string;
  tags: string[];
}

export interface GeneratedResult {
  groups: HashtagGroup[];
  totalCount: number;
}

export interface SelectionState {
  [tag: string]: boolean;
}

export interface UserPreferences {
  includeMix: boolean;
  quantity: 'low' | 'medium' | 'high';
}
