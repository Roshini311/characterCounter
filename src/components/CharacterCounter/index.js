import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'
import './index.css'

class CharacterCounter extends Component {
  state = {
    userInput: '',
    charactersList: [],
  }

  onChangeInput = event => {
    this.setState({userInput: event.target.value})
  }

  onAddCharacter = event => {
    event.preventDefault()
    const {userInput} = this.state

    if (userInput === '') {
      return
    }

    const newCharacter = {
      id: uuidv4(),
      text: userInput,
      count: userInput.length,
    }

    this.setState(prevState => ({
      charactersList: [...prevState.charactersList, newCharacter],
      userInput: '',
    }))
  }

  renderNoInputsView = () => (
    <div className="no-inputs-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-user-inputs-img.png"
        alt="no user inputs"
        className="no-inputs-img"
      />
    </div>
  )

  renderCharactersList = () => {
    const {charactersList} = this.state

    return (
      <ul className="characters-list">
        {charactersList.map(eachItem => (
          <li key={eachItem.id} className="character-item">
            <p className="character-text">
              {eachItem.text} : {eachItem.count}
            </p>
          </li>
        ))}
      </ul>
    )
  }

  render() {
    const {userInput, charactersList} = this.state

    return (
      <div className="app-container">
        <div className="counter-container">
          <div className="left-container">
            <h1 className="heading">Count the characters like a Boss...</h1>
            {charactersList.length === 0
              ? this.renderNoInputsView()
              : this.renderCharactersList()}
          </div>

          <div className="right-container">
            <h1 className="heading">Character Counter</h1>
            <form className="input-container" onSubmit={this.onAddCharacter}>
              <input
                type="text"
                className="input"
                value={userInput}
                onChange={this.onChangeInput}
                placeholder="Enter the Characters here"
              />
              <button type="submit" className="add-button">
                Add
              </button>
            </form>
          </div>
        </div>
      </div>
    )
  }
}

export default CharacterCounter
