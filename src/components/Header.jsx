function Header({ search, setSearch }) {
    return(
        <div className="header">
            <div className="search">
                <input type="text" placeholder=" 🔍   Cari sesuatu..." 
                value={search} onChange={(e) => setSearch(e.target.value)} />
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