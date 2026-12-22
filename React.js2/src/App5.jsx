function App5(){
   const handleClick = () => 
     alert('Rachana got clicked!');

   return <button onClick={handleClick}>Click Rachana</button>;
}

function Input(){
    return (
        <input onChange={(e) => console.log(e.target.value)} />
        );
}
export default App5

