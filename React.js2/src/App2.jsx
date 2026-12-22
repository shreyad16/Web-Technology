function StudentCard({name, age, course}) {
    return (
        <h2>{name} - {age} - {course}</h2>
    )
}
function App2() {
    return (
        <>
            <StudentCard name='Shreya' age='19' course='B.Tech' />
            
        </>
    )
};
export default App2