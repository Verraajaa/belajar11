function Pet() {
    return(
        <div className="pet">
            <div className="pet-heaader">
                <h3>Pet Patients</h3>
                <p>Recently registered pets</p>
            </div>

            <div className="pet-all">
                <div className="pet-item">
                    <span className="pet-gambar">🐶</span>
                    <div>
                        <h4>Max</h4>
                    </div>
                    <span className="pet-teks">Dog</span>
                </div>

                <div className="pet-item">
                    <span className="pet-gambar">🐱</span>
                    <div>
                        <h4>Luna</h4>
                    </div>
                    <span className="pet-teks">Cat</span>
                </div>

                <div className="pet-item">
                    <span className="pet-gambar">🐰</span>
                    <div>
                        <h4>Coco</h4>
                    </div>
                    <span className="pet-teks">Rabbit</span>
                </div>
                <div className="pet-item">
                    <span className="pet-gambar">🐶</span>
                    <div>
                        <h4>Zaky</h4>
                    </div>
                    <span className="pet-teks">Dog</span>
                </div>
            </div>

            
        </div>
    );
}

export default Pet;