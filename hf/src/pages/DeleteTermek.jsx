import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../App.css';

export const DeleteTermek = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [termek, setTermek] = useState(null);
    useEffect(() => {
        fetch(`https://localhost:7242/api/Products/${id}`)
            .then(res => res.json())
            .then(data => setTermek(data));
    }, [id]);
    const torles = (event) => {
        event.preventDefault();
        fetch(`https://localhost:7242/api/Products/${id}`, {
            method: 'DELETE'
        })
        .then(() => navigate("/"));
    };
    if (!termek) return <div>Betöltés</div>;
    return (
        <div className="p-5 content bg-whitesmoke text-center">
            <h2>Termék törlése</h2>
            <div className="alert alert-danger">
                <strong>{termek.name}</strong> törlése ({termek.price} Ft)
            </div>
            <form onSubmit={torles}>
                <button type="submit" className="btn btn-danger me-3">Törlés</button>
                <button type="button" className="btn btn-secondary" onClick={() => navigate("/")}>
                    Mégse
                </button>
            </form>
        </div>
    );
};
