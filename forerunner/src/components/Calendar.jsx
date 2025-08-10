import React, { useState, useMemo } from 'react';
import useAppStore from '../store';

const WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const getDateString = (date) => {
    if (!date) return null;
    const d = new Date(date);
    const d_adjusted = new Date(d.valueOf() + d.getTimezoneOffset() * 60 * 1000);
    const year = d_adjusted.getFullYear();
    const month = String(d_adjusted.getMonth() + 1).padStart(2, '0');
    const day = String(d_adjusted.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
};

const parseDateString = (dateStr) => {
    if (!dateStr) return null;
    return new Date(dateStr + "T00:00:00");
};

export default function Calendar() {
    const { cycleLog, profile } = useAppStore();
    const [viewDate, setViewDate] = useState(new Date());

    const calendarDays = useMemo(() => {
        const year = viewDate.getFullYear();
        const month = viewDate.getMonth();
        const monthStart = new Date(year, month, 1);
        const monthEnd = new Date(year, month + 1, 0);
        const dayDataMap = new Map();

        if (profile?.gender === 'female') {
            // Step 1: Map all actual cycles
            const actualCycles = (cycleLog || []).map(log => ({
                startDate: parseDateString(log.start_date),
                endDate: log.end_date ? parseDateString(log.end_date) : new Date(),
                type: 'actual'
            }));

            actualCycles.forEach(cycle => {
                for (let d = new Date(cycle.startDate); d <= cycle.endDate; d.setDate(d.getDate() + 1)) {
                    dayDataMap.set(getDateString(d), { type: 'actual' });
                }
            });

            // Step 2: Generate predicted cycles
            const avgLength = profile.initial_avg_cycle_length || 28;
            const avgDuration = profile.initial_avg_period_duration || 7;
            const lastLog = cycleLog && cycleLog.length > 0 ? cycleLog[cycleLog.length - 1] : null;

            if (lastLog) {
                let predictionStart = parseDateString(lastLog.start_date);
                // Generate predictions for a few months out
                for (let i = 0; i < 6; i++) {
                    predictionStart.setDate(predictionStart.getDate() + avgLength);
                    const predictionEnd = new Date(predictionStart);
                    predictionEnd.setDate(predictionEnd.getDate() + avgDuration - 1);

                    const predictedCycle = {
                        startDate: new Date(predictionStart),
                        endDate: predictionEnd,
                        type: 'predicted'
                    };

                    // Step 3: Add predicted days to map ONLY if not an actual day
                    for (let d = new Date(predictedCycle.startDate); d <= predictedCycle.endDate; d.setDate(d.getDate() + 1)) {
                        const dateStr = getDateString(d);
                        if (!dayDataMap.has(dateStr)) {
                            dayDataMap.set(dateStr, { type: 'predicted' });
                        }
                    }
                }
            }
        }

        // Step 4: Build the calendar grid
        const firstDayOfMonth = monthStart.getDay();
        const daysInMonth = monthEnd.getDate();
        const days = Array.from({ length: firstDayOfMonth }).map(() => null);

        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(year, month, day);
            const dateStr = getDateString(date);
            const cycleDayInfo = dayDataMap.get(dateStr);
            
            let bgColor = 'bg-slate-100';
            let textColor = 'text-slate-500';

            if (cycleDayInfo?.type === 'actual') {
                bgColor = 'bg-pink-400';
                textColor = 'text-white font-semibold';
            } else if (cycleDayInfo?.type === 'predicted') {
                bgColor = 'bg-pink-200';
                textColor = 'text-pink-700';
            }

            days.push({ day, bgColor, textColor, dateStr });
        }
        return days;
    }, [viewDate, cycleLog, profile]);

    const changeMonth = (amount) => {
        setViewDate(d => {
            const newDate = new Date(d);
            newDate.setMonth(newDate.getMonth() + amount);
            return newDate;
        });
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg">
            <div className="flex justify-between items-center mb-4">
                <button onClick={() => changeMonth(-1)} className="font-bold text-xl p-2 rounded-full hover:bg-slate-100">&lt;</button>
                <h3 className="text-xl font-bold text-slate-800">{viewDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</h3>
                <button onClick={() => changeMonth(1)} className="font-bold text-xl p-2 rounded-full hover:bg-slate-100">&gt;</button>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center font-semibold text-slate-500 mb-2">
                {WEEK_DAYS.map(day => <div key={day}>{day}</div>)}
            </div>
            <div className="grid grid-cols-7 gap-2">
                {calendarDays.map((d, i) => d ? (
                    <div key={d.dateStr || i} className={`flex items-center justify-center h-12 w-12 rounded-full ${d.bgColor} ${d.textColor}`}>
                        {d.day}
                    </div>
                ) : <div key={`e-${i}`}></div>)}
            </div>
        </div>
    );
}