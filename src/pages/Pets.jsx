import axios from "axios";
import { useEffect, useState } from "react";

function Pets() {
    const [pets, setPets] = useState([]);
    const [loading, setLoading] = useState([true]);
    const [error, setError] = useState("");

    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then((response) => {
            setPets(response.data);
        })
        .catch((error) => {
            setError("Gagal mengambil data pets!");
            console.log(error);
        })
        .finally(() => {
            setLoading(false);
        })
    }, []);

    return(
        <div className="pet-page">
            <div className="pet-header">
                <div>
                    <h1>Pets Management</h1>
                    <p>Manage all registered pets</p>
                </div>
                <button>Add pet</button>
            </div>

            {loading ? (
                <p>Loading data pets</p>
            ) : error ? (
                <p>{error}</p>
            ) : (
                <div className="pet-table">
                    <table className="table-responsive">
                        <thead>
                            <tr>
                                <th>Pet Name</th>
                                <th>Type</th>
                                <th>Breed</th>
                                <th>Age</th>
                                <th>Owner</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {pets.map((pet) => (
                                <tr key={pet.id}>
                                <td>{pet.name}</td>
                                <td>{pet.company.name}</td>
                                <td>{pet.address.city}</td>
                                <td>-</td>
                                <td>{pet.username}</td>
                                <td>
                                    <button>Edit</button>
                                    <button>Delete</button>
                                </td>
                            </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default Pets;