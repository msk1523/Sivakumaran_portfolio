import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit } from 'lucide-react';
import { SectionForm } from './SectionForm';

// Initial data to populate if empty
const initialData = [
    {
        id: 1,
        title: "About Me",
        description: "I am a creative developer exploring the cosmos of web technologies.",
        details: "Specializing in React, Three.js, and immersive experiences.",
        color: "#00ffff" // Cyan
    },
    {
        id: 2,
        title: "Projects",
        description: "A collection of interstellar missions.",
        details: "1. Nebula Explorer\n2. Quantum Dashboard\n3. Void Chat",
        color: "#0088ff" // Deep Blue
    },
    {
        id: 3,
        title: "Skills",
        description: "Arsenal for space travel.",
        details: "JavaScript, Python, WebGL, GLSL, Blender.",
        color: "#ffaa00" // Neon Orange
    },
    {
        id: 4,
        title: "Contact",
        description: "Signal me across the galaxy.",
        details: "email@example.com | twitter.com/dev",
        color: "#00ff88" // Neon Green
    }
];

export const Dashboard = () => {
    const [sections, setSections] = useState([]);
    const [editingSection, setEditingSection] = useState(null);
    const [isFormOpen, setIsFormOpen] = useState(false);

    useEffect(() => {
        fetch('http://localhost:5000/api/portfolio')
            .then(res => res.json())
            .then(data => setSections(data))
            .catch(err => console.error("Failed to fetch data:", err));
    }, []);

    const updateBackend = (newSections) => {
        fetch('http://localhost:5000/api/portfolio', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newSections)
        })
            .then(res => res.json())
            .then(res => {
                if (res.success) {
                    console.log("Saved successfully");
                }
            })
            .catch(err => console.error("Failed to save:", err));
    };

    const handleDelete = (id) => {
        const newSections = sections.filter(s => s.id !== id);
        setSections(newSections);
        updateBackend(newSections);
    };

    const handleSave = (data) => {
        let newSections;
        if (editingSection) {
            newSections = sections.map(s => s.id === editingSection.id ? { ...data, id: editingSection.id } : s);
        } else {
            newSections = [...sections, { ...data, id: Date.now() }];
        }
        setSections(newSections);
        updateBackend(newSections);
        setIsFormOpen(false);
        setEditingSection(null);
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white p-8">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-cyan-400">Mission Control</h1>
                    <button
                        onClick={() => { setEditingSection(null); setIsFormOpen(true); }}
                        className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-500 px-4 py-2 rounded-lg transition-colors"
                    >
                        <Plus size={20} /> Add Section
                    </button>
                </div>

                <div className="grid gap-4">
                    {sections.map(section => (
                        <div key={section.id} className="bg-gray-800 p-6 rounded-xl border border-gray-700 flex justify-between items-start">
                            <div>
                                <h2 className="text-xl font-bold mb-2" style={{ color: section.color }}>{section.title}</h2>
                                <p className="text-gray-400 mb-2">{section.description}</p>
                                <pre className="text-xs text-gray-500 bg-gray-900 p-2 rounded">{section.details}</pre>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => { setEditingSection(section); setIsFormOpen(true); }}
                                    className="p-2 hover:bg-gray-700 rounded-lg text-blue-400"
                                >
                                    <Edit size={18} />
                                </button>
                                <button
                                    onClick={() => handleDelete(section.id)}
                                    className="p-2 hover:bg-gray-700 rounded-lg text-red-400"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {isFormOpen && (
                    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4">
                        <div className="bg-gray-800 p-8 rounded-2xl w-full max-w-md border border-gray-700">
                            <h2 className="text-2xl font-bold mb-6">{editingSection ? 'Edit Section' : 'New Section'}</h2>
                            <SectionForm
                                defaultValues={editingSection}
                                onSubmit={handleSave}
                                onCancel={() => setIsFormOpen(false)}
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
