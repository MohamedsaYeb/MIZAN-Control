'use client';

import React, { useState } from 'react';
import { MizanProvider, useMizan } from '@/context/MizanContext';
import Sidebar from '@/components/layout/Sidebar';
import Header from '@/components/layout/Header';
import ToastContainer from '@/components/layout/ToastContainer';
import EditQuotaModal from '@/components/modals/EditQuotaModal';
import StateSimulatorBar from '@/components/modals/StateSimulatorBar';
import SimulatedStateView from '@/components/common/SimulatedStateView';

// Screen components
import LoginScreen from '@/components/screens/LoginScreen';
import OverviewScreen from '@/components/screens/OverviewScreen';
import DevicesScreen from '@/components/screens/DevicesScreen';
import DeviceDetailScreen from '@/components/screens/DeviceDetailScreen';
import QuotasScreen from '@/components/screens/QuotasScreen';
import NotificationsScreen from '@/components/screens/NotificationsScreen';
import AnalyticsScreen from '@/components/screens/AnalyticsScreen';
import SettingsScreen from '@/components/screens/SettingsScreen';

function MainAppContent() {
  const { currentScreen, isLoggedIn, simulatedState } = useMizan();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // If not logged in or on login screen, show luxury Login
  if (!isLoggedIn || currentScreen === 'login') {
    return <LoginScreen />;
  }

  const renderActiveScreen = () => {
    // If a simulated system state is active (e.g. Loading, Disconnected, Empty, etc.)
    if (simulatedState !== 'normal') {
      return <SimulatedStateView />;
    }

    switch (currentScreen) {
      case 'overview':
        return <OverviewScreen />;
      case 'devices':
        return <DevicesScreen />;
      case 'device-detail':
        return <DeviceDetailScreen />;
      case 'quotas':
        return <QuotasScreen />;
      case 'notifications':
        return <NotificationsScreen />;
      case 'analytics':
        return <AnalyticsScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <OverviewScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7F2] text-[#151515] flex flex-col font-['IBM_Plex_Sans_Arabic',sans-serif]">
      {/* Top State Simulator Bar for easy testing */}
      <StateSimulatorBar />

      <div className="flex-1 flex overflow-hidden">
        {/* RTL Sidebar */}
        <Sidebar
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
          {/* Header */}
          <Header onOpenMobileMenu={() => setMobileMenuOpen(true)} />

          {/* Page Content View */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {renderActiveScreen()}
          </main>
        </div>
      </div>

      {/* Global Modals & Notifications */}
      <EditQuotaModal />
      <ToastContainer />
    </div>
  );
}

export default function Home() {
  return (
    <MizanProvider>
      <MainAppContent />
    </MizanProvider>
  );
}
