import ListGroup from "./components/ListGroup/ListGroup";
import UserList from "./components/UserList";

function App() {
  const items = [
    "Batman",
    "Superman",
    "Wonder Woman",
    "Green Lantern",
    "Flash",
    "Aquaman",
  ];

  const handleSelectItem = (item: string) => {
    console.log(item);
  };

  return (
    <ListGroup
      items={items}
      heading={"Heroez"}
      onSelectItem={handleSelectItem}
    />
  );
}

export default App;
