import React from "react";
import Loading from "./components/Hoc/Loading";
import UserDisplay from "./components/UserDisplay";

interface AppProps {}
interface AppState {
  isLoading: boolean;
  userData: {
    name: string;
    age: number;
  };
}

class App extends React.Component<AppProps, AppState> {
  constructor(props: AppProps) {
    super(props);
    this.state = {
      isLoading: true,
      userData: {
        name: "Aung San",
        age: 65,
      },
    };
  }

  componentDidMount() {
    // Simulate loading data
    setTimeout(() => {
      this.setState({ isLoading: false });
    }, 2000);
  }

  render() {
    const EnhancedUserDisplay = Loading(UserDisplay);
    return (
      <div>
        <EnhancedUserDisplay
          isLoading={this.state.isLoading}
          name={this.state.userData.name}
          age={this.state.userData.age}
        />
      </div>
    );
  }
}

export default App;
