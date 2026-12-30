import Statistics from "./components/Statistics/Statistic"
import FriendList from "./components/FriendList/FriendList"
import data from "../data.json"
import friends from "../friends.json"
import './App.css'

function App() {
  return (
    <>
      <Statistics title="Upload stats" stats={data} />;
      <Statistics stats={data} />;
      <FriendList friends={friends} />
    </>
  )
}

export default App
