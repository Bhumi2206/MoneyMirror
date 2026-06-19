import { AlertCircle, Plus, TrendingDown, TrendingUp } from "lucide-react";
import React, { useState } from "react";
import {categories} from "../util/categories"

function AddExpenseForm({
  formData,
  setFormData,
  editingId,
  setIsEditingId,
  expenses,
  setExpenses,
  ShowToast,
}) {
  const [error, setError] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if(!formData.description.trim())
    {
      newErrors.description = "Description is required";
    }

    if(!formData.amount || parseFloat(formData.amount) <= 0)
    {
      newErrors.amount = "Amount must be greater than 0";
    }

    if(!formData.category)
    {
      newErrors.category= "Category is required";
    }

    if(!formData.date)
    {
      newErrors.date = "Date is required";
    }

    setError(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  const handleSubmit = ()=>{
    if(!validateForm()){
      ShowToast("Please fix the erros in the form", "error");
      return;
    }

    const expenseData = {
      ...formData, 
      amount:parseFloat(formData.amount), 
      id: editingId || Date.now()
    };

    if(editingId)
    {
      setExpenses((prev) => prev.map((exp) => exp.id === editingId ? expenseData : exp));
      setIsEditingId(null)
      ShowToast("Entry update successfully", "success")
    }else{
      setExpenses([...expenses, expenseData])
      ShowToast(`${formData.type === "income" ? "income" : "Expense"} added successfully`, "success");
    }

    setFormData({
      description:"",
      amount: "",
      category: "", 
      date: "",
      type: "expense",
    });

    setError({})
  };

  const cancelEdit = () => {
    setIsEditingId(null);
    setFormData({
      description:"",
      amount: "",
      category: "", 
      date: "",
      type: "expense",
    });
    setError({});
    ShowToast("Edit cancelled ", "info");    
  }


  return (
    <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-6 border border-white shadow-2xl">
      <h2>
        <div className="text-2xl font-bold text-white mb-6 flex items-center">
          <div className="p-2 bg-linear-to-r from-purple-500 to-pink-500 rounded-xl mr-3">
            <Plus className="w-6 h-6 text-white" />
          </div>
          {/* Conditional Rendering */}
          {editingId ? "Edit Entry" : "Add New Entry"}
        </div>
      </h2>

      <div className="space-y-6">
        <div>
          <label className="block text-gray-300 text-sm font-semibold mb-3 uppercase tracking-wide">
            Entry Type
          </label>

          <div className="flex space-x-4">
            <label
              className={`flex-1 flex items-center justify-center p-4 rounded-2xl border-2 cursor-pointer transition-all 
           ${
             formData.type === "expense"
               ? "border-red-500 bg-red-500/10"
               : "border-gray-600 bg-gray-800/50 text-gray-400 hover:border-gray-50"
           }
          `}
            >
              <input
                type="radio"
                name="type"
                value="expense"
                className="sr-only"
                checked={formData.type === "expense"}
                onChange={(e) => {
                  setFormData({...formData, type: e.target.value, category:"",});
                  setError({})
                }}
              />
              <TrendingDown className="w-5 h-5 mr-2" />
              <span className="font-medium">Expense</span>
            </label>
            <label
              className={`flex-1 flex items-center justify-center p-4 rounded-2xl border-2 cursor-pointer transition-all
            ${
              formData.type === "income"
                ? "border-green-500 bg-green-500/20 text-green-300"
                : "border-gray-600 bg-gray-800/50 text-gray-400 hover:border-gray-500"
            }
          `}
            >
              <input
                type="radio"
                name="type"
                value="income"
                className="sr-only"
                checked={formData.type === "income"}
                onChange={(e) => {
                  setFormData({...formData, type: e.target.value, category:"",});
                  setError({})
                }}
              />
              <TrendingUp className="w-5 h-5 mr-2" />
              <span className="font-medium">Income</span>
            </label>
          </div>
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-semibold mb-3 uppercase tracking-wide">
            Description
          </label>

          <input
            type="text"
            value={formData.description}
            onChange={(e) => {
              setFormData({
                ...formData, 
                description: e.target.value, 
              });
              if(error.description) setError({...error, description: ""});
            }}
            placeholder="what's this for "
            className={`w-full pl-12 pr-6 py-4 bg-gray-800/50 border-2 rounded-2xl text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all 
              ${error.description? "border-red-500 " : "border-gray-600 focus:border-purple-500"}`}
          />

          {/* Conditional Redndering  */}
          {error.description && (
            <p className="text-red-400 text-sm mt-2 flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {error.description}
            </p>
          )}
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-semibold mb-3 uppercase tracking-wide">
            Amount
          </label>

          <div className="relative">
            <span className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">₹</span>

            <input
              type="number"
              value= {formData.amount}
              onChange={(e) => {
                setFormData({
                  ...formData, 
                  amount: e.target.value, 
                });
                if(error.amount) setError({...error, amount: ""});
              }}
              step="0.01"
              className={`w-full pl-12 pr-6 py-4 bg-gray-800/50 border-2 rounded-2xl text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all 
              ${error.amount ? "border-red-500 " : "border-gray-600 focus:border-purple-500"}`}
              placeholder="0.00"
            />
          </div>

          {/* Condtional  Rendering*/}
          {error.amount && (
            <p className="text-red-400 text-sm mt-2 flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {error.amount}
            </p>
          )}
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-semibold mb-3 uppercase tracking-wide">
            Category
          </label>
          <select
            value={formData.category}
            onChange={(e) => {
              setFormData({
                ...formData, 
                category: e.target.value, 
              });
              if(error.category) setError({...error, category: ""});
            }}
            className={`w-full px-6 py-4 bg-gray-800/50 border-2 rounded-2xl text-white ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all
            ${error.category ? "border-red-500" : "border-gray-600 focus:border-purple-500"}`}
          >
            <option className="" value="">
              choose Category
            </option>
            {categories[formData.type].map((cat) => (
              <option key={cat} value={cat} className="bg-gray-900">{cat}</option>
            ))}
          </select>

          {/* Condtional  Rendering*/}
          {error.category && (
            <p className="text-red-400 text-sm mt-2 flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {error.category}
            </p>
          )}
        </div>

        <div>
          <label className="block text-gray-300 text-sm font-semibold mb-3 uppercase tracking-wide">
            Date
          </label>
          <input
            type="date"
            onChange={(e) => {
              setFormData({
                ...formData, 
                date: e.target.value, 
              });
              if(error.date) setError({...error, date: ""});
            }}
            value={formData.date}
            className={`w-full px-6 py-4 bg-gray-800/50 border-2 rounded-2xl text-white ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all
            ${error.date ? "border-red-500" : "border-gray-600 focus:border-purple-500"}`}
          />
          {/* Condtional  Rendering*/}
          {error.date && (
            <p className="text-red-400 text-sm mt-2 flex items-center">
              <AlertCircle className="w-4 h-4 mr-1" />
              {error.date}
            </p>
          )}
        </div>

        <div>
          <button
            type="button"
            className="flex-1 bg-linear-to-r from-purple-600 to-pink-600 text-white  py-3 px-5 rounded-2xl font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            onClick={handleSubmit}
          >
            {/* Conditional Rendering Text */}
            {editingId ? "Update Entry" : "Add Entry"}
          </button>

          {/*  Conditional Rendering */}
          {editingId && (
            <button
              onClick={cancelEdit}
              type="button"
              className="px-6 py-4 border-2 border-gray-600 text-gray-300 rounded-2xl hover:bg-gray-800/50 hover:border-gray-500 transition-all duration-200"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default AddExpenseForm;
