import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';

const TaskItem: React.FC<{ task: { id: number; text: string; completed: boolean } }> = ({ task }) => {
    const toggleTask = useStore((state) => state.toggleTask);

    return (
        <motion.li
            layout
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: -50, transition: { duration: 0.2 } }}
            className="flex items-center gap-3 p-3 bg-white/5 rounded-lg"
        >
            <input
                type="checkbox"
                id={`task-${task.id}`}
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                className="w-5 h-5 accent-white/50 rounded-md bg-transparent border-white/30 focus:ring-2 focus:ring-white/50"
            />
            <label htmlFor={`task-${task.id}`} className={`flex-1 cursor-pointer transition-colors ${task.completed ? 'line-through text-white/50' : ''}`}>
                {task.text}
            </label>
        </motion.li>
    );
};

const TaskList: React.FC = () => {
    const { tasks, addTask } = useStore();
    const [newTaskText, setNewTaskText] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (newTaskText.trim()) {
            addTask(newTaskText.trim());
            setNewTaskText('');
        }
    };

    return (
        <div className="w-full max-w-md mt-12">
            <h2 className="text-xl font-bold text-center mb-4 uppercase tracking-widest">Today's Tasks</h2>
            <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
                <input
                    type="text"
                    value={newTaskText}
                    onChange={(e) => setNewTaskText(e.target.value)}
                    placeholder="Add a new task..."
                    className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-transparent focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/50 placeholder:text-white/50"
                />
                <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit" 
                    className="px-4 py-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors font-semibold"
                >
                    Add
                </motion.button>
            </form>
            <ul className="space-y-2">
                <AnimatePresence>
                    {tasks.map((task) => (
                        <TaskItem key={task.id} task={task} />
                    ))}
                </AnimatePresence>
            </ul>
        </div>
    );
};

export default TaskList;