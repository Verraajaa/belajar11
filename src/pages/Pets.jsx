import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { getPets, addPet, updatePet, deletePet } from "../services/petsService";

function Pets({ search }) {
    const [pets, setPets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);

    const [category, setCategory] = useState("All");

    const [sortOrder, setSortOrder] = useState("A-Z");

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    
    const handleReset = () => {
    setSearch("");
    setCategory("All");
    setSortOrder("A-Z");
    setCurrentPage(1);
};

    useEffect(() => {
        setCurrentPage(1);
    }, [search, category, sortOrder]);

    // Filtering
    const filteredPets = pets.filter((pet) => {
        const matchSearch = pet.name
            .toLowerCase()
            .includes(search.toLowerCase());

        const matchCategory =
            category === "All" || pet.type === category;

        return matchSearch && matchCategory;
    });

    // Sorting
    const sortedPets = [...filteredPets].sort((a, b) => {
        if (sortOrder === "A-Z") {
            return a.name.localeCompare(b.name);
        }

        if (sortOrder === "Z-A") {
            return b.name.localeCompare(a.name);
        }

        return 0;
    });

    // Pagination
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;

    const currentPets = sortedPets.slice(
        indexOfFirstItem,
        indexOfLastItem
    );

    const totalPages = Math.ceil(
        sortedPets.length / itemsPerPage
    );
    
    
    const handleAddPet = async (data) => {
        try {
            const response = await addPet(data);

            const addedPet = {
                ...data,
                id: response.data.id
            };

            setPets((prevPets) => [...prevPets, addedPet]);

            reset();
            setShowForm(false);
        } catch (error) {
            console.log(error);
        }
    };

    const handleDeletePet = async (id) => {
        try {
            await deletePet(id);

            setPets((prevPets) => prevPets.filter((pet) => pet.id !== id));
        } catch (error) {
            console.log(error);
        }
    }

    const handleEditPet = async (id) => {
        const selectedPet = pets.find((pet) => pet.id === id);

        reset({
            name: selectedPet.name,
            type: selectedPet.type,
            breed: selectedPet.breed,
            age: selectedPet.age === "-" ? "" : String(selectedPet.age),
            owner: selectedPet.owner,
        });

        setEditId(id);
        setShowForm(true);
    }

    const handleUpdatePet = async (data) => {
    try {
        await updatePet(editId, data);

        setPets((prevPets) =>
            prevPets.map((pet) =>
                pet.id === editId ? { ...pet, ...data } : pet
            )
        );

        reset();
        setEditId(null);
        setShowForm(false);
        } catch (error) {
            console.log(error);
        }
    };

    const onSubmit = (data) => {
        console.log("Data berhasil divalidasi:", data);
        
        if (editId !== null) {
            handleUpdatePet(data);
        } else {
            handleAddPet(data);
        }
    };

    const petSchema = z.object({
        name: z.string(). min(1, "Pet name wajib di isi"),
        type: z.string(). min(1, "Type wajib di isi"),
        breed: z.string(). min(1, "Breed wajib di isi"),
        age: z.string(). min(1, "Age wajib di isi"),
        owner: z.string(). min(1, "Owner wajib di isi"),
    })

    const {
        register, handleSubmit, reset, formState: {errors}
    } = useForm({
        resolver: zodResolver(petSchema)
    });

    useEffect(() => {
        getPets()
        .then((response) => {
            setPets(response.data.map((user) => ({
                id: user.id,
                name: user.name,
                type: user.id % 2 === 0 ? "Dog" : "Cat",
                breed: user.address.city,
                age: "-",
                owner: user.username
            })));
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
                    <select
                        value={category}
                        onChange={(e) => {
                            setCategory(e.target.value);
                            setCurrentPage(1);
                        }}
                    >
                        <option value="All">All Categories</option>
                        <option value="Cat">Cat</option>
                        <option value="Dog">Dog</option>
                    </select>
                </div>
                <button onClick={() => {
                    reset();
                    setEditId(null);
                    setShowForm(true);
                }}>
                    Add Pet
                </button>
                
                {showForm && (
                    <div className="pet-form">
                        <h2>{editId !== null ? "Edit Pet" : "Add New Pet"}</h2>

                        <input type="text" placeholder="Pet Name" {...register("name")} />
                        {errors.name && <p>{errors.name.message}</p>}

                        <input type="text" placeholder="Type" {...register("type")}/>
                        {errors.type && <p>{errors.type.message}</p>}

                        <input type="text" placeholder="Breed" {...register("breed")} />
                        {errors.breed && <p>{errors.breed.message}</p>}

                        <input type="number" placeholder="Age" {...register("age")} />
                        {errors.age && <p>{errors.age.message}</p>}

                        <input type="text" placeholder="Owner" {...register("owner")} />
                        {errors.owner && <p>{errors.owner.message}</p>}

                        <button onClick={handleSubmit(onSubmit)}>Save</button>

                        <button onClick={() => {
                            reset();
                            setShowForm(false);
                            setEditId(null);
                        }}>Cancel</button>
                    </div>
                )}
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
                            {currentPets.map((pet) => (
                                <tr key={pet.id}>
                                    <td>{pet.name}</td>
                                    <td>{pet.type}</td>
                                    <td>{pet.breed}</td>
                                    <td>{pet.age}</td>
                                    <td>{pet.owner}</td>
                                    <td>
                                        <button onClick={() => handleEditPet(pet.id)}>Edit</button>
                                        <button onClick={() => handleDeletePet(pet.id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="pagination">
                        <button onClick={() => setCurrentPage(currentPage - 1)} disabled={currentPage === 1} >
                            Previous
                        </button>

                        <span>Page {currentPage} of {totalPages}</span>

                        <button onClick={() => setCurrentPage(currentPage + 1)} disabled={currentPage === totalPages} >
                            Next
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Pets;