
import "./Topbar.scss";

function Topbar(props) {
const onMenuClick = props.onMenuClick;
const darkMode = props.darkMode;
const onToggleTheme = props.onToggleTheme;
const onMessagesClick = props.onMessagesClick;

return (
<header className="topbar">
    <div className="topbar-main">
        {/* Mobile Menu */}
        <button type="button" className="mobile-menu-btn" onClick={onMenuClick} aria-label="Open menu">
            <span></span>
            <span></span>
            <span></span>
        </button>

        {/* Desktop Search */}
        <div className="topbar-search desktop-search">
            <span className="search-icon">
                <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                    <path d="m16 16 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
            </span>
            <input type="text" placeholder="Search anything..." />
        </div>

        <div className="topbar-actions">
            {/* Theme */}
            <button type="button" className={ "theme-toggle" + (darkMode ? " dark-active" : "" ) }
                onClick={onToggleTheme} aria-label="Theme">
                <span className="theme-icon moon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                    </svg>
                </span>
                <span className="theme-icon sun">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z"/>
                        <path d="M12 1v3M12 20v3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M1 12h3M20 12h3M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"/>
                    </svg>
                </span>
                <span className="theme-circle"></span>
            </button>

            {/* Notifications */}
            <button type="button" className="notification-btn" aria-label="Notifications" onClick={onMessagesClick}>
                <svg viewBox="0 0 24 24" fill="none">
                    <path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z" stroke="currentColor" strokeWidth="1.8"
                        strokeLinejoin="round" />
                    <path d="M10 21h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <span className="notification-count">3</span>
            </button>

            {/* User */}
            <div className="user-profile">
                <div className="user-avatar">
                    <img src="public/images/1779020955271.png" alt="#" />
                </div>

                <div className="user-info">
                    <strong>Mina</strong>
                    <span>Administrator</span>
                </div>

                <span className="user-arrow">
                    <svg viewBox="0 0 24 24" fill="none">
                        <path d="m7 9 5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                            strokeLinejoin="round" />
                    </svg>
                </span>
            </div>
        </div>
    </div>

    {/* Mobile Search */}
    <div className="mobile-search">
        <div className="topbar-search">
            <span className="search-icon">
                <svg viewBox="0 0 24 24" fill="none">
                    <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                    <path d="m16 16 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
            </span>
            <input type="text" placeholder="Search anything..." />
        </div>
    </div>
</header>
);
}

export default Topbar;

