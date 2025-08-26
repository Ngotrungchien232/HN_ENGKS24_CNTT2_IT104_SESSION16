import React, { Component } from "react";

export default class ClickCounter extends Component {

  state = {
    count: 0,
  };


  handleClick = () => {
 
    this.setState({
      count: this.state.count + 1,
    });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        
        <h2>Bạn đã click {this.state.count} lần</h2>

        <button
          onClick={this.handleClick}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Click me
        </button>
      </div>
    );
  }
}
