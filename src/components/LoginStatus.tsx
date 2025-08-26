import { Component } from "react";
import "./LoginStatus.css";

type State = {
  isLoggedIn: boolean;
};

export default class LoginStatus extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      isLoggedIn: false,
    };
  }


  toggleLogin = () => {
    this.setState({ isLoggedIn: !this.state.isLoggedIn });
  };

  render() {

    const { isLoggedIn } = this.state;

    return (
      <div className="login-container">
        {isLoggedIn ? (
          <div className="message success">
             Xin chào, User!
            <button onClick={this.toggleLogin} className="btn logout">
              Đăng xuất
            </button>
          </div>
        ) : (
          <div className="message warning">
             Vui lòng đăng nhập để tiếp tục.
            <button onClick={this.toggleLogin} className="btn login">
              Đăng nhập
            </button>
          </div>
        )}
      </div>
    );
  }
}
