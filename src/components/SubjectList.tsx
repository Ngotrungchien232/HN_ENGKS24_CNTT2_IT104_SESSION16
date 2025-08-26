import { Component } from "react";
import "../components/SubjectList.css";   

type State = {
  subjects: string[];
};

export default class SubjectList extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    // Khởi tạo state chứa danh sách môn học
    this.state = {
      subjects: ["Toán", "Văn", "Anh", "Hóa", "Sinh"],
    };
  }

  render() {
    return (
      <div className="wrapper">
        <h2>Danh sách môn học</h2>
        <ul className="list">
          {this.state.subjects.map((subject, index) => (
            <li key={index} className="item">
              {subject}
            </li>
          ))}
        </ul>
      </div>
    );
  }
}
