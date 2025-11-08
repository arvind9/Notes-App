import styled from 'styled-components'

export const BgContainer = styled.div`
  width: 90%;
  margin: auto;
  font-family: Roboto;
`
export const Heading = styled.h1`
  color: #4c63b6;
  font-family: Bree Serif;
  font-size: 50px;
  font-weight: normal;
  text-align: center;
`
export const InputContainer = styled.form`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  box-shadow: 0px 4px 16px 0px #bfbfbf;
  margin-bottom: 40px;
  border-radius: 5px;
`
export const InputTitle = styled.input`
  border: none;
  padding: 25px 25px;
  outline: none;
  color: #475569;
  font-weight: bold;
`
export const InputTextArea = styled.textarea`
  border: none;
  padding: 25px 25px;
  outline: none;
  width: 95%;
  color: #475569;
`
export const Button = styled.button`
  border: none;
  border-radius: 10px;
  background-color: #4c63b6;
  color: #fff;
  cursor: pointer;
  padding: 10px 20px;
  align-self: flex-end;
  margin: 30px;
`
export const NotesList = styled.ul`
  list-style-type: none;
  margin-left: -40px;

  max-width: 1250px;
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
`
export const NoNotesContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`
export const NoNoteHeading = styled.h1`
  color: #475569;
`
export const Image = styled.img`
  width: 10%;
`
export const Text = styled.p`
  color: #475569;
`
