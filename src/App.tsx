import { useState } from 'react';
import { OverviewScreen } from './components/OverviewScreen';
import { DetailsScreen } from './components/DetailsScreen';
import { RemediationScreen } from './components/RemediationScreen';

type Screen = 'overview' | 'details' | 'remediation';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('overview');
  const [selectedIdentity, setSelectedIdentity] = useState<string | null>(null);

  const handleViewDetails = (identityName: string) => {
    setSelectedIdentity(identityName);
    setCurrentScreen('details');
  };

  const handleRemediate = () => {
    setCurrentScreen('remediation');
  };

  const handleBackToOverview = () => {
    setCurrentScreen('overview');
    setSelectedIdentity(null);
  };

  const handleBackToDetails = () => {
    setCurrentScreen('details');
  };

  return (
    <div className="min-h-screen bg-white p-12">
      <div className="max-w-6xl mx-auto">
        {/* Simple Header */}
        <div className="mb-8 pb-6 border-b border-gray-300">
          <h1 className="text-2xl text-gray-900 mb-2">IAM Permissions Explorer</h1>
          <p className="text-sm text-gray-500">Low-fidelity wireframe prototype</p>
        </div>

        {/* Simple Tab Navigation */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => setCurrentScreen('overview')}
            className={`pb-2 text-sm ${
              currentScreen === 'overview' 
                ? 'border-b-2 border-gray-900 text-gray-900' 
                : 'text-gray-400'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => selectedIdentity && setCurrentScreen('details')}
            disabled={!selectedIdentity}
            className={`pb-2 text-sm ${
              currentScreen === 'details' 
                ? 'border-b-2 border-gray-900 text-gray-900' 
                : 'text-gray-400'
            } ${!selectedIdentity ? 'opacity-30' : ''}`}
          >
            Details
          </button>
          <button
            onClick={() => selectedIdentity && setCurrentScreen('remediation')}
            disabled={!selectedIdentity}
            className={`pb-2 text-sm ${
              currentScreen === 'remediation' 
                ? 'border-b-2 border-gray-900 text-gray-900' 
                : 'text-gray-400'
            } ${!selectedIdentity ? 'opacity-30' : ''}`}
          >
            Remediation
          </button>
        </div>

        {/* Screen Content */}
        {currentScreen === 'overview' && <OverviewScreen onViewDetails={handleViewDetails} />}
        {currentScreen === 'details' && selectedIdentity && (
          <DetailsScreen 
            identityName={selectedIdentity} 
            onRemediate={handleRemediate}
            onBack={handleBackToOverview}
          />
        )}
        {currentScreen === 'remediation' && selectedIdentity && (
          <RemediationScreen 
            identityName={selectedIdentity}
            onBack={handleBackToDetails}
            onComplete={handleBackToOverview}
          />
        )}
      </div>
    </div>
  );
}
