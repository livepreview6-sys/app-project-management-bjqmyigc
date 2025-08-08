import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import AuthWrapper from './components/AuthWrapper';
import AuthGuard from './components/AuthGuard';
import Sidebar from './components/Sidebar';
import TopNavigation from './components/TopNavigation';
import TaskTable from './components/TaskTable';

function App() {
  return (
    <AuthWrapper>
      <ThemeProvider>
        <AuthGuard>
          <div className="flex h-screen bg-white dark:bg-gray-900">
            <Sidebar />
            <div className="flex-1 flex flex-col overflow-hidden">
              <TopNavigation />
              <TaskTable />
            </div>
          </div>
        </AuthGuard>
      </ThemeProvider>
    </AuthWrapper>
  );
}

export default App;