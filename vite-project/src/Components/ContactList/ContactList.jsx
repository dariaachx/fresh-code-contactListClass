import { Component } from 'react'
import ContactItem from '../ContactItem/ContactItem'

export class ContactList extends Component {
  render() {
    return (
      <>
        {this.props.contacts.map(contact => (
          <ContactItem 
            key={contact.id} 
            contact={contact}
            // onDelete={this.handleDelete}
          />
        ))}
      </>
    )
  }
}

export default ContactList