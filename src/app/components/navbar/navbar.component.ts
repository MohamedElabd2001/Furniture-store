import { Component, OnInit, HostListener } from '@angular/core';
import { ThemeService } from '../../services/theme.service';

@Component({
    selector: 'app-navbar',
    templateUrl: './navbar.component.html',
    styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
    isDarkMode = false;
    isScrolled = false;
    isMobileMenuOpen = false;

    constructor(private themeService: ThemeService) { }

    ngOnInit(): void {
        this.themeService.isDarkMode.subscribe(isDark => {
            this.isDarkMode = isDark;
        });
    }

    @HostListener('window:scroll', [])
    onWindowScroll(): void {
        this.isScrolled = window.scrollY > 20;
    }

    toggleTheme(): void {
        this.themeService.toggleTheme();
    }

    toggleMobileMenu(): void {
        this.isMobileMenuOpen = !this.isMobileMenuOpen;
    }

    closeMobileMenu(): void {
        this.isMobileMenuOpen = false;
    }
}
