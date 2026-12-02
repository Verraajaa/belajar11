function Header() {
    return(
        <div className="header">
            <div className="search">
                <span></span>
                <input type="text" placeholder=" 🔍   Cari sesuatu..." />
            </div>

            <div className="header-profile">
                <span className="notification">🔔</span>

                <div className="profile">
                    <div className="avatar">👩🏻</div>
                    <span>Admin</span>
                </div>
            </div>
        </div>
    );  
}

export default Header;