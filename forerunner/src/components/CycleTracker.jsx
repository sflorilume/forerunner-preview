import React, { useMemo } from 'react';
import useAppStore from '../store';

export default function CycleTracker() {
    const { cycleLog, logPeriodStart, logPeriodEnd } = useAppStore();

    const activePeriod = useMemo(() => {
        return (cycleLog || []).find(log => log.end_date === null);
    }, [cycleLog]);

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg space-y-4">
            <h3 className="text-xl font-bold text-pink-600 text-center">Cycle Log</h3>
            
            {activePeriod ? (
                <button 
                    onClick={logPeriodEnd}
                    className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-lg transition-colors"
                >
                    Period Ends Today!
                </button>
            ) : (
                <button 
                    onClick={logPeriodStart}
                    className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 rounded-lg transition-colors"
                >
                    Period Starts Today!
                </button>
            )}

            <div className="space-y-2">
                <h4 className="font-bold text-slate-700">History</h4>
                <div className="max-h-60 overflow-y-auto space-y-2 pr-2">
                    {[...(cycleLog || [])].reverse().map(log => (
                        <div key={log.id} className="bg-slate-50 p-2 rounded-md text-sm">
                            <p><strong>Start:</strong> {new Date(log.start_date + "T00:00:00").toLocaleDateString()}</p>
                            <p><strong>End:</strong> {log.end_date ? new Date(log.end_date + "T00:00:00").toLocaleDateString() : 'Active'}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}