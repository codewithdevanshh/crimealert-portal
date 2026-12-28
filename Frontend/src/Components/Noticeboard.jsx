import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Noticeboard({ isLawEnforcement }) {
    const [notices, setNotices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newNotice, setNewNotice] = useState("");
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState("");

    useEffect(() => {
        fetchNotices();
    }, []);

    const fetchNotices = async () => {
        setLoading(true);
        try {
            const res = await axios.get("/api/notices");
            // Ensure notices is always an array
            setNotices(Array.isArray(res.data) ? res.data : res.data.notices || []);
        } catch (err) {
            setNotices([]); // fallback to empty array on error
        }
        setLoading(false);
    };

    const handleAdd = async () => {
        if (!newNotice.trim()) return;
        try {
            await axios.post("/api/notices", { text: newNotice });
            setNewNotice("");
            fetchNotices();
        } catch (err) {}
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`/api/notices/${id}`);
            fetchNotices();
        } catch (err) {}
    };

    const handleEdit = async (id) => {
        try {
            await axios.put(`/api/notices/${id}`, { text: editText });
            setEditingId(null);
            setEditText("");
            fetchNotices();
        } catch (err) {}
    };

    if (loading) return <div>Loading notices...</div>;

    return (
        <div style={{ background: "#f9f9f9", borderRadius: 10, padding: 20, margin: "20px 0" }}>
            <h2>Noticeboard</h2>
            <ul>
                {notices.map(notice => (
                    <li key={notice.id} style={{ marginBottom: 10 }}>
                        {editingId === notice.id ? (
                            <>
                                <input
                                    value={editText}
                                    onChange={e => setEditText(e.target.value)}
                                    style={{ width: "60%" }}
                                />
                                <button onClick={() => handleEdit(notice.id)}>Save</button>
                                <button onClick={() => setEditingId(null)}>Cancel</button>
                            </>
                        ) : (
                            <>
                                <span>{notice.text}</span>
                                {isLawEnforcement && (
                                    <>
                                        <button onClick={() => { setEditingId(notice.id); setEditText(notice.text); }}>Edit</button>
                                        <button onClick={() => handleDelete(notice.id)}>Delete</button>
                                    </>
                                )}
                            </>
                        )}
                    </li>
                ))}
            </ul>
            {isLawEnforcement && (
                <div style={{ marginTop: 20 }}>
                    <input
                        value={newNotice}
                        onChange={e => setNewNotice(e.target.value)}
                        placeholder="Type new notice"
                        style={{ width: "60%" }}
                    />
                    <button onClick={handleAdd}>Add Notice</button>
                </div>
            )}
        </div>
    );
}