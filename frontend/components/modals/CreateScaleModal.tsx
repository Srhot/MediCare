import React from 'react';

interface CreateScaleModalProps {
    onClose: () => void;
}

const CreateScaleModal: React.FC<CreateScaleModalProps> = ({ onClose }) => {
    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-[#211c26] rounded-xl p-6 max-w-md w-full border border-white/10">
                <h2 className="text-white text-2xl font-bold mb-4">Create New Scale</h2>
                <div className="space-y-4">
                    <input type="text" placeholder="Scale Title" className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary" />
                    <textarea placeholder="Description" className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary h-24" />
                    <select className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-primary">
                        <option value="">Select Category</option>
                        <option value="psychological">Psychological</option>
                        <option value="medical">Medical</option>
                        <option value="behavioral">Behavioral</option>
                    </select>
                </div>
                <div className="flex gap-3 mt-6">
                    <button onClick={onClose} className="flex-1 px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white transition-colors">Cancel</button>
                    <button onClick={() => { alert('Scale will be created!'); onClose(); }} className="flex-1 px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-white transition-colors">Create</button>
                </div>
            </div>
        </div>
    );
};

export default CreateScaleModal;
