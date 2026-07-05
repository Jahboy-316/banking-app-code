class BankAccount {
    constructor(name, balance, accountType) {
        this.name = name
        this.balance = balance
        this.accountNumber = Math.floor(1000000000 + Math.random() * 9000000000)
        this.accountType = accountType
        this.accountStatus = "Active"
        this.frozen = false
    }


    checkBalance(){
            console.log(`Current Balance : ${this.balance}`)
    }

    deposit(amount) {

        if (this.frozen === true) {
            console.log("Account is frozen")
            return
        }
        if (this.accountStatus !== "Active") {
            console.log("Account not active")
            return
        }
        this.balance = this.balance + amount

        console.log("Deposit Successful")
        return this.balance
    }


    withdraw(amount, accountType) {

        if (this.frozen === true) {
            console.log("Account is frozen")
            return
        }

        if (this.accountStatus !== "Active") {
            console.log("Account not active")
            return
        }

        if (accountType !== this.accountType) {
            console.log("Invalid Account Type")
            return
        }

        if (amount > this.balance) {
            console.log("Insufficient Balance")
            return
        }

        this.balance = this.balance - amount

        console.log("Withdrawal Successful")
        return this.balance
    }


    transfer(amount, accountType) {

        if (this.frozen === true) {
            console.log("Account is frozen")
            return
        }

        if (this.accountStatus !== "Active") {
            console.log("Account not active")
            return
        }

        if (accountType !== this.accountType) {
            console.log("Invalid Account Type")
            return
        }

        if (amount > this.balance) {
            console.log("Insufficient Balance")
            return
        }

        this.balance = this.balance - amount

        console.log("Sufficient Balance")
        console.log("Transfer Successful")

    }


    freezeAccount() {
        this.frozen = true
        console.log("Account Frozen")
    }

    unfreezeAccount() {
        this.frozen = false
        console.log("Account Unfrozen")
    }

    deactivateAccount() {
        this.accountStatus = "Deactivated"
        console.log("Account Deactivated")
    }

    activateAccount() {
        this.accountStatus = "Active"
        console.log("Account Activated")
    }

    checkStatus() {
        if (this.accountStatus === "Active") {
            console.log("Active")
        }
        else {
            console.log("Not Active")
        }
    }
}

let JasonAccount = new BankAccount("Jason Hassan", 30000000, "Savings")
