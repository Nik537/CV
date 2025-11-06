'use client';

import { AlertCircle } from 'lucide-react';

export default function DemoWarning() {
  return (
    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
      <div className="flex items-center">
        <AlertCircle className="h-5 w-5 text-yellow-400 mr-3" />
        <div>
          <p className="text-sm text-yellow-700">
            <strong>Demo Mode:</strong> This is a frontend-only demo with static data. All interactions (likes, comments) reset on page refresh.
          </p>
        </div>
      </div>
    </div>
  );
}
