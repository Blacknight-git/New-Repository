import { useEffect, useState } from 'react';
import './App.css';
import supabase from './lib/supabase';


function App() {
  const [item, setItem] = useState([]);
  const [newItem, setNewItem] = useState("");
  const [expense, setExpense] = useState([]);
  const [newExpense, setNewExpense] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editItem, setEditItem] = useState(''); 
  const [editExpense, setEditExpense] = useState(''); 

  useEffect(() => {
    fetchItems();
    fetchExpense();
  }, []);

  const fetchItems = async () => {
    const { data, error } = await supabase.from("Expenses").select("*");
    if (error) {
      console.log("Error fetching expense: ", error);
    } else {
      setItem(data);
    }
  };
  const fetchExpense = async () => {
    const { data, error } = await supabase.from("Expenses").select("*");
    if (error) {
      console.log("Error fetching expense: ", error);
    } else {
      setExpense(data);
    }
  };


  const saveExpense = async() => {
    const newExpenseData = {
      item: newItem,
      individual: newExpense,
    };
    const { data, error} = await supabase.from("Expenses").insert([newExpenseData]).single();
    if (error) {
      console.log("Error saving expense:  ", error);
    } else {
    setItems([...items, ...data]);
    setNewItem('');
    setNewExpense('');
    }
  };

  const startEditing = (expense) => {
    setEditingId(expense.id); 
    setEditItem(expense.item);
    setEditExpense(expense.individual.toString()); 
  };

  const saveEditedExpense = async (id) => {
    const updatedExpense = {
      item: editItem,
      individual: editExpense,
    };
    const { data, error } = await supabase
      .from('Expenses')
      .update(updatedExpense)
      .eq('id', id)
      .select();
    if (error) {
      console.log('Error updating expense: ', error);
    } else {
      setItem(
        item.map((item) => (item.id === id ? { ...item, ...data[0] } : item))
      );
      setEditingId(null);
      setEditItem(''); 
      setEditExpense('');
    }
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditItem('');
    setEditExpense('');
  };

  const deleteItem = async(id) => {
    const { data, error } = await supabase.from("Expenses").delete().eq("id", id);
    if (error) {
      console.log("Error deleting: ", error);
    } else {
      setItem((prev) => prev.filter((item) => exp.id !== id));
    }
  };


  const total = item.reduce((acc, exp) => acc + exp.individual, 0)




  return (
    <div className='page'>
    <h1 className='exp'>Expense Calculator</h1>
    <div className='expense'>
    <input type="text" placeholder='Item Name....' value={newItem} onChange={(e) => setNewItem(e.target.value)}/>
    <input type="text" placeholder='Cost' value={newExpense} onChange={(e) => setNewExpense(e.target.value)}/>
    <button onClick={saveExpense} className='save'>Save Expenses</button>
    </div>
    <ul>
    {item.map((exp) => (
          <li key={exp.id}>
            {editingId === exp.id ? (
              <div className='edit'>
                <input
                  type="text"
                  value={editItem}
                  onChange={(e) => setEditItem(e.target.value)}
                />
                <input
                  type="number"
                  value={editExpense}
                  onChange={(e) => setEditExpense(e.target.value)}
                />
                <button onClick={() => saveEditedExpense(exp.id)} className='save'>Save</button>
                <button onClick={cancelEditing} className='cancel'>Cancel</button>
              </div>
            ) : (
              <div>
                <p>{exp.item}</p>
                <p>{exp.individual}</p>
                <div className='buttons'>
                  <button onClick={() => startEditing(exp)} className='change'>Edit</button>
                  <button onClick={deleteItem} className='delete'>Delete</button>
                </div>
              </div>
            )}
          </li>
        ))}
    </ul>
     <h3 className='total'>Total: <span>N{total}</span></h3>
    </div>
  )
}

export default App
