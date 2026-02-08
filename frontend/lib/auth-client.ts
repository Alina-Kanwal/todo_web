// Placeholder for any remaining imports that might expect this file
// We're using simple-auth instead

export const authClient = {
  signUp: {
    email: async (params: any) => {
      console.warn('Using deprecated authClient. Use simpleAuthClient instead.');
      return { error: { message: 'Not implemented' } };
    }
  },
  signIn: {
    email: async (params: any) => {
      console.warn('Using deprecated authClient. Use simpleAuthClient instead.');
      return { error: { message: 'Not implemented' } };
    }
  },
  signOut: async () => {
    console.warn('Using deprecated authClient. Use simpleAuthClient instead.');
    return {};
  },
  getSession: async () => {
    console.warn('Using deprecated authClient. Use simpleAuthClient instead.');
    return null;
  },
  getCurrentUser: async () => {
    console.warn('Using deprecated authClient. Use simpleAuthClient instead.');
    return null;
  }
};