import React, { useState } from 'react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { Plus, Search, Trash2, X } from 'lucide-react';
import { useData } from '../../context/DataContext';

const Students = () => {
    const { students, addStudent, deleteStudent } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    // New Student Form State
    const [newStudent, setNewStudent] = useState({ name: '', age: '', program: 'Preschool', parent: '' });

    const handleAddStudent = (e) => {
        e.preventDefault();
        addStudent(newStudent);
        setIsModalOpen(false);
        setNewStudent({ name: '', age: '', program: 'Preschool', parent: '' });
    };

    const filteredStudents = students.filter(student =>
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.parent.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 relative">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-display font-bold text-gray-900">Students</h2>
                <Button size="sm" onClick={() => setIsModalOpen(true)}><Plus size={18} /> Add Student</Button>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 border-b border-gray-100 flex gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search students..."
                            className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-primary-400"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <table className="w-full">
                    <thead className="bg-gray-50 text-gray-500 text-sm">
                        <tr>
                            <th className="px-6 py-4 text-left font-medium">Name</th>
                            <th className="px-6 py-4 text-left font-medium">Age</th>
                            <th className="px-6 py-4 text-left font-medium">Program</th>
                            <th className="px-6 py-4 text-left font-medium">Parent</th>
                            <th className="px-6 py-4 text-left font-medium">Status</th>
                            <th className="px-6 py-4 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {filteredStudents.length > 0 ? (
                            filteredStudents.map((student) => (
                                <tr key={student.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-6 py-4 font-bold text-gray-900">{student.name}</td>
                                    <td className="px-6 py-4 text-gray-600">{student.age}</td>
                                    <td className="px-6 py-4">
                                        <span className="px-2 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold uppercase">{student.program}</span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-600">{student.parent}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-lg text-xs font-bold uppercase ${student.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                                            {student.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button onClick={() => deleteStudent(student.id)} className="text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="px-6 py-8 text-center text-gray-500">No students found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Add Student Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl p-8 w-full max-w-md shadow-2xl animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-gray-900">Add New Student</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
                        </div>
                        <form onSubmit={handleAddStudent} className="space-y-4">
                            <div className="space-y-1">
                                <label className="text-sm font-bold text-gray-700">Child's Name</label>
                                <input required type="text" className="w-full px-4 py-2 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary-400"
                                    value={newStudent.name} onChange={e => setNewStudent({ ...newStudent, name: e.target.value })} />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-bold text-gray-700">Age</label>
                                <input required type="number" className="w-full px-4 py-2 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary-400"
                                    value={newStudent.age} onChange={e => setNewStudent({ ...newStudent, age: e.target.value })} />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-bold text-gray-700">Program</label>
                                <select className="w-full px-4 py-2 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary-400"
                                    value={newStudent.program} onChange={e => setNewStudent({ ...newStudent, program: e.target.value })}>
                                    <option>Infant</option>
                                    <option>Toddler</option>
                                    <option>Preschool</option>
                                    <option>After School</option>
                                </select>
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-bold text-gray-700">Parent Name</label>
                                <input required type="text" className="w-full px-4 py-2 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-primary-400"
                                    value={newStudent.parent} onChange={e => setNewStudent({ ...newStudent, parent: e.target.value })} />
                            </div>
                            <Button type="submit" className="w-full justify-center mt-4">Add Student</Button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Students;
