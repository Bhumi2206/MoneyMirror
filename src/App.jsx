import { useEffect, useState } from 'react'
import { Toast } from './Components/Toast'
import Header from './Components/Header'
import SummaryCard from './Components/SummaryCard'
import AddExpenseForm from './Components/AddExpenseForm'
import FilterTab from './Components/FilterTab'
import ExpenseList from './Components/ExpenseList'


function App() {

  const [formData, setFormData] = useState({
    description: "",
    amount: "",
    category:"",
    date:"",
    type: "income",
  })

  const [editingId, setIsEditingId] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [filter, setFilter] = useState("all") ;
  const [toast, setToasts] = useState([]);

  
  // using local stroage 

  useEffect(() => {
    const savedExpenses = JSON.parse(localStorage.getItem("expenses"));
    if(savedExpenses){
      setExpenses(savedExpenses)
    }
  }, [])
  

  useEffect(() => {
    if(expenses.length > 0){
      localStorage.setItem("expenses", JSON.stringify(expenses));
    }
  }, [expenses])


  



  const ShowToast = (message, type="sucess") => {
    const id = Date.now();
    const toast = {id, message, type}
    setToasts((prev) => [...prev, toast])

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }

  const RemoveToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }

  const totalIncome = expenses
    .filter((exp) => exp.type === "income")
    .reduce ((acc, exp) => acc + exp.amount, 0);

  const totalExpenses = expenses
    .filter((exp) => exp.type === "expense")
    .reduce((acc, exp) => acc + exp.amount, 0);

  const balance = totalIncome - totalExpenses;

  // filter expense

  const filteredExpenses = expenses.filter((exp) => {
    if(filter === "all") return true;
    return exp.type === filter;
  });

  const handleEdit = (expense) => {
    setFormData({
      description: expense.description,
      amount: expense.amount,
      category:expense.category,
      date:expense.date,
      type: expense.type,
    });

    setIsEditingId(expense.id); 
    ShowToast("Entry loaded for editing", "info");
  };

  const handleDelete = (id) => {
    const expenseToDelete = expenses.find((exp) => exp.id === id);
    setExpenses(expenses.filter((exp) => exp.id != id));
    ShowToast(`${expenseToDelete?.type === "income" ? "income" : "expense"} deleted successfully`, "error");
  }



  return (
    <>
      <div className="min-h-screen bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
        {/* Toast */}
        <Toast Toast={toast} RemoveToast={RemoveToast} />

        <div className="max-w-7xl mx-auto">

          {/* Header */}
          <Header/>

          {/* Summary Cards*/}
          <SummaryCard totalIncome={totalIncome} totalExpenses={totalExpenses} balance={balance} />

          <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
            {/* Add Expenses form */}
            <div className="xl:col-span-2">
               <AddExpenseForm  
                  formData={formData} 
                  setFormData={setFormData}  
                  editingId={editingId}
                  setIsEditingId = {setIsEditingId}
                  expenses={expenses}
                  setExpenses={setExpenses}
                  ShowToast={ShowToast}
                />
            </div>

            <div className="xl:col-span-3">
              {/* Expenses List */}
              <div className="bg-white/5 backdrop-blur-lg rounded-3xl border  border-white/10 shadow-2xl overflow-hidden ">
                {/* Chart */}
                <FilterTab
                  filter={filter}
                  setFilter={setFilter}
                />

                {/* Expense List */}
                <ExpenseList
                  filteredExpenses={filteredExpenses}
                  handleEdit={handleEdit}
                  handleDelete={handleDelete}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
