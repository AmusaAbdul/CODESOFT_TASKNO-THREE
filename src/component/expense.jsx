import { useState, useEffect } from "react"

const expense = () => {
    const [darkMode, setDarkMode] = useState(() => {
        const savedTheme = localStorage.getItem("theme")
        return savedTheme ? savedTheme === "dark" : true
    })

    useEffect(() => {
        document.documentElement.classList.toggle("dark", darkMode)

        localStorage.setItem("theme", darkMode ? "dark" : "light")
    }, [darkMode])

    const [expense, setExpense] = useState(() => {
        const stored = localStorage.getItem("expense")
        return stored ? JSON.parse(stored) : {
            name: "",
            amount: "",
            date: "",
            category: ""
        }
    })

    useEffect(() => {
        localStorage.setItem("expense", JSON.stringify(expense))
    }, [expense])

    const [expenses, setExpenses] = useState(() => {
        const stored = localStorage.getItem("expenses")
        return stored ? JSON.parse(stored) : []
    })

    useEffect(() => {
        localStorage.setItem("expenses", JSON.stringify(expenses))
    }, [expenses])

    const [filter, setFilter] = useState(() => {
        const stored = localStorage.getItem("filter")
        return stored ? JSON.parse(stored) :  "All"
    })
    useEffect(() => {
        localStorage.setItem("filter", JSON.stringify(filter))
    }, [filter])

    const [edit, setEdit] = useState(null)
    const [editText, setEditText] = useState({
        name: "",
        amount: "",
        date: "",
        category: ""
    })
    const [balance, setBalance] = useState(() => {
        const stored = localStorage.getItem("balance")
        return stored ? JSON.parse(stored) : 0
    })
    useEffect(() => {
        localStorage.setItem("balance", JSON.stringify(balance))
    }, [balance])

    const [balances, setBalances] = useState("")
    const [bal, setBal] = useState(null)

    const [incomes, setIncomes] = useState(() => {
        const stored = localStorage.getItem("incomes");
        return stored ? JSON.parse(stored) : [];
    });

    useEffect(() => {
        localStorage.setItem("incomes", JSON.stringify(incomes));
    }, [incomes]);

    const handleChange = (e) => {
        const { name, value } = e.target
        setExpense(prev => ({ ...prev, [name]: value }))
    }

    const handleEditChange = (e) => {
        const { name, value } = e.target
        setEditText(prev => ({ ...prev, [name]: value }))
    }

    const handleClick = (e) => {
        e.preventDefault()
        if (!expense.name.trim() || !expense.amount || !expense.date || !expense.category) { alert("input field is empty"); return }
        const newExpense = { id: crypto.randomUUID(), name: expense.name, amount: expense.amount, date: expense.date, category: expense.category }
        setExpenses(prev => [...prev, newExpense])
        setBalance(prev => prev - expense.amount)
        setExpense({ name: "", amount: "", date: "", category: "" })
    }

    const deleteExpense = (id) => {
        setExpenses(prev => prev.filter(e => e.id !== id))
    }

    const handleSave = (id) => {
        if (!editText.name.trim() || !editText.amount || !editText.date || !editText.category) { alert("input field is empty"); return }
        setExpenses(prev => prev.map(e => e.id === id ? {...e, name: editText.name, amount: editText.amount, 
            date: editText.date, category: editText.category
        } : e))
        setEdit(null)
        setEditText({name: "", amount: "", date: "", category: ""})
    }

    const handleBalance = () => {
        const amount = Number(balances)
        if(!balances.trim()) {alert("input field is empty"); return}
        setBalance(prev => Number(prev || 0) + Number(balances))
        const newIncome = {amount: amount}
        setIncomes(prev => [...prev, newIncome])
        setBal(null)
        setBalances("")
    }

    const formatter = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'EUR'
    });


    const filteredExpense = filter === "All" ? expenses : expenses.filter(e => e.category === filter)
    const totalExpense = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
    const totalIncome = incomes.reduce((sum, i) => sum + Number(i.amount || 0), 0)
    return (
        <div className="container p-3">
            <div className="flex items-center justify-between p-3 gap-1">
                <h1 className="text-xl font-bold">EXPENSE TRACKER</h1>
                <button onClick={() => setDarkMode(prev => !prev)} className="border-2 border-line dark:border-surface-2-dark hover:border hover:border-forest p-2 rounded h-10 w-10 flex justify-center items-center">
                    {darkMode ? "☀️" : "🌙"}
                </button>
            </div>

            <div className="flex justify-between flex-wrap gap-5 mb-5 items-center">
                <div className="flex gap-3 items-center">
                    <h1>Balance:</h1>
                    <button
                        className="border-2 border-line dark:border-surface-2-dark hover:border hover:border-forest p-2"
                    >{formatter.format(balance)}</button>
                </div>

                <div>
                    {bal ?
                        <div className="relative">
                            <input type="number" name="balances" onChange={(e => setBalances(e.target.value))} value={balances}
                                className="border-2 itemSpan border-line dark:border-surface-2-dark hover:border hover:border-forest p-2" />
                            <button onClick={handleBalance}
                                className="absolute text-[0.8rem] right-2 bottom-2 p-1 mt-2 w-15 text-center bg-green-400"
                            >Save</button>
                        </div> :
                        <button onClick={() => { setBalances(balance), setBal(true) }}
                            className="border-2 border-line dark:border-surface-2-dark hover:border hover:border-forest p-2"
                        >Add to balance</button>
                    }
                    
                </div>
                
               
            </div>


            <form action="" onSubmit={handleClick}>
                <div className="flex flex-col relative gap-3">
                    <input type="text" placeholder="Name of expense" name="name" value={expense.name || ""}
                        onChange={handleChange}
                        className="border outline-none itemSpan bg-surface border-line dark:bg-surface-2-dark p-2 rounded-xl dark:border-ink-soft"
                    />
                    <button type="submit" className="absolute text-[0.8rem] right-2 bottom-2 p-1 mt-2 w-15 text-center bg-green-400">Add</button>
                    <input type="number" placeholder="Amount" name="amount" onChange={handleChange} value={expense.amount || ""}
                        className="border outline-none itemSpan bg-surface border-line dark:bg-surface-2-dark p-2 rounded-xl dark:border-ink-soft"
                    />
                    <input type="date" name="date" onChange={handleChange} value={expense.date || ""}
                        className="border outline-none itemSpan bg-surface border-line dark:bg-surface-2-dark p-2 rounded-xl dark:border-ink-soft"
                    />
                    <select name="category" onChange={handleChange} value={expense.category || ""}
                        className="border outline-none itemSpan bg-surface border-line dark:bg-surface-2-dark p-3 rounded-xl dark:border-ink-soft">
                        <option value="Select Category">Select Category</option>
                        <option value="Food">Food</option>
                        <option value="Travel">Travel</option>
                        <option value="Bill">Bill</option>
                    </select>
                </div>

                <ul className="list-decimal  dark:border-line bg-surface-2-dark p-7 rounded-xl border-ink-soft mt-10">
                    <div className="flex gap-10 justify-between items-center">
                        <select required name="filter" onChange={e => setFilter(e.target.value)} value={filter}
                            className="border outline-none itemSpan text-surface bg-surface-2-dark p-3 rounded-xl border-ink-soft">
                            <option value="All">All</option>
                            <option value="Food">Food</option>
                            <option value="Travel">Travel</option>
                            <option value="Bill">Bill</option>
                        </select>
                        <h1 className="text-surface">Transaction List</h1>

                    </div>
                    {filteredExpense.map(e => (
                        <li key={e.id} className="mt-5">
                            {
                                edit === e.id ? <div className="flex flex-col relative gap-3">
                                    < input type="text" placeholder="Name of expense" name="name" value={editText.name || ""}
                                        onChange={handleEditChange}
                                        className="border outline-none itemSpan bg-surface border-line dark:bg-surface-2-dark p-2 rounded-xl dark:border-ink-soft"
                                    />
                                    <button type="button" onClick={() => handleSave(e.id)} className="absolute text-[0.8rem] right-2 bottom-2 p-1 mt-2 w-15 text-center bg-green-400">Save</button>
                                    <input type="number" placeholder="Amount" name="amount" onChange={handleEditChange} value={editText.amount || ""}
                                        className="border outline-none itemSpan bg-surface border-line dark:bg-surface-2-dark p-2 rounded-xl dark:border-ink-soft"
                                    />
                                    <input type="date" name="date" onChange={handleEditChange} value={editText.date || ""}
                                        className="border outline-none itemSpan bg-surface border-line dark:bg-surface-2-dark p-2 rounded-xl dark:border-ink-soft"
                                    />
                                    <select name="category" onChange={handleEditChange} value={editText.category || ""}
                                        className="border outline-none itemSpan bg-surface border-line dark:bg-surface-2-dark p-3 rounded-xl dark:border-ink-soft">
                                        <option value="Select Category">Select Category</option>
                                        <option value="Food">Food</option>
                                        <option value="Travel">Travel</option>
                                        <option value="Bill">Bill</option>
                                    </select>
                                </div> :
                                    <div className="flex justify-between flex-wrap gap-5 mt-5  border-ink-soft border p-2 rounded-2xl text-surface">
                                        <span className="">{e.name}</span>
                                        <span>{formatter.format(e.amount)}</span>
                                        <span>{e.date}</span>
                                        <div className="flex items-center gap-2">
                                            <button onClick={(() => deleteExpense(e.id))}
                                                className="bg-red-500 text-amber-50 rounded-xl p-1 font-light hover:bg-red-700">Del</button>
                                            <button onClick={(() => { setEditText(e.name), setEdit(e.id) })} className="bg-green-500 p-1 rounded-xl">Edit</button>
                                        </div>
                                    </div>
                            }
                        </li>
                    ))}
                </ul>

                <div className="space-y-5 mb-5 dark:border-line bg-surface-2-dark p-3 rounded-xl border-ink-soft mt-10 text-surface">
                    <div className="flex justify-between">
                        <h1 className="text-lg">Total Income:</h1>
                        <h1 className="text-xl font-bold">{formatter.format(totalIncome)}</h1>
                        
                    </div>
                  
                   <div className="flex justify-between">
                        <h1 className="text-lg">Total Expenses:</h1>
                        <h1 className="text-xl font-bold">{formatter.format(totalExpense)}</h1>
                        
                   </div>

                    <div className="flex justify-between mt-10">
                        <h1 className="text-lg">Balance:</h1>
                        <h1 className="text-xl font-bold">{formatter.format(totalIncome - totalExpense)}</h1>

                   </div>
                    
                </div>
            </form>
        </div>
    )
}

export default expense
