import { useEffect, useState } from "react";

function SearchPets() {
    const [search, setSearch] = useState("");
    const [debouncedSearch, setDebouncedSearch] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 500);

        return () => clearTimeout(timer);
    }, [search]);
    return (
        <div>
                <input type="text" value={search} 
                onChange={(e) => setSearch(e.target.value)} 
                placeholder="Cari hewan..." />
                <button type="submit">Search</button>
            <p>Hasil Pencarian : {debouncedSearch}</p>
        </div>
    );
}
export default SearchPets;