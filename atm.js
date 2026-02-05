const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Database (in-memory)
let users = [];

// Generate account number
function generateAccountNumber() {
  return Math.floor(1000000000 + Math.random() * 9000000000);
}

// Main menu
function mainMenu() {
  console.log("\n🏦 WELCOME TO EZ ATM BANK");
  console.log("1. Create Account");
  console.log("2. Login");
  console.log("3. Exit");

  rl.question("Choose an option: ", (choice) => {
    switch (choice) {
      case "1":
        createAccount();
        break;
      case "2":
        login();
        break;
      case "3":
        console.log("👋 Thank you for banking with us!");
        rl.close();
        break;
      default:
        console.log("❌ Invalid option");
        mainMenu();
    }
  });
}

// Create account
function createAccount() {
  rl.question("Enter your name: ", (name) => {
    rl.question("Set a 4-digit PIN: ", (pin) => {
      const accountNumber = generateAccountNumber();
      users.push({
        name,
        pin,
        accountNumber,
        balance: 0,
        transactions: []
      });

      console.log("\n✅ Account created successfully!");
      console.log("Account Number:", accountNumber);
      mainMenu();
    });
  });
}

// Login
function login() {
  rl.question("Enter account number: ", (accNo) => {
    rl.question("Enter PIN: ", (pin) => {
      const user = users.find(
        u => u.accountNumber == accNo && u.pin === pin
      );

      if (!user) {
        console.log("❌ Invalid login details");
        mainMenu();
      } else {
        console.log(`\n👋 Welcome ${user.name}`);
        userMenu(user);
      }
    });
  });
}

// User menu
function userMenu(user) {
  console.log("\n💼 ACCOUNT MENU");
  console.log("1. Check Balance");
  console.log("2. Deposit");
  console.log("3. Withdraw");
  console.log("4. Transfer");
  console.log("5. Transaction History");
  console.log("6. Logout");

  rl.question("Choose an option: ", (choice) => {
    switch (choice) {
      case "1":
        console.log(`💰 Balance: ₦${user.balance}`);
        userMenu(user);
        break;

      case "2":
        rl.question("Enter amount to deposit: ₦", (amount) => {
          amount = Number(amount);
          user.balance += amount;
          user.transactions.push(`Deposited ₦${amount}`);
          console.log("✅ Deposit successful");
          userMenu(user);
        });
        break;

      case "3":
        rl.question("Enter amount to withdraw: ₦", (amount) => {
          amount = Number(amount);
          if (amount > user.balance) {
            console.log("❌ Insufficient funds");
          } else {
            user.balance -= amount;
            user.transactions.push(`Withdrew ₦${amount}`);
            console.log("✅ Withdrawal successful");
          }
          userMenu(user);
        });
        break;

      case "4":
        rl.question("Enter recipient account number: ", (recAcc) => {
          const receiver = users.find(u => u.accountNumber == recAcc);

          if (!receiver) {
            console.log("❌ Account not found");
            userMenu(user);
          } else {
            rl.question("Enter amount: ₦", (amount) => {
              amount = Number(amount);
              if (amount > user.balance) {
                console.log("❌ Insufficient funds");
              } else {
                user.balance -= amount;
                receiver.balance += amount;

                user.transactions.push(
                  `Transferred ₦${amount} to ${receiver.accountNumber}`
                );
                receiver.transactions.push(
                  `Received ₦${amount} from ${user.accountNumber}`
                );

                console.log("✅ Transfer successful");
              }
              userMenu(user);
            });
          }
        });
        break;

      case "5":
        console.log("\n📜 TRANSACTION HISTORY");
        if (user.transactions.length === 0) {
          console.log("No transactions yet.");
        } else {
          user.transactions.forEach((t, i) =>
            console.log(`${i + 1}. ${t}`)
          );
        }
        userMenu(user);
        break;

      case "6":
        console.log("🔒 Logged out successfully");
        mainMenu();
        break;

      default:
        console.log("❌ Invalid option");
        userMenu(user);
    }
  });
}

// Start app
mainMenu();
