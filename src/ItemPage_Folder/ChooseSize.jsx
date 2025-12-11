import React from "react";
class ChooseSize extends React.Component {
  constructor(props) {
    super(props);
    this.state = { value: "coconut" };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleChange(event) {
    this.setState({ value: event.target.value });
  }

  handleSubmit(event) {
    alert("Ваш любимый вкус: " + this.state.value);
    event.preventDefault();
  }

  render() {
    return (
      <form onSubmit={this.handleSubmit} className="size_form">
        <label className="form_label">Size</label>
        <select
          value={this.state.value}
          onChange={this.handleChange}
          className="size_select"
        >
          <option value="grapefruit"> S </option>
          <option value="lime"> M </option>
          <option value="coconut"> L </option>
          {/* < option value = "mango" > Манго </ option > */}
        </select>
        {/* < input type = "submit" value = "Отправить" /> */}
      </form>
    );
  }
}

export default ChooseSize;
