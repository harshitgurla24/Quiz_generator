import { useState } from 'react'
import { GoogleGenAI } from '@google/genai';
import './App.css'

function App() {
  
  
  const [topic, setTopic] = useState('')
  const [number, setNumber] = useState('')
  const [level, setLevel] = useState("")
  const [questions, setQuestions] = useState('')
  
  const handelGenerate =  async () =>{
    const ai = new GoogleGenAI({});

    const prompt = `Give me a ${number} questions on topic "${topic}" and that questions should have to be in ${level} level and with question 4 options should have to be and correct answer also. `
  
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });
      // setQuestions(response.text)
      console.log(response.text);
    } catch (err) {
      setQuestions(prompt)
      console.log("error");
    }
  }


  return (
    <>
      <div>
        <form action="submit" onChange={handelGenerate}>

          <label>Enter topic</label>
          <input 
          type="text" 
          placeholder='enter topic'
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          /><br></br>
  
          <label>Question Numbers</label>
          <input 
          type="number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
           /><br></br>
  
          <label>Level</label>
          <select 
            value={level}
            onChange={(e) => setLevel(e.target.value)}>
            <option value="easy">Easy</option>
            <option value="medium">medium</option>
            <option value="hard">hard</option>
          </select><br></br>
  
          <button type='submit'>Generate</button>

        </form>
      </div>
      <div>
        <p>
          {questions}
        </p>
      </div>
    </>
  )
}

export default App
