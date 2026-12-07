import './App.css'
import { Component } from 'react'
import ContactList from './Components/ContactList/ContactList'
import Form from './Components/Form/Form'

export class App extends Component {

  state = {
    contacts: [],
    currentContact: null
  }

  // handleDelete = (id) => {
  //   this.setState((contactsArr) =>
  //   contactsArr.filter(contact => contact.id !== id))
  // }

  render() {
    return (
      <>
        <h1>Contact List</h1>
        <ContactList
         contacts={this.state.contacts}
        //  onDelete={this.handleDelete} 
         />
        <Form />
        <button>New</button>
      </>
    )
  }
}

export default App