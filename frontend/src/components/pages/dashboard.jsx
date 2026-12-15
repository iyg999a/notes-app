import Note from "../note";
import { Plus } from "lucide-react";
import { createNote, getNotes } from "../../services/noteService";

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";



const Dashboard = () => {
    const [notes, setNotes] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const result = await getNotes();
                setNotes(result.notes);
            } catch (error) {
                console.log(error);
            }
        };

        fetchNotes();
    }, []);
    return (
        <>
            <div>
                <h1 className="text-3xl font-bold">
                    Welcome, User
                </h1>
            </div>
            <div className="flex flex-wrap gap-15 justify-start">
                {notes.map((note) => (
                    <Note
                        key={note._id}
                        note={note}
                        onDelete={(id) => {
                            setNotes((prevNotes) =>
                                prevNotes.filter((n) => n._id !== id)
                            );
                        }}
                    />
                ))}
            </div>
            <div
                onClick={() => navigate('/create-note')}

                className="add fixed bottom-5 right-5 bg-black p-3 rounded-3xl active:scale-95 cursor-pointer"><Plus color="white" size={52} strokeWidth={1.5} />
            </div>
        </>
    );
};

export default Dashboard;