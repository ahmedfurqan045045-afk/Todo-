// // import { useRef, useState } from "react";
// // import reactLogo from "./assets/react.svg";
// // import viteLogo from "./assets/vite.svg";
// // import heroImg from "./assets/hero.png";
// // import "./App.css";
// // import { Button, Input } from "antd";

// // function App() {
// //   const inputref = useRef();
// //   const [inputt, setInputt] = useState("");
// //   const [task, setTask] = useState([]);
// //   console.log("input", inputt);

// //   const Task = () => {
// //     setTask([...task, inputt]);
// //     setInputt("");
// //   };

// //   const deleteTask = (index) => {
// //     const newTasks = [...tasks]; // purani array ki copy
// //     newTasks.splice(index, 1); // us index ka 1 task delete
// //     setTasks(newTasks); // state update
// //   };
// //   return (
// //     <>
// //       {" "}
// //       <div className="flex">
// //         <Input
// //           ref={inputref}
// //           placeholder="Enter the task"
// //           onChange={() => {
// //             console.log(inputref.current.input.value);
// //             setInputt(inputref.current.input.value);
// //           }}
// //         />
// //         <Button onClick={Task}>add</Button>
// //         <Button onClick={deleteTask}>delete</Button>
// //       </div>
// //     </>
// //   );
// // }

// // export default App;
// import { useState } from "react";
// import { Button, Input } from "antd";
// import TaskCard from "./component/taskCard";

// function App() {
//   const [inputt, setInputt] = useState("");
//   const [tasks, setTasks] = useState([]);

//   const [isEditMode, setIsEditMode] = useState(false);

//   const addTask = () => {
//     setTasks([...tasks, inputt]);
//     setInputt("");
//   };

//   const onDelete = (index) => {
//     const newTasks = [...tasks];
//     newTasks.splice(index, 1);
//     setTasks(newTasks);
//   };

//   console.log(tasks);

//   const onEditSave = (index, task) => {
//     const newTask = [...tasks];
//     newTask[index] = task;
//     setTasks(newTask);
//   };

//   return (
//     <div>
//       <div className="flex w-[800px] gap-4  ">
//         <Input
//           className="text-center "
//           placeholder="Enter the task"
//           value={inputt}
//           onChange={(e) => setInputt(e.target.value)}
//         />

//         <Button disabled={!inputt} onClick={addTask}>
//           Add
//         </Button>
//       </div>

//       <div className="mt-4  border-black  ">
//         {tasks.map((task, index) => {
//           return (
//             <TaskCard
//               isEditMode={isEditMode}
//               setIsEditMode={setIsEditMode}
//               task={task}
//               key={index}
//               index={index}
//               onDelete={onDelete}
//               onEditSave={onEditSave}
//             />
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// export default App;

import { useState } from "react";
import { Button, Input } from "antd";
import TaskCard from "./component/TaskCard";

function App() {
  const [inputt, setInputt] = useState("");
  const [tasks, setTasks] = useState([]);

  const [isEditMode, setIsEditMode] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  const addTask = () => {
    setTasks([...tasks, inputt]);
    setInputt("");
  };

  const onDelete = (index) => {
    const newTasks = [...tasks];
    newTasks.splice(index, 1);
    setTasks(newTasks);
  };

  const onEditSave = (index, updatedTask) => {
    const newTasks = [...tasks];
    newTasks[index] = updatedTask;
    setTasks(newTasks);
  };

  return (
    <div className="flex flex-col items-center mt-10">
      <div className="flex w-[800px] gap-4">
        <Input
          placeholder="Enter the task"
          value={inputt}
          onChange={(e) => setInputt(e.target.value)}
        />

        <Button disabled={!inputt} onClick={addTask}>
          Add
        </Button>
      </div>

      <div className="mt-4">
        {tasks.map((task, index) => {
          return (
            <TaskCard
              key={index}
              task={task}
              index={index}
              onDelete={onDelete}
              onEditSave={onEditSave}
              isEditMode={isEditMode}
              setIsEditMode={setIsEditMode}
              editIndex={editIndex}
              setEditIndex={setEditIndex}
            />
          );
        })}
      </div>
    </div>
  );
}

export default App;
