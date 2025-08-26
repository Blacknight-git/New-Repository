import { useState } from 'react'
import StudentCard from './components/Student-Card';
import TeacherRow from './components/Teacher-table';
import './index.css'

function App() {
  const [role, setRole] = useState('dev');
  const Students = [
    { name: 'Jane', age: 16, favSub: 'Maths', pic: "https://www.pexels.com/photo/photo-of-girl-wearing-brown-shirt-2104252/"},
    { name: 'John', age: 16, favSub: 'Physics', pic: "https://www.pexels.com/photo/photo-of-teenage-boy-sitting-beside-gray-pillar-2405208/"},
    { name: 'Michael', age: 17, favSub: 'History', pic: "https://www.pexels.com/photo/selective-focus-photography-of-man-with-blonde-hair-1452127/"},
    { name: 'Lola', age: 15, favSub: 'Geography', pic: "https://www.pexels.com/photo/woman-sitting-next-to-table-and-right-hand-on-ear-1326946/"},
    { name: 'Sydney', age: 17, favSub: 'Maths', pic: "https://www.pexels.com/photo/woman-in-gray-jacket-standing-near-brown-tree-789315/"},
    { name: 'Matthew', age: 16, favSub: 'Geography', pic: "https://www.pexels.com/photo/boy-in-yellow-crew-neck-t-shirt-sitting-on-chair-4144099/"},
    { name: 'Mary', age: 13, favSub: 'English', pic: "https://www.pexels.com/photo/smiling-girl-with-blonde-hair-wearing-black-crew-neck-shirt-774091/"},
    { name: 'Jude', age: 13, favSub: 'Chemistry', pic: "https://www.pexels.com/photo/sitting-boy-wearing-black-and-white-long-sleeved-shirt-and-blue-denim-jeans-935990/"},
    { name: 'Oscar', age: 13, favSub: 'Maths', pic: "https://www.pexels.com/photo/sitting-boy-wearing-black-and-white-long-sleeved-shirt-and-blue-denim-jeans-935990/"},
    { name: 'Michael', age: 18, favSub: 'Biology', pic: "https://www.pexels.com/photo/photography-of-a-man-on-seashore-998902/"},
    { name: 'Anne', age: 18, favSub: 'Biology', pic: "https://www.pexels.com/photo/close-up-photography-of-a-woman-1066109/"},
    { name: 'Oscar', age: 14, favSub: 'ICT', pic: "https://www.pexels.com/photo/boy-in-gray-hoodie-and-black-pants-while-sitting-on-chair-4144692/"},
    { name: 'Brian', age: 16, favSub: 'Chemistry', pic: "https://www.pexels.com/photo/man-in-black-hoodie-sitting-on-brown-couch-4100420/"},
    { name: 'Janet', age: 17, favSub: 'Economics', pic: "https://www.pexels.com/photo/high-angle-photo-of-girl-sitting-on-grass-3050762/"},
    { name: 'Esther', age: 19, favSub: 'English', pic: "https://www.pexels.com/photo/woman-in-white-dress-1391499/"},
    { name: 'Kevin', age: 15, favSub: 'Physics', pic: "https://www.pexels.com/photo/schoolboy-reading-a-textbook-6256131/"},
    { name: 'Conrad', age: 19, favSub: 'Chemistry', pic: "https://www.pexels.com/photo/cinematic-portrait-of-teen-18891640/"},
    { name: 'Martha', age: 16, favSub: 'English', pic: "https://www.pexels.com/photo/woman-standing-in-hallway-while-holding-book-1462630/"},
    { name: 'Felicia', age: 19, favSub: 'History', pic: "https://www.pexels.com/photo/elegant-quinceanera-in-green-gown-outdoors-33404519/"},
    { name: 'Julia', age: 16, favSub: 'Maths', pic: "https://www.pexels.com/photo/photo-of-girl-wearing-eyeglasses-1843667/"},
  ];

  const teachers = [
    { name: "Mr. Smith", gender: "Male", subject: "Maths"},
    { name: "Mr. Jonah", gender: "Male", subject: "Physics"},
    { name: "Mrs. Simon", gender: "Female", subject: "English"},
    { name: "Ms. Felicia", gender: "Female", subject: "History"},
    { name: "Mrs. Ndubuisi", gender: "Female", subject: "Chemistry"},
    { name: "Ms. Hope", gender: "Female", subject: "Geography"},
    { name: "Mr. Nosa", gender: "Male", subject: "Marketing"},
    { name: "Mr. Adams", gender: "Male", subject: "Biology"},
    { name: "Mrs. Grace", gender: "Female", subject: "Literature"},
    { name: "Mrs. Omolara", gender: "Female", subject: "CRS"},
    { name: "Ms. Elizabeth", gender: "Female", subject: "Arts & Crafts"},
    { name: "Mr. Jonathan", gender: "Male", subject: "Economics"},
    { name: "Mrs. Evelyn", gender: "Female", subject: "Accounting"},
    { name: "Mr. Yusuf", gender: "Male", subject: "Civic Educatiion"},
    { name: "Ms. Esther", gender: "Female", subject: "Government"},
    { name: "Mr. Osas", gender: "Male", subject: "Technical Drawing"},
    { name: "Mrs. Abraham", gender: "Female", subject: "ICT"},
    { name: "Mr. Emeke", gender: "Male", subject: "PHE"},
    { name: "Mrs. Gloria", gender: "Female", subject: "Science"},
    { name: "Mrs. Adetunji", gender: "Female", subject: "Agricultural Science"},
  ]

  return (
    <>
    <h2>Students</h2>
    <div className='flex flex-wrap'>
      {Students.map((student, index => {
      <StudentCard
      key={index}
      name={student.name}
      age={student.age}
      favSub={student.favSub}
      pic={student.pic}
      />
      }))}
    </div>
      <h2>Teachers</h2>
      <table border={"1"} cellPadding={"5"}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Gender</th>
            <th>Subject</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map((teacher, index) => {
            <TeacherRow
              key={index}
              name={teachers.name}
              gender={teacher.gender}
              subject={teacher.subject}
            />
          })}
        </tbody>
      </table>
    </>
  ) 
}

export default App
