import { useState } from "react";
import ToDoItem from "./components/ToDoItem";
import AddTaskMoreModal from "./components/AddTaskMoreModal";
import TodoHeader from "./components/TodoHeader";

function App() {
  const [todo, setTodo] = useState([
    JSON.parse(localStorage.getItem("todo")) || {
      id: 1,
      title: "Learn React",
      complete: true,
    },
    { id: 2, title: "Learn React Hooks", complete: false },
    { id: 3, title: "Learn React Router", complete: true },
    { id: 4, title: "Learn React Router", complete: true },
    { id: 5, title: "Learn React Router", complete: true },
  ]);
  const [filterStatus, setFilterStatus] = useState("all");

  const [searchTerm, setSearchTerm] = useState('');

  const filteredTodos = todo.filter(item => {
    if (filterStatus === "all") {
      return true; // Trả về tất cả các mục
    } else if (filterStatus === "completed") {
      return item.complete; // Chỉ trả về các mục đã hoàn thành
    } else if (filterStatus === "active") {
      return !item.complete; // Chỉ trả về các mục chưa hoàn thành
    }
    return true; // Trường hợp mặc định
  })
  .filter(item => {
    // Nếu searchTerm rỗng, bỏ qua bước lọc này
    if (searchTerm === '') {
      return true;
    }
    // Chuyển title và searchTerm về chữ thường để tìm kiếm không phân biệt hoa/thường
    return item.title.toLowerCase().includes(searchTerm.toLowerCase());
});
  // Hàm để thay đổi trạng thái lọc
  const handleFilterChange = (status) => {
    setFilterStatus(status);
  };
  //hàm để xóa một item
  const handleDelete = (id) => {
    const newTodo = todo.filter((item) => item.id !== id);
    setTodo(newTodo);
  };
  // hàm để search item
  const handleSearchChange = (term) => {
    setSearchTerm(term);
  };


  const [showAddTaskMoreModal, setShowAddTaskMoreModal] = useState(false);

  // the handleChangecomplete function
  const TotalTask = todo.length;
  const TotalComplete = todo.filter((item) => item.complete).length;
  const percentComplete = Math.round((TotalComplete / TotalTask) * 100);
  const TotalIncomplete = TotalTask - TotalComplete;

  const handleChangecomplete = (id) => {
    const newTodo = todo.map((task) =>
      task.id === id ? { ...task, complete: !task.complete } : task
    );
    console.log("newTodo", newTodo);
    setTodo(newTodo);
    console.log("todo", todo);
  };
  return (
    <>
      <div className="min-h-screen min-w-screen bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200  p-6">
        <div className="max-w-2xl mx-auto">
          <div className="bg-yellow-300 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-none p-8 mb-8">
            <h1 className="text-[36px] font-black text-black mb-2 text-center">
              FUTURE TO DO LIST
            </h1>
            <p className="text-lg font-bold text-black text-center mb-6">
              Your mission control dashboard
            </p>
            <TodoHeader
              TotalTask={TotalTask}
              TotalComplete={TotalComplete}
              percentComplete={percentComplete}
              TotalIncomplete={TotalIncomplete}
            />

            <button
              onClick={() => setShowAddTaskMoreModal(true)}
              className="bg-green-300 w-full border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rounded-none p-4 inline-block hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 cursor-pointer"
              type="button"
              aria-haspopup="dialog"
              aria-expanded="false"
              aria-controls="radix-«r0»"
              data-state="closed"
              data-slot="dialog-trigger"
            >
              <p className="text-xl font-black text-black">Add New Task</p>
            </button>
            <div className="flex gap-3 mt-6" bis_skin_checked="1">
              <button
                onClick={() => handleFilterChange("all")}
                className="px-4 w-full py-2 border-3 border-black hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 shadow-[3px_3px_0px_#000] bg-yellow-300 cursor-pointer"
              >
                All
              </button>
              <button
                onClick={() => handleFilterChange("active")}
                className="px-4 w-full bg-green-300 py-2 border-3 border-black hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 shadow-[3px_3px_0px_#000] cursor-pointer"
              >
                Active
              </button>
              <button
                onClick={() => handleFilterChange("completed")}
                className="px-4 bg-orange-300 py-2 w-full border-3 border-black hover:translate-x-1 hover:translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 shadow-[3px_3px_0px_#000] cursor-pointer"
              >
                Completed
              </button>
            </div>
            <input
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search tasks..."
              className="w-full mt-6 p-3 border-3 border-black 
                     shadow-[3px_3px_0px_#000] focus:outline-none 
                     bg-white placeholder-gray-400"
              type="text"
              value={searchTerm}
            ></input>
          </div>
        </div>
        <div className="space-y-4">
          {filteredTodos.map((item) => (
            <ToDoItem
              key={item.id}
              todo={item}
              handleChangecomplete={handleChangecomplete}
              filterStatus={filterStatus}
              handleFilterChange={handleFilterChange}
              handleDelete={handleDelete}
              handleSearchChange={handleSearchChange}
            />
          ))}
        </div>
        {showAddTaskMoreModal && (
          <AddTaskMoreModal onClose={() => setShowAddTaskMoreModal(false)} />
        )}
      </div>
    </>
  );
}

export default App;
