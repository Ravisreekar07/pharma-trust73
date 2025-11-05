'use client';

import { useAuth } from '@/hooks/use-auth';
import { FdaDashboard } from '@/components/dashboard/fda-dashboard';
import { ManufacturerDashboard } from '@/components/dashboard/manufacturer-dashboard';
import { DistributorDashboard } from '@/components/dashboard/distributor-dashboard';
import { PharmacyDashboard } from '@/components/dashboard/pharmacy-dashboard';
import { PatientDashboard } from '@/components/dashboard/patient-dashboard';
import { Loader2 } from 'lucide-react';

export default function DashboardPage() {
  const { user, loading } = useAuth();

  if (loading || !user) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const renderDashboard = () => {
    switch (user.role) {
      case 'FDA':
        return <FdaDashboard />;
      case 'Manufacturer':
        return <ManufacturerDashboard />;
      case 'Distributor':
        return <DistributorDashboard />;
      case 'Pharmacy':
        return <PharmacyDashboard />;
      case 'Patient':
        return <PatientDashboard />;
      default:
        return <div>Invalid user role. Please contact support.</div>;
    }
  };

  return <div className="h-full">{renderDashboard()}</div>;
}
