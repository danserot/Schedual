import React, { Component } from "react";
import Calendar from "./calendar";
export class Header extends Component {
   constructor() {
    super();

}
  render() {
    return (
      <header>
        <div className="logo">
          <h1>Расписание</h1>
          <p>На сегодня</p>
        </div>
        <div>
          <h3>Account</h3>
          <Calendar />
        </div>
      </header>
    );
  }
}

export default Header;
