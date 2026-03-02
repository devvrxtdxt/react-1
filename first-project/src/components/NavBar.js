import React from "react";
import "../styles/NavBar.css";

class NavBar extends React.Component {
  state = {};
  render() {
    return (
      <nav className="navbar navbar-expand-lg bg-body-dark">
        <div className="container-fluid">
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link" aria-current="page" href="football">
                  Football
                </a>
              </li>
              {/* <a className="navbar-brand" href="#">Football</a> */}
              <li className="nav-item">
                <a className="nav-link" aria-current="page" href="cricket">
                  Cricket
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" aria-current="page" href="esports">
                  Esports
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" aria-current="page" href="result">
                Tournaments
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" aria-current="page" href="signin">
                Sign-in 
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link"  aria-current="page"  href="signup">
                  Sign-up  
                </a>
              </li>
              {/* <li className="nav-item">
                <a className="nav-link data" aria-current="page" href="#"></a>
              </li> */}
              <li className="nav-item dropdown">
                {/* <a className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false"> */}
                {/* </a> */}
                <ul className="dropdown-menu">
                  <li>
                    <a className="dropdown-item" href="#">
                      FreeFire Max
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      BGMI
                    </a>
                  </li>
                  {/* <li><hr className="dropdown-divider" /></li> */}
                  <li>
                    <a className="dropdown-item" href="#">
                      FIFA
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
            <form className="d-flex" role="search">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
              <button className="btn btn-outline-success" type="submit">
                Search
              </button>
            </form>
          </div>
        </div>
      </nav>
    );
  }
}

export default NavBar;
