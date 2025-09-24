import "./App.css";
import React from "react";
import Header from "./components/header";
import Footer from "./components/footer";
import Main from "./components/main";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {};
  }
  render() {
    return (
      <div className="wrapper">
        <Header />
        <Main />
        <Footer />
      </div>
    );
  }
}

export default App;
