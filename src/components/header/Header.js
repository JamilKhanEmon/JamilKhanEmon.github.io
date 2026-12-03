import React, {useContext} from "react";
import Headroom from "react-headroom";
import "./Header.scss";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import StyleContext from "../../contexts/StyleContext";
import {bigProjects, achievementSection} from "../../portfolio";

function Header() {
  const {
    isDark,
    activeRoom = "study",
    setActiveRoom,
    setShowExitModal
  } = useContext(StyleContext);

  const viewAchievement = achievementSection.display;
  const viewProjects = bigProjects && bigProjects.display;

  const handleRoomNav = roomId => {
    if (setActiveRoom) setActiveRoom(roomId);
    const studioEl = document.getElementById("studio-hero");
    if (studioEl) studioEl.scrollIntoView({behavior: "smooth"});
  };

  return (
    <Headroom>
      <header className={isDark ? "dark-menu header" : "header"}>
        <a href="/" className="logo studio-wordmark">
          <span className="wordmark-text">jamil.</span>
          <span className="online-badge">
            <span className="online-dot" />
            Online
          </span>
        </a>
        <input className="menu-btn" type="checkbox" id="menu-btn" />
        <label
          className="menu-icon"
          htmlFor="menu-btn"
          style={{color: "white"}}
        >
          <span className={isDark ? "navicon navicon-dark" : "navicon"}></span>
        </label>
        <ul className={isDark ? "dark-menu menu" : "menu"}>
          <li>
            <button
              type="button"
              className={`nav-room-btn ${
                activeRoom === "study" ? "active" : ""
              }`}
              onClick={() => handleRoomNav("study")}
            >
              Study
            </button>
          </li>
          <li>
            <button
              type="button"
              className={`nav-room-btn ${
                activeRoom === "bedroom" ? "active" : ""
              }`}
              onClick={() => handleRoomNav("bedroom")}
            >
              Bedroom
            </button>
          </li>
          <li>
            <button
              type="button"
              className={`nav-room-btn ${
                activeRoom === "balcony" ? "active" : ""
              }`}
              onClick={() => handleRoomNav("balcony")}
            >
              Balcony
            </button>
          </li>
          {viewProjects && (
            <li>
              <a href="#projects">Projects</a>
            </li>
          )}
          {viewAchievement && (
            <li>
              <a href="#publications">Publications</a>
            </li>
          )}
          <li>
            <a href="#contact">Contact</a>
          </li>
          <li>
            <button
              type="button"
              className="nav-exit-btn"
              onClick={() => setShowExitModal && setShowExitModal(true)}
            >
              Exit
            </button>
          </li>
          <li>
            {/* eslint-disable-next-line jsx-a11y/anchor-is-valid */}
            <a>
              <ToggleSwitch />
            </a>
          </li>
        </ul>
      </header>
    </Headroom>
  );
}
export default Header;
