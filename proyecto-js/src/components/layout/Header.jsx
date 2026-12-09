/* eslint-disable react/prop-types */
const Header = ({ userEmail, onSignOut }) => {
  return (
    <header className="site-header">
      <div className="container header-bar">
        <div className="brand-group">
          <span className="brand-eyebrow">Portal Tecnológico</span>
          <h1 className="brand-title">Inteligencia Artificial</h1>
          <p className="header-subtitle">
            Explorando el futuro de la tecnología y su impacto real
          </p>
        </div>

        <div className="header-actions">
          {userEmail && <span className="user-badge">{userEmail}</span>}
          <button
            type="button"
            onClick={onSignOut}
            className="btn-secondary"
          >
            Cerrar sesión
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
