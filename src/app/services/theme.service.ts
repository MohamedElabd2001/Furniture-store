import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class ThemeService {
    private readonly THEME_KEY = 'furniture-app-theme';
    private isDarkMode$ = new BehaviorSubject<boolean>(this.getInitialTheme());

    constructor() {
        this.applyTheme(this.isDarkMode$.value);
    }

    get isDarkMode() {
        return this.isDarkMode$.asObservable();
    }

    get currentTheme(): boolean {
        return this.isDarkMode$.value;
    }

    toggleTheme(): void {
        const newTheme = !this.isDarkMode$.value;
        this.isDarkMode$.next(newTheme);
        this.applyTheme(newTheme);
        this.saveTheme(newTheme);
    }

    private getInitialTheme(): boolean {
        const savedTheme = localStorage.getItem(this.THEME_KEY);
        if (savedTheme !== null) {
            return savedTheme === 'dark';
        }
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    private applyTheme(isDark: boolean): void {
        if (isDark) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.removeAttribute('data-theme');
        }
    }

    private saveTheme(isDark: boolean): void {
        localStorage.setItem(this.THEME_KEY, isDark ? 'dark' : 'light');
    }
}
