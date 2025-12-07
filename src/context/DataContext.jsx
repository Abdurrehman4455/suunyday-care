import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
    // Initial Mock Data (used only if localStorage is empty)
    const initialStudents = [
        { id: 1, name: 'Leo Doe', age: '4', program: 'Preschool', status: 'Active', parent: 'Jane Doe' },
        { id: 2, name: 'Mia Smith', age: '2', program: 'Toddler', status: 'Active', parent: 'John Smith' },
        { id: 3, name: 'Noah Brown', age: '5', program: 'After School', status: 'Inactive', parent: 'Sarah Brown' },
    ];

    const initialApplications = [
        { id: 101, childName: 'Alice Williams', age: '3', program: 'Preschool', parentName: 'Bob Williams', date: '2024-10-24', status: 'Pending' },
    ];

    const initialMessages = [];

    // State
    const [students, setStudents] = useState(() => {
        const saved = localStorage.getItem('students');
        return saved ? JSON.parse(saved) : initialStudents;
    });

    const [applications, setApplications] = useState(() => {
        const saved = localStorage.getItem('applications');
        return saved ? JSON.parse(saved) : initialApplications;
    });

    const [messages, setMessages] = useState(() => {
        const saved = localStorage.getItem('messages');
        return saved ? JSON.parse(saved) : initialMessages;
    });

    const initialPayments = [
        { id: 201, parentName: 'Jane Doe', amount: 300, date: '2024-10-25', status: 'Success', package: 'Preschool' },
    ];

    const initialTours = [
        { id: 301, parentName: 'Mike Ross', email: 'mike@example.com', date: '2024-11-10', time: '10:00 AM', status: 'Scheduled' },
    ];

    const initialActivities = [
        { id: 401, time: '8:30 AM', title: 'Check In', type: 'Calendar', desc: 'Arrived happily and greeted friends.' },
        { id: 402, time: '9:15 AM', title: 'Circle Time', type: 'Activity', desc: 'Sang songs and learned about colors.' },
        { id: 403, time: '10:00 AM', title: 'Morning Snack', type: 'Utensils', desc: 'Ate apple slices and crackers.' },
        { id: 404, time: '11:30 AM', title: 'Nap Time', type: 'Moon', desc: 'Slept for 1.5 hours.' },
        { id: 405, time: '2:00 PM', title: 'Art Project', type: 'Camera', desc: 'Finger painting.' },
    ];

    const [payments, setPayments] = useState(() => {
        const saved = localStorage.getItem('payments');
        return saved ? JSON.parse(saved) : initialPayments;
    });

    const [tours, setTours] = useState(() => {
        const saved = localStorage.getItem('tours');
        return saved ? JSON.parse(saved) : initialTours;
    });

    const [activities, setActivities] = useState(() => {
        const saved = localStorage.getItem('activities');
        return saved ? JSON.parse(saved) : initialActivities;
    });

    // Sync to LocalStorage
    useEffect(() => { localStorage.setItem('students', JSON.stringify(students)); }, [students]);
    useEffect(() => { localStorage.setItem('applications', JSON.stringify(applications)); }, [applications]);
    useEffect(() => { localStorage.setItem('messages', JSON.stringify(messages)); }, [messages]);
    useEffect(() => { localStorage.setItem('payments', JSON.stringify(payments)); }, [payments]);
    useEffect(() => { localStorage.setItem('tours', JSON.stringify(tours)); }, [tours]);
    useEffect(() => { localStorage.setItem('activities', JSON.stringify(activities)); }, [activities]);

    // Actions
    const addStudent = (student) => {
        const newStudent = { ...student, id: Date.now(), status: 'Active' };
        setStudents([...students, newStudent]);
    };

    const deleteStudent = (id) => {
        setStudents(students.filter(s => s.id !== id));
    };

    const addApplication = (application) => {
        const newApp = { ...application, id: Date.now(), status: 'Pending', date: new Date().toISOString().split('T')[0] };
        setApplications([...applications, newApp]);
    };

    const approveApplication = (appId) => {
        const app = applications.find(a => a.id === appId);
        if (app) {
            addStudent({
                name: app.childName,
                age: app.age,
                program: app.program,
                parent: app.parentName
            });
            setApplications(applications.filter(a => a.id !== appId));
        }
    };

    const deleteApplication = (id) => {
        setApplications(applications.filter(a => a.id !== id));
    };

    const addMessage = (msg) => {
        const newMessage = { ...msg, id: Date.now(), date: new Date().toISOString().split('T')[0], read: false };
        setMessages([...messages, newMessage]);
    };

    const deleteMessage = (id) => {
        setMessages(messages.filter(m => m.id !== id));
    };

    const processPayment = (paymentDetails) => {
        const newPayment = {
            id: Date.now(),
            parentName: paymentDetails.parentName,
            amount: paymentDetails.amount,
            package: paymentDetails.package,
            date: new Date().toISOString().split('T')[0],
            status: 'Success'
        };
        setPayments([...payments, newPayment]);
        return true;
    };

    const bookTour = (tourDetails) => {
        const newTour = {
            id: Date.now(),
            ...tourDetails,
            status: 'Scheduled'
        };
        setTours([...tours, newTour]);
    };

    const deleteTour = (id) => {
        setTours(tours.filter(t => t.id !== id));
    };

    const addActivity = (activity) => {
        const newActivity = { id: Date.now(), ...activity };
        // Sort by time roughly (simple string sort for now or maintain insertion order)
        setActivities([...activities, newActivity]);
    };

    const deleteActivity = (id) => {
        setActivities(activities.filter(a => a.id !== id));
    };

    return (
        <DataContext.Provider value={{
            students, addStudent, deleteStudent,
            applications, addApplication, approveApplication, deleteApplication,
            messages, addMessage, deleteMessage,
            payments, processPayment,
            tours, bookTour, deleteTour,
            activities, addActivity, deleteActivity
        }}>
            {children}
        </DataContext.Provider>
    );
};
