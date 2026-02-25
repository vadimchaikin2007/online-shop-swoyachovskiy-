import { Component, type ChangeEvent, type FormEvent } from "react";

// Определяем структуру состояния
interface ChooseSizeState {
  value: string;
}
type NoProps = Record<string, never>; //Это явно говорит TypeScript: «В этом объекте никогда не должно быть никаких ключей».

// React.Component<PropsType, StateType>
class ChooseSize extends Component<NoProps, ChooseSizeState> {
  constructor(props: NoProps) {
    super(props);
    this.state = { value: "L" }; // Заменил "coconut" на реальный размер

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleChange(event: ChangeEvent<HTMLSelectElement>) {
    this.setState({ value: event.target.value });
  }

  handleSubmit(event: FormEvent<HTMLFormElement>) {
    alert("Выбранный размер: " + this.state.value);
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
          <option value="S"> S </option>
          <option value="M"> M </option>
          <option value="L"> L </option>
        </select>
      </form>
    );
  }
}

export default ChooseSize;
