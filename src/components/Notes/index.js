import {useState} from 'react'
import {v4 as uuidv4} from 'uuid'
import NoteItem from '../NoteItem'
import {
  BgContainer,
  Heading,
  InputContainer,
  InputTitle,
  InputTextArea,
  Button,
  NotesList,
  NoNotesContainer,
  NoNoteHeading,
  Image,
  Text,
} from './styledComponents'

const Notes = () => {
  const [title, setTitle] = useState('')
  const [notes, setNotes] = useState('')
  const [notesList, setNotesList] = useState([])

  const onChangeTitle = event => setTitle(event.target.value)
  const onChangeNotes = event => setNotes(event.target.value)

  const onAddNotes = event => {
    event.preventDefault()
    const newNotes = {
      id: uuidv4(),
      title,
      notes,
    }
    setNotesList(prevNotes => [...prevNotes, newNotes])
    setTitle('')
    setNotes('')
  }

  return (
    <BgContainer>
      <Heading>Notes</Heading>
      <InputContainer onSubmit={onAddNotes}>
        <InputTitle
          placeholder="Title"
          type="text"
          value={title}
          onChange={onChangeTitle}
        />
        <InputTextArea
          placeholder="Take a Note..."
          rows="3"
          value={notes}
          onChange={onChangeNotes}
        />
        <Button type="submit">Add</Button>
      </InputContainer>
      {notesList.length !== 0 ? (
        <NotesList>
          {notesList.map(eachNote => (
            <NoteItem key={eachNote.id} noteDetails={eachNote} />
          ))}
        </NotesList>
      ) : (
        <NoNotesContainer>
          <Image
            src="https://assets.ccbp.in/frontend/hooks/empty-notes-img.png"
            alt="notes empty"
          />
          <NoNoteHeading>No Notes Yet</NoNoteHeading>
          <Text>Notes you add will appear here</Text>
        </NoNotesContainer>
      )}
    </BgContainer>
  )
}

export default Notes
