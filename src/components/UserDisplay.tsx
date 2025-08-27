import { Component, type ReactNode } from "react";

interface Props {
  username: string;
  age: number;
}

class UserDisplay extends Component<Props> {
  render(): ReactNode {
    const { username, age } = this.props;
    return (
      <div className="">
        <h1>{username}</h1>
        <p>Age: {age}</p>
      </div>
    );
  }
}

export default UserDisplay;
