import { defineStore } from 'pinia';

export const useAppStore = defineStore('app', {
  state: () => ({
    sidebarCollapsed: false,
    theme: 'light' as 'light' | 'dark',
    chartAnimation: true,
    systemStatus: 'Stable'
  }),
  actions: {
    toggleSidebar() { this.sidebarCollapsed = !this.sidebarCollapsed; },
    toggleTheme() { this.theme = this.theme === 'light' ? 'dark' : 'light'; document.documentElement.classList.toggle('dark-theme', this.theme === 'dark'); }
  }
});
