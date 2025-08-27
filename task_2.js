let expenses = {
    "gas": 0,
    "water": 0,
    "electricity": 0,
    
    addExpenses: function (type, amount){
        if (type in this){
            this[type] += amount
        }else{
            return "Error!"
        }
    },

    removeExpenses: function (type, amount){
        if (type in this){
            this[type] -= amount
            console.log(`You payed this ${amount} of your ${type} expenses`)
        }else{
            console.log("Error!")
        }
    },

    printMonthlyReport: function() {
        
        console.log("Gas:", this.gas)
        console.log("Water:", this.water)
        console.log("Electricity:", this.electricity)
        console.log("Total:", this.gas + this.water + this.electricity)
    }

}


expenses.addExpenses("gas", 100_000)
expenses.addExpenses("gas", 100_000)
expenses.addExpenses("water", 200_000)
expenses.addExpenses("electricity", 300_000)

expenses.printMonthlyReport()

expenses.removeExpenses("gas", 100_000)

expenses.printMonthlyReport()