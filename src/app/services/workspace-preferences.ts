import { effect, Injectable, signal } from '@angular/core';

export interface WorkspacePreferences {
  compact: boolean;
  notifications: boolean;
}

const DEFAULT_PREFERENCES: WorkspacePreferences = { compact: false, notifications: true };

@Injectable({ providedIn: 'root' })
export class WorkspacePreferencesService {
  readonly preferences = signal(this.read());
  private readonly savedCompact = signal(this.preferences().compact);

  constructor() {
    effect(() => {
      document.documentElement.dataset['compact'] = String(this.savedCompact());
    });
  }

  save(preferences: WorkspacePreferences): void {
    this.preferences.set(preferences);
    localStorage.setItem('employee-management-preferences', JSON.stringify(preferences));
    this.savedCompact.set(preferences.compact);
  }

  private read(): WorkspacePreferences {
    try {
      const saved = localStorage.getItem('employee-management-preferences');
      return saved ? { ...DEFAULT_PREFERENCES, ...(JSON.parse(saved) as Partial<WorkspacePreferences>) } : DEFAULT_PREFERENCES;
    } catch {
      return DEFAULT_PREFERENCES;
    }
  }
}
