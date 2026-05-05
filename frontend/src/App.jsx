// import { useEffect, useState } from 'react'
// import './App.css'

// function App() {
//   const [message, setMessage] = useState("読み込み中...")

//   useEffect(() => {
//       fetch("http://localhost:8080/api/hello")
//         .then(res => res.text())
//         .then(data => res.setMessage(data))
//         .catch(err => setMessage("ゴミが"))
//   },[])

//   return(
//       <div>{message}</div>
//   )
// }

// export default App

import { useEffect, useState } from 'react'

function App() {
  const [message, setMessage] = useState("読み込み中...")

  useEffect(() => {
    // Spring BootのAPIを叩く
    fetch("http://localhost:8080/api/hello")
      .then(res => res.text())
      .then(data => setMessage(data))
      .catch(err => setMessage("エラーが発生したよ"))
  }, [])

  return (
    <div>
      <h1>フロントとバックが繋がった！</h1>
      <p>バックエンドからのメッセージ: {message}</p>
    </div>
  )
}

export default App