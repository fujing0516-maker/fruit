import { defineStore } from 'pinia';

export const useAppStore = defineStore('app', {
  state: () => ({
    userToken: '' as string | null,
  }),
  actions: {
    setToken(token: string | null) {
      this.userToken = token;
    },
  },
});


