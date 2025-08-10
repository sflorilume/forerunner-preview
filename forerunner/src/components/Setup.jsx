import React, { useState } from 'react';
import useAppStore from '../store';

export default function Setup() {
    const { updateProfile } = useAppStore();
    const [gender, setGender] = useState('male');
    const [avgLength, setAvgLength] = useState(28);
    const [avgDuration, setAvgDuration] = useState(7);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        const profileUpdates = {
            gender: gender,
            initial_avg_cycle_length: gender === 'female' ? avgLength : null,
            initial_avg_period_duration: gender === 'female' ? avgDuration : null,
        };

        await updateProfile(profileUpdates);
        setLoading(false);
    };

    return (
        <div className="max-w-md mx-auto mt-10 bg-white p-8 rounded-2xl shadow-lg">
            <h1 className="text-3xl font-bold text-slate-800 text-center">One Last Step</h1>
            <p className="text-slate-500 text-center mt-2 mb-6">Let's set up your profile.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="font-semibold text-slate-700">Select your gender</label>
                    <div className="p-1 bg-slate-100 rounded-lg flex mt-2">
                        <button type="button" onClick={() => setGender('male')} className={`w-1/2 py-2 rounded-md font-semibold transition-colors ${gender === 'male' ? 'bg-blue-500 text-white shadow' : 'text-slate-600'}`}>
                            ♂ Male
                        </button>
                        <button type="button" onClick={() => setGender('female')} className={`w-1/2 py-2 rounded-md font-semibold transition-colors ${gender === 'female' ? 'bg-pink-500 text-white shadow' : 'text-slate-600'}`}>
                            ♀ Female
                        </button>
                    </div>
                </div>

                {gender === 'female' && (
                    <div className="p-4 bg-pink-50 rounded-lg border border-pink-200 space-y-4">
                        <h3 className="font-bold text-pink-700">Cycle Information</h3>
                        <div>
                            <label className="font-semibold text-slate-700 text-sm">Average Cycle Length (days)</label>
                            <input type="number" value={avgLength} onChange={(e) => setAvgLength(parseInt(e.target.value))} className="w-full p-2 mt-1 text-base text-center border-2 border-slate-200 rounded-lg" />
                        </div>
                        <div>
                            <label className="font-semibold text-slate-700 text-sm">Average Period Duration (days)</label>
                            <input type="number" value={avgDuration} onChange={(e) => setAvgDuration(parseInt(e.target.value))} className="w-full p-2 mt-1 text-base text-center border-2 border-slate-200 rounded-lg" />
                        </div>
                    </div>
                )}

                <button type="submit" disabled={loading} className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-lg transition-colors disabled:bg-slate-400">
                    {loading ? 'Saving...' : 'Complete Setup'}
                </button>
            </form>
        </div>
    );
}