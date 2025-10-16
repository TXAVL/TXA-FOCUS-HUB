import React from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store/useStore';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const DashboardModal: React.FC = () => {
    const { analytics, toggleDashboardModal } = useStore();

    const getPast7DaysData = () => {
        const data = [];
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateString = date.toISOString().split('T')[0];
            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
            data.push({
                name: dayName,
                sessions: analytics[dateString] || 0,
            });
        }
        return data;
    };
    
    const chartData = getPast7DaysData();

    // FIX: Cast count to number, as type from storage can be `unknown`.
    const totalSessions = Object.values(analytics).reduce((sum, count) => sum + (count as number), 0);
    const bestDay = Object.entries(analytics).reduce((best, [date, count]) => {
        // FIX: Cast count to number for comparison and assignment, as type from storage can be `unknown`.
        const numericCount = count as number;
        return numericCount > best.count ? { date, count: numericCount } : best;
    }, { date: 'N/A', count: 0 });

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={toggleDashboardModal}
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="bg-slate-800 text-white rounded-2xl p-6 sm:p-8 w-full max-w-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Productivity Dashboard</h2>
                    <button onClick={toggleDashboardModal} className="p-1 rounded-full hover:bg-white/10">
                        <i className="fa-solid fa-times w-6 h-6"></i>
                    </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                    <div className="bg-white/10 p-4 rounded-lg">
                        <h3 className="text-sm font-semibold opacity-70">Total Focus Sessions</h3>
                        <p className="text-4xl font-bold">{totalSessions}</p>
                    </div>
                    <div className="bg-white/10 p-4 rounded-lg">
                        <h3 className="text-sm font-semibold opacity-70">Best Day</h3>
                        <p className="text-2xl font-bold">{bestDay.count} sessions</p>
                        <p className="text-sm opacity-50">{bestDay.date !== 'N/A' ? new Date(bestDay.date).toLocaleDateString() : 'No data yet'}</p>
                    </div>
                </div>

                <div>
                    <h3 className="text-lg font-semibold mb-4">Last 7 Days</h3>
                    <div className="h-64">
                         <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                                <XAxis dataKey="name" stroke="rgba(255,255,255,0.7)" />
                                <YAxis allowDecimals={false} stroke="rgba(255,255,255,0.7)" />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'rgba(30, 41, 59, 0.9)',
                                        borderColor: 'rgba(255,255,255,0.2)',
                                        borderRadius: '0.5rem'
                                    }}
                                    cursor={{ fill: 'rgba(255,255,255,0.1)' }}
                                />
                                <Bar dataKey="sessions" fill="rgba(255,255,255,0.8)" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default DashboardModal;