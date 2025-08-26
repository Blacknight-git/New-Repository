    import { useState } from "react";
    import StudentCard from "./components/StudentCard";
    import TicketGenerator from "./components/ticketgenerator";
    import TodoList from "./components/todo";
    import DarkMode from "./components/DarkMode";
    import LoginForm from "./components/LoginForm";
    import Teachertable from "./components/Teachertable";
    import "./index.css";

    function App() {
      const [role, setRole] = useState("dev");
      const [students] = useState([
        {
          name: "Jane",
          age: 16,
          favSub: "Maths",
          pic: "https://images.pexels.com/photos/2104252/pexels-photo-2104252.jpeg",
        },
        {
          name: "John",
          age: 16,
          favSub: "Physics",
          pic: "https://images.pexels.com/photos/2405208/pexels-photo-2405208.jpeg",
        },
        {
          name: "Michael",
          age: 17,
          favSub: "History",
          pic: "https://images.pexels.com/photos/1452127/pexels-photo-1452127.jpeg",
        },
        {
          name: "Lola",
          age: 15,
          favSub: "Geography",
          pic: "https://images.pexels.com/photos/1326946/pexels-photo-1326946.jpeg",
        },
        {
          name: "Sydney",
          age: 17,
          favSub: "Maths",
          pic: "https://images.pexels.com/photos/2121122/pexels-photo-2121122.jpeg",
        },
        {
          name: "Matthew",
          age: 16,
          favSub: "Geography",
          pic: "https://images.pexels.com/photos/998902/pexels-photo-998902.jpeg",
        },
        {
          name: "Mary",
          age: 13,
          favSub: "English",
          pic: "https://images.pexels.com/photos/774091/pexels-photo-774091.jpeg",
        },
        {
          name: "Jude",
          age: 13,
          favSub: "Chemistry",
          pic: "https://images.pexels.com/photos/935990/pexels-photo-935990.jpeg",
        },
        {
          name: "Oscar",
          age: 13,
          favSub: "Maths",
          pic: "https://images.pexels.com/photos/2588337/pexels-photo-2588337.jpeg",
        },
        {
          name: "Michael",
          age: 18,
          favSub: "Biology",
          pic: "https://images.pexels.com/photos/913059/pexels-photo-913059.jpeg",
        },
        {
          name: "Anne",
          age: 18,
          favSub: "Biology",
          pic: "https://images.pexels.com/photos/1066109/pexels-photo-1066109.jpeg",
        },
        {
          name: "Oscar",
          age: 14,
          favSub: "ICT",
          pic: "https://images.pexels.com/photos/4144692/pexels-photo-4144692.jpeg",
        },
        {
          name: "Brian",
          age: 16,
          favSub: "Chemistry",
          pic: "https://images.pexels.com/photos/4100420/pexels-photo-4100420.jpeg",
        },
        {
          name: "Janet",
          age: 17,
          favSub: "Economics",
          pic: "https://images.pexels.com/photos/3050762/pexels-photo-3050762.jpeg",
        },
        {
          name: "Esther",
          age: 19,
          favSub: "English",
          pic: "https://images.pexels.com/photos/128881/beautiful-girl-smiling-da-128881.jpeg",
        },
        {
          name: "Kevin",
          age: 15,
          favSub: "Physics",
          pic: "https://images.pexels.com/photos/6256131/pexels-photo-6256131.jpeg",
        },
        {
          name: "Conrad",
          age: 19,
          favSub: "Chemistry",
          pic: "https://images.pexels.com/photos/18891640/pexels-photo-18891640.jpeg",
        },
        {
          name: "Martha",
          age: 16,
          favSub: "English",
          pic: "https://images.pexels.com/photos/1462630/pexels-photo-1462630.jpeg",
        },
        {
          name: "Felicia",
          age: 19,
          favSub: "History",
          pic: "https://images.pexels.com/photos/33404519/pexels-photo-33404519.jpeg",
        },
        {
          name: "Julia",
          age: 16,
          favSub: "Maths",
          pic: "https://images.pexels.com/photos/1843667/pexels-photo-1843667.jpeg",
        },
      ]);

      const teachers = [
        { id: 1, name: "Mr. Smith", gender: "Male", subject: "Maths" },
        { id: 2, name: "Mr. Jonah", gender: "Male", subject: "Physics" },
        { id: 3, name: "Mrs. Simon", gender: "Female", subject: "English" },
        { id: 4, name: "Ms. Felicia", gender: "Female", subject: "History" },
        { id: 5, name: "Mrs. Ndubuisi", gender: "Female", subject: "Chemistry" },
        { id: 6, name: "Ms. Hope", gender: "Female", subject: "Geography" },
        { id: 7, name: "Mr. Nosa", gender: "Male", subject: "Marketing" },
        { id: 8, name: "Mr. Adams", gender: "Male", subject: "Biology" },
        { id: 9, name: "Mrs. Grace", gender: "Female", subject: "Literature" },
        { id: 10, name: "Mrs. Omolara", gender: "Female", subject: "CRS" },
        {
          id: 11,
          name: "Ms. Elizabeth",
          gender: "Female",
          subject: "Arts & Crafts",
        },
        { id: 12, name: "Mr. Jonathan", gender: "Male", subject: "Economics" },
        { id: 13, name: "Mrs. Evelyn", gender: "Female", subject: "Accounting" },
        { id: 14, name: "Mr. Yusuf", gender: "Male", subject: "Civic Educatiion" },
        { id: 15, name: "Ms. Esther", gender: "Female", subject: "Government" },
        { id: 16, name: "Mr. Osas", gender: "Male", subject: "Technical Drawing" },
        { id: 17, name: "Mrs. Abraham", gender: "Female", subject: "ICT" },
        { id: 18, name: "Mr. Emeke", gender: "Male", subject: "PHE" },
        { id: 19, name: "Mrs. Gloria", gender: "Female", subject: "Science" },
        {
          id: 20,
          name: "Mrs. Adetunji",
          gender: "Female",
          subject: "Agricultural Science",
        },
      ];

      const [count, setCount] = useState(0);
      const [darkMode, setDarkMode] = useState(false); 

      const toggleTheme = () => setDarkMode(!darkMode);



      return (
        <>
          <div className="flex flex-col gap-3 items-center justify-center"   style={{
            background: darkMode ? "#1e293b" : "#f1f5f9",
            color: darkMode ? "#f8fafc" : "#0f172a",
            minHeight: "100vh",
            padding: "20px",
          }}>

            <h2 className="text-7xl font-bold p-5">Students</h2>
            <div className="flex flex-wrap justify-center">
              {students.map((student) => {
                console.log(students);
                return (
                  <StudentCard
                    name={student.name}
                    age={student.age}
                    favSub={student.favSub}
                    pic={student.pic}
                  />
                );
              })}
            </div>
            <h2 className="text-5xl font-bold p-5">Teachers</h2>
            <table className="table-auto border-collapse border border-gray-400 border-separate">
              <thead>
                <tr>
                  <th className="border-2 border-solid border-black">S/N</th>
                  <th className="border-2 border-solid border-black">Name</th>
                  <th className="border-2 border-solid border-black">Gender</th>
                  <th className="border-2 border-solid border-black">Subject</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map((teacher, index) => {
                  console.log(teachers);
                  return (
                    <Teachertable
                      key={index}
                      id={teacher.id}
                      name={teacher.name}
                      gender={teacher.gender}
                      subject={teacher.subject}
                    />
                  );
                })}
              </tbody>
            </table>
            <div>
              <button onClick={() => setCount(count - 1)}>-</button>
              <h1>{count}</h1>
              <button onClick={() => setCount(count + 1)}>+</button>
            </div>
                  <h2 className="text-3xl">Login</h2> 
          <LoginForm />
          <button onClick={toggleTheme}>
            {darkMode ? "Light" : "Dark"} Mode
          </button>
          <TodoList />
          <h2 className="text-3xl">Ticket Generator</h2>
          <TicketGenerator />
          </div>
        </>
      )
    }

    export default App;
