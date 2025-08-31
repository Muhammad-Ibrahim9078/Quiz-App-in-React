import { useEffect, useState } from 'react'

function App() {
  const [getValue, setgetValue] = useState([])
  const [index, setIndex] = useState(0)
  const [shuffleAnswers, setshuffleAnswers] = useState([])

  const [selectedAns, setSelectedAns] = useState(null)
  const [isCorrectAns, setIsCorrectAns] = useState(null)
  const [score, setScore] = useState(0)   // ✅ yeh naya state add kia

  // API call
  useEffect(() => {
    getDataFromApi();
  }, [])

  // answers shuffle
  useEffect(() => {
    if (getValue.length > 0 && index < getValue.length) {
      let trueAns = getValue[index].correctAnswer
      let falseAns = getValue[index].incorrectAnswers
      let allAnswers = [...falseAns, trueAns]
      setshuffleAnswers(allAnswers.sort(() => Math.random() - 0.5))
    }
  }, [index, getValue])

  function getDataFromApi() {
    fetch("https://the-trivia-api.com/v2/questions")
      .then((data) => data.json())
      .then((data) => {
        console.log(data)
        setgetValue(data)
      })
      .catch(err => console.log(err))
  }

  if (getValue.length === 0) {
    return (
      <img src="https://static.wixstatic.com/media/68315b_30dbad1140034a3da3c59278654e1655~mv2.gif"
        alt="loading gif"
        width='150px' />
    )
  }

  function handleSelectAns(ans) {
    setSelectedAns(ans);
    if (ans === getValue[index].correctAnswer) {
      setIsCorrectAns(true);
      setScore(prev => prev + 1)   // ✅ sahi jawab per score +1
    } else {
      setIsCorrectAns(false);
    }
  }

  function nextBtn() {
    setIndex(index + 1)
    setSelectedAns(null)
    setIsCorrectAns(null)
  }

  

if (index >= getValue.length) {
  return (
    <div className="text-center mt-[80px]">
      <h2 className="text-xl font-bold mb-4">
        🎉 Quiz Complete 🎉 <br />
        Your Score: {score}/{getValue.length}
      </h2>

      <button 
        onClick={() => {
          setIndex(0); 
          setScore(0);
        }}
        className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition duration-300"
      >
        🔄 Play Again
      </button>
    </div>
  )
}


  return (
    <div>
      <div id='header'>
        <h1 className='text-[40px] font-black text-green-500'>IB Quiz App</h1>
        <br />

      </div>
      <br /><br />
      <div id='main'>

        <p className='font-bold text-[20px]'>Question {index + 1}</p>
        <p>{getValue[index].question.text}</p>
        <br />


        <div className='flex flex-col gap-2'>
        <p className='font-bold text-[20px] text-blue-500'>Select Answer</p>
          {shuffleAnswers.map((val, i) => (
            <button
              key={i}
              onClick={() => handleSelectAns(val)}
              className={`border px-4 py-2 m-2 rounded 
                ${selectedAns === val ? 
                  (isCorrectAns ? 'bg-blue-400' : 'bg-blue-400') 
                  : ''}`}
            >
              {val}
            </button>
          ))}
        </div>

      </div>

      <div className='mt-[20px]'>
        {selectedAns && (
        <button
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
          onClick={nextBtn}
        >
          Next ➡️
        </button>
      )}
      </div>


      <footer className='mt-[60px]'>
        <p>Developed by <span className='text-yellow-500'>Muhammad Ibrahim</span></p>
      </footer>

    </div>
  )
}

export default App
