import  { Component } from "react";

export default class UserForm extends Component {
  state = {
    name: "",
    email: "",
    age: "",
    error: "",
    submittedData: null
  };

  // xử lý thay đổi input
  handleChange = (e) => {
    const { name, value } = e.target;
    this.setState({ [name]: value });
  };

  // xử lý submit
  handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, age } = this.state;

    // validation
    if (!email.includes("@")) {
      this.setState({ error: "Email không hợp lệ", submittedData: null });
      return;
    }
    if (age < 0) {
      this.setState({ error: "Tuổi không được âm", submittedData: null });
      return;
    }

    // hợp lệ
    this.setState({
      error: "",
      submittedData: { name, email, age }
    });
  };

  // xử lý reset form
  handleReset = () => {
    this.setState({
      name: "",
      email: "",
      age: "",
      error: "",
      submittedData: null
    });
  };

  render() {
    const { name, email, age, error, submittedData } = this.state;

    return (
      <div style={{ border: "1px solid black", padding: "20px", width: "300px" }}>
        <h3> Nhập thông tin người dùng</h3>
        <form onSubmit={this.handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Họ tên"
            value={name}
            onChange={this.handleChange}
          />
          <br />
          <input
            type="text"
            name="email"
            placeholder="Email"
            value={email}
            onChange={this.handleChange}
          />
          <br />
          <input
            type="number"
            name="age"
            placeholder="Tuổi"
            value={age}
            onChange={this.handleChange}
          />
          <br />
          <button type="submit">Gửi</button>
          <button type="button" onClick={this.handleReset}>
            Xóa tất cả
          </button>
        </form>

        {error && <p style={{ color: "red" }}> {error}</p>}

        {submittedData && (
          <div style={{ marginTop: "20px", border: "1px solid gray", padding: "10px" }}>
            <h4> Thông tin đã nhập:</h4>
            <p>Họ tên: {submittedData.name}</p>
            <p>Email: {submittedData.email}</p>
            <p>Tuổi: {submittedData.age}</p>
          </div>
        )}
      </div>
    );
  }
}
