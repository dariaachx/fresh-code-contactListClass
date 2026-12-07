import { Component } from 'react'

export class ContactItem extends Component {
  render() {
    return (
      <>
        {this.props.contact.name} {this.props.contact.lastName}
      </>
    )
  }
}

export default ContactItem