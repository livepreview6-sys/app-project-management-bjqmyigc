import React from 'react';
import { useMemo } from 'react';
import { StackProvider, StackTheme, StackClientApp } from "@stackframe/stack";

interface AuthWrapperProps {
  children: React.ReactNode;
}

const AuthWrapper: React.FC<AuthWrapperProps> = ({ children }) => {
  const stackClientApp = useMemo(() => {
    return new StackClientApp({
      projectId: import.meta.env.VITE_STACK_PROJECT_ID || "197e5de1-e993-4814-9efb-1544a0758fb3",
      publishableClientKey: import.meta.env.VITE_STACK_PUBLISHABLE_KEY || "pck_b05se2cfndzzhcyjq11xadxr8mhj04ytq0vsb4njwxyv0",
    });
  }, []);

  return (
    <StackProvider app={stackClientApp}>
      <StackTheme>
        {children}
      </StackTheme>
    </StackProvider>
  );
};

export default AuthWrapper;