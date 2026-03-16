// import { Button, Input } from "antd";
// import React, { useState } from "react";

// function TaskCard({
//   onDelete,
//   task,
//   index,
//   setIsEditMode,
//   isEditMode,
//   onEditSave,
// }) {
//   const [editedIndex, seteditedIndex] = useState();
//   const [editedTask, setEditedTask] = useState("");
//   console.log("editedTask: ", editedTask);
//   return (
//     <div>
//       <div className=" flex gap-3  mt-4 border w-[800px] h-8 border-black  ">
//         {isEditMode === true && editedIndex === index ? (
//           <Input
//             allowClear
//             defaultValue={task}
//             onChange={(e) => {
//               setEditedTask(e.target.value);
//             }}
//           />
//         ) : (
//           task
//         )}

//         {!isEditMode ? (
//           <Button
//             onClick={() => {
//               setIsEditMode(true);
//               seteditedIndex(index);
//             }}
//           >
//             {" "}
//             Edit
//           </Button>
//         ) : (
//           <Button
//             onClick={() => {
//               setIsEditMode(false);
//               onEditSave(editedIndex, editedTask);
//               seteditedIndex(null);
//             }}
//           >
//             save
//           </Button>
//         )}

//         <Button onClick={() => onDelete(index)}>Delete</Button>
//       </div>
//     </div>
//   );
// }

// export default TaskCard;

import { Button, Input } from "antd";
import React, { useState } from "react";

function TaskCard({
  task,
  index,
  onDelete,
  onEditSave,
  isEditMode,
  setIsEditMode,
  editIndex,
  setEditIndex,
}) {
  const [editedTask, setEditedTask] = useState(task);

  return (
    <div className="flex gap-3 mt-4 border w-[800px] p-2 border-black">
      {isEditMode && editIndex === index ? (
        <Input
          value={editedTask}
          onChange={(e) => setEditedTask(e.target.value)}
        />
      ) : (
        <div className="flex-1">{task}</div>
      )}

      {isEditMode && editIndex === index ? (
        <Button
          onClick={() => {
            onEditSave(index, editedTask);
            setIsEditMode(false);
            setEditIndex(null);
          }}
        >
          Save
        </Button>
      ) : (
        <Button
          onClick={() => {
            setIsEditMode(true);
            setEditIndex(index);
            console.log();
          }}
        >
          Edit
        </Button>
      )}

      <Button onClick={() => onDelete(index)}>Delete</Button>
    </div>
  );
}

export default TaskCard;
