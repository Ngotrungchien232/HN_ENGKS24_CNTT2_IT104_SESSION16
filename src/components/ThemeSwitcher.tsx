import { Component } from "react";
import "./ThemeSwitcher.css"; 

export default class ThemeSwitcher extends Component {
 
  state = {
    isDarkMode: false,
  };

  
  toggleTheme = () => {
    this.setState({
      isDarkMode: !this.state.isDarkMode,
    });
  };

  render() {
 
    const { isDarkMode } = this.state;

    return (
      <div className={isDarkMode ? "dark" : "light"}>
        <h2>
          {isDarkMode ? " Chế độ Tối đang bật" : " Chế độ Sáng đang bật"}
        </h2>

        <button onClick={this.toggleTheme} className="btn">
          Chuyển theme
        </button>
      </div>
    );
  }
}
