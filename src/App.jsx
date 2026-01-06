import { useRef, useState, useEffect } from 'react'

import './App.css'

function App() {
  let [isEditing,setIsEditing]=useState(false) 
  let [idedit,setIdedit]=useState('') 
  let inp = useRef(null)
  const [inptext, setInptext] = useState("")

  const[todos,setTodos]=useState(()=>{
    const savedTodos =localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  })

  // حفظ المهام في localStorage كلما تغيرت قائمة المهام
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);
  // دالة لإضافة مهمة جديدة أو حفظ التعديل على مهمة موجودة
  function handleAdd(){
    if(inptext.trim() === "") return;
    if(isEditing){
      setTodos(todos.map(t => t.id === idedit ? {...t,text: inptext} : t))
      setIsEditing(false)
      setInptext("")
    }else{
       let text = inp.current.value
      let todo ={
      id:Date.now(),
      text:text,
      complete:false
    }
    setTodos([...todos,todo])
    setInptext("")
    inp.current.value = ""
    inp.current.focus()
    }
  }

  // دالة لحذف مهمة بناءً على معرفها
  function handledelete(id){
    let newtodos = todos.filter(todo => todo.id !== id)
    setTodos(newtodos)
  }
  // دالة لبدء تعديل مهمة
  function handleEdit(id,text){
     setIdedit(id)
     setInptext(text)
      inp.current.value = text
      inp.current.focus()
      setIsEditing(true)
  }

  // دالة لتبديل حالة الإكمال للمهمة
  function handlecomp(id){
     setTodos(todos.map(t => t.id === id ?{...t,complete: !t.complete} : t))
  }


  return (
    <div className='flex justify-center items-center min-h-screen bg-linear-to-br from-gray-100 to-gray-200 p-4'>
      <div className='w-full max-w-md'>
        <h1 className='text-2xl sm:text-3xl font-black text-center text-gray-800 mb-8 tracking-tight' >قائمة المهام</h1>
      <div className='flex flex-col sm:flex-row mb-4 gap-2'>
        <input ref={inp} onChange={()=>setInptext(inp.current.value)}  className='bg-gray-50 border border-gray-200 focus:ring-blue-500 focus:ring-2 flex-1  transition-all rounded-xl px-4 py-3 outline-hidden ' type="text" placeholder='ماذا ستنجذ اليوم' />
        <button onClick={handleAdd}  className='bg-blue-600 px-4 py-2 rounded-2xl text-white shadow-md hover:bg-blue-800 hover:shadow-2xl font-bold transition-all active:scale-95 '>{isEditing ? "حفظ التعديل" : "اضافة مهمه"}</button>

      </div>
      <ul className='flex flex-col gap-4'>
        {todos.map(({id,text,complete}) => {
        return (<li key={id} className='flex justify-between items-center bg-gray-50 p-4 rounded-xl border border-gray-100'>
          <span onClick={()=>handlecomp(id)} className={`text-gray-700 font-medium ${complete?"line-through":""}`} >{text}</span>
          <div className='flex gap-3'>
          <button onClick={()=> handledelete(id)} className='text-red-400 hover:text-red-600 font-bold transition-colors'>حذف</button>
          <button onClick={()=> handleEdit(id,text)} className='text-blue-400 hover:text-blue-600 font-bold transition-colors'>تعديل</button>
          </div>
        </li>)
        }
          
        )}
        
      </ul>
      </div>
    </div>
  )
}

export default App
