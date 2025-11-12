const bankAccount = {
    ownerName: "Karina",
    accountNumber: 1212121,
    balance: 100,

    deposit(money){
        verification = confirm("Are you sure?")
        if (verification) {
            money = prompt("Яка сума? (покласти)")
            this.balance += Number(money)
            
        }
        
    },

    withdraw(money) {
        verification = confirm("Are you sure?")
        if (verification) {
            money = prompt("Яка сума? (забрати)")
            this.balance -= Number(money)
            
        }
    }
}
bankAccount.deposit()
console.log(bankAccount.balance);
bankAccount.withdraw()
console.log(bankAccount.balance);


//

const weather = {
  temperature: 25,   
  humidity: 60,     
  windSpeed: 10,
  
  temperatureCheck(yourTemperature) {
    yourTemperature = Number(prompt("your temperature"))
    this.temperature = yourTemperature
    
    if (yourTemperature < 0) {
        console.log("температура нижче 0 градусів Цельсія");

    }
    else {
        console.log("температура більша 0 градусів Цельсія");
    }

  }
};

weather.temperatureCheck()

//

const user = {
  name: "Karina",
  email: "karina@gmail.com",
  password: "1234567890",

  login(userEmail, userPassword){
    userEmail = prompt("Write your Email")
    userPassword = prompt("Write your password")

    if (this.email == userEmail && this.password == userPassword) {
        console.log("correct");
        
    }
    else {
        console.log("Error, please check again");
        
    }

  }
};

user.login()

//

const movie = {
  title: "Flow",
  director: "Jane Doe",
  year: 2023,
  rating: 8.7,

  ratingMoreThanEight() {
    if (this.rating > 8) {
        console.log(true);
    }
    else {
        console.log(false);
    }

  }
};

movie.ratingMoreThanEight()

// Створіть об'єкт "restaurant" з властивостями "name", "cuisine", "address" та "rating". Додайте до об'єкту метод, який дозволить змінювати значення властивостей "address" та "rating", зробіть перевірку на змінення рейтингу, рейтинг у межах від 0 до 5.

// const restaurant = {
//   name: "La Piazza",
//   cuisine: "італійська",
//   address: "вул. Смаколиків, 12, м. Київ",
//   rating: 4.7,

//   changeRestaurant(newRating, newAddress) {
//     this.address = newAddress
//     if (newRating <= 5 && newRating >= 0) {
//         this.rating = newRating
//     }
//   }
// };

// restaurant.changeRestaurant(3, "Newname")
// console.log(restaurant);
