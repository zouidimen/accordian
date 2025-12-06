import React from 'react'
import ReactDOM from 'react-dom'
import './index.css'
import {useState} from 'react'

const items = [
  {
    id: 1,
    question: 'Where are these chairs assembled ?',
    answer:
      'Lorem ipsum dolor sit amet consectetur adipisicing elit. Eveniet ipsam esse tempore quam officiis commodi? Doloribus repellendus deserunt nemo harum.',
  },
  {
    id: 2,
    question: 'How long do I have to return my chair ?',
    answer:
      'You have 30 days to return your chair as long as it is in perfect condition.',
  },
  {
    id: 3,
    question: 'Do you ship to countries outside the EU ?',
    answer: 'Yes, we ship worldwide. Shipping costs depend on your location.',
  },
]

function App() {
  return (
    <div>
      <Accordian item={items} />
    </div>
  )
}

function Accordian({item}) {
  return (
    <div>
      {item.map((ele, i) => (
        <AccordianItems
          key={ele.id}
          question={ele.question}
          answer={ele.answer}
          num={i}
        />
      ))}
    </div>
  )
}

function AccordianItems({question, answer, num}) {
  const [IsOpen, setIsOpen] = useState(false)
  function handleToggle() {
    setIsOpen((curr) => !curr)
  }

  return (
    <div
      className={`accordianitems ${IsOpen ? 'open' : ''}`}
      onClick={handleToggle}
    >
      <div className="header">
        <p className="number">{num < 9 ? `0${num + 1}` : num + 1}</p>
        <h3 className="question">{question}</h3>
        <p className="icon">{IsOpen ? '-' : '+'}</p>
      </div>
      <span>{IsOpen && answer}</span>
    </div>
  )
}
ReactDOM.render(<App />, document.getElementById('root'))
