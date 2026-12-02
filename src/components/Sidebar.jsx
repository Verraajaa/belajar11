function Sidebar({ activePage, onNavigate }) {
    return(
        <div className="sidebar">
            <div className="logo">
                <h2>🐾 PawCareEya</h2>
                <p>Pet Clinic Management</p>
            </div>

            <div className="menu">
                <div className={`menu-item ${activePage === "Dashboart" ? "active" : ""}`}
                onClick={() => onNavigate("Dashboard")}>Dashboard</div>
                <div 
                className={`menu-item ${activePage === "Pets" ? "active" : ""}`} 
                onClick={() => onNavigate("Pets")}>Pets</div>
                <div className="menu-item">Owners</div>
                <div className="menu-item">Appointments</div>
                <div className="menu-item">Veterinarians</div>
                <div className="menu-item">Medical Records</div>
                <div className="menu-item">Settings</div>
            </div>

            <div className="sidebar-footer">
                <p>Healthy Pets,</p>
                <p>Happy Life 💙</p>
            </div>
        </div>
    );
}

export default Sidebar;