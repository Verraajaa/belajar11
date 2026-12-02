function Actions() {
    return(
        <div className="action">
            <h3>Quick Actions</h3>

            <div className="action-button">
                <button>
                    <span>➕</span>
                    Add New Pet
                </button>
                <button>
                    <span>📅</span> 
                    New Appointment
                </button>
                <button>
                    <span>👤</span> 
                    Add Owner
                </button>
            </div>
        </div>
    );
}

export default Actions;