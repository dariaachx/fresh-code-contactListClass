import { Component } from 'react'

export class Form extends Component {

  state = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    ...this.props.CurrentContact
  }

  handleSubmit = (e) => {
    e.preventDefault()
  }

  render() {
    return (
      <>
        <form onSubmit={this.handleSubmit}>

          <div className="input-item">
            <input type="text" placeholder="FirstName" 
            value={this.state.firstName}
            onChange={(e) => this.setState({ firstName: e.target.value })}/>
            <button onClick={() => this.setState({firstName: ''})}>X</button>
          </div>

          <div className="input-item">
            <input type="text" placeholder="LastName" 
            value={this.state.lastName}
            onChange={(e) => this.setState({lastName: e.target.value})}/>
            <button onClick={() => this.setState({lastName: ''})}>X</button>
          </div>

          <div className="input-item">
            <input type="email" placeholder="Email" 
            value={this.state.email}
            onChange={(e) => this.setState({email: e.target.value})}/>
            <button onClick={() => this.setState({email: ''})}>X</button>
          </div>

          <div className="input-item">
            <input type="number" placeholder="Phone" 
            value={this.state.phone}
            onChange={(e) => this.setState({phone: e.target.value})}/>
            <button onClick={() => this.setState({phone: ''})}>X</button>
          </div>

          <button type='submit'>Save</button>
          <button type='reset'>Delete</button>
        </form>
      </>
    )
  }
}

export default Form