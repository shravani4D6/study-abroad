import React from 'react';
import { useLocation } from 'react-router-dom';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const EMICalculator = () => {
  const query = useQuery();
  const bank = query.get('bank');

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-4">EMI Calculator</h1>
      {bank && (
        <div className="mb-6">
          <span className="font-semibold">Selected Bank:</span> {bank}
        </div>
      )}
      {/* TODO: Add EMI calculation form and logic here */}
      <div className="p-4 border rounded bg-gray-50 text-gray-700">
        EMI calculator functionality coming soon.
      </div>
    </div>
  );
};

export default EMICalculator;
