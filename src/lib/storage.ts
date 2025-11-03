import { seedData } from './mockData';

const STORAGE_KEY = 'livia_app_data';
const CURRENT_USER_KEY = 'livia_current_user';
const PERSISTENCE_KEY = 'livia_persistence_enabled';

export class StorageManager {
  static isPersistenceEnabled(): boolean {
    const value = localStorage.getItem(PERSISTENCE_KEY);
    return value !== 'false'; // Default to true
  }

  static setPersistence(enabled: boolean): void {
    localStorage.setItem(PERSISTENCE_KEY, enabled.toString());
  }

  static initializeData(): void {
    const existingData = localStorage.getItem(STORAGE_KEY);
    if (!existingData) {
      this.saveData(seedData);
    }
  }

  static reloadSeedData(): void {
    this.saveData(seedData);
  }

  static getData<T>(key: keyof typeof seedData): T[] {
    if (!this.isPersistenceEnabled()) {
      return seedData[key] as T[];
    }

    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      this.initializeData();
      return seedData[key] as T[];
    }

    const parsed = JSON.parse(data);
    return parsed[key] || [];
  }

  static saveData(data: any): void {
    if (this.isPersistenceEnabled()) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
  }

  static updateData<T>(key: keyof typeof seedData, items: T[]): void {
    if (!this.isPersistenceEnabled()) return;

    const data = localStorage.getItem(STORAGE_KEY);
    const parsed = data ? JSON.parse(data) : seedData;
    parsed[key] = items;
    this.saveData(parsed);
  }

  static addItem<T extends { id: string }>(key: keyof typeof seedData, item: T): void {
    const items = this.getData<T>(key);
    items.push(item);
    this.updateData(key, items);
  }

  static updateItem<T extends { id: string }>(
    key: keyof typeof seedData,
    id: string,
    updates: Partial<T>
  ): void {
    const items = this.getData<T>(key);
    const index = items.findIndex((item) => item.id === id);
    if (index !== -1) {
      items[index] = { ...items[index], ...updates } as T;
      this.updateData(key, items);
    }
  }

  static deleteItem(key: keyof typeof seedData, id: string): void {
    const items = this.getData<any>(key);
    const filtered = items.filter((item: any) => item.id !== id);
    this.updateData(key, filtered);
  }

  static getCurrentUser(): any {
    const userId = localStorage.getItem(CURRENT_USER_KEY);
    if (!userId) return null;

    const users = this.getData<any>('users');
    return users.find((u: any) => u.id === userId) || null;
  }

  static setCurrentUser(userId: string): void {
    localStorage.setItem(CURRENT_USER_KEY, userId);
  }

  static clearCurrentUser(): void {
    localStorage.removeItem(CURRENT_USER_KEY);
  }

  static clearAllData(): void {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(CURRENT_USER_KEY);
  }
}

