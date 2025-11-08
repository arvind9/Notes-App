import {NotesContainer, Title, Note} from './styledComponents'

const NoteItem = props => {
  const {noteDetails} = props
  const {title, notes} = noteDetails

  return (
    <NotesContainer>
      <Title>{title}</Title>
      <Note>{notes}</Note>
    </NotesContainer>
  )
}

export default NoteItem
