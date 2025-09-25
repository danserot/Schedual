import React, { Component } from "react";
import Calendar from "./calendar";
import Login from "./login";
export class Header extends Component {
  constructor() {
    super();
    this.state = { isOpen: false };
  }
  render() {
    return (
      <header>
        <div className="logo">
          <h1>Расписание</h1>
          <p>На сегодня</p>
        </div>
        <div>
          <div onClick={() => this.setState({ isOpen: !this.state.isOpen })}>
            <h3>Account</h3>
            
            {this.state.isOpen ? <Login /> : <></>}
          </div>
          <Calendar />
        </div>
      </header>
    );
  }
}

export default Header;
