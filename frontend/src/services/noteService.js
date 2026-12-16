import api from './api';

export const getNotes = async () => {
    const response = await api.get('/note/Notes');
    return response.data;
};

export const createNote = async (noteData) => {
    const response = await api.post('/note/createNote', noteData);
    return response.data;
};

export const updateNote = async (id, noteData) => {
    const response = await api.put(`/note/updateNote/${id}`, noteData); 
    return response.data;
};

export const deleteNote = async (id) => {
    const response = await api.delete(`/note/deleteNote/${id}`);
    return response.data;
};

export const getNoteById = async (id) => {
    const response = await api.get(`/note/Notes/${id}`);
    return response.data;
}