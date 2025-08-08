import { useUser, useStackApp } from "@stackframe/stack";

export const useAuth = () => {
  const user = useUser();
  const stackApp = useStackApp();

  const signOut = async () => {
    await stackApp.signOut();
  };

  const isAuthenticated = !!user;

  return {
    user,
    isAuthenticated,
    signOut,
    stackApp
  };
};