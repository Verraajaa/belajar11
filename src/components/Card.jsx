function Card() {
    return(
        <div className="card-container">
            <div className="card">
                <div className="card-icon">🐾</div>

                <div className="card-info">
                    <p>Total Pets</p>
                    <h2>248</h2>
                </div>
            </div>

            <div className="card">
                <div className="card-icon">👥</div>

                <div className="card-info">
                    <p>Owners</p>
                    <h2>186</h2>
                </div>
            </div>

            <div className="card">
                <div className="card-icon">📅</div>

                <div className="card-info">
                    <p>Appointment</p>
                    <h2>32</h2>
                </div>
            </div>

            <div className="card">
                <div className="card-icon">🩺</div>

                <div className="card-info">
                    <p>Veterinarians</p>
                    <h2>8</h2>
                </div>
            </div>
        </div>
    );
}

export default Card;