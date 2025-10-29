const users = [

  { id: 1, name: "user1", age: 25, isOnline: true },

  { id: 2, name: "user2", age: 30, isOnline: false },

  { id: 3, name: "user3", age: 22, isOnline: true },

  { id: 4, name: "user4", age: 27, isOnline: false },

];


console.log(users.filter((elem) => elem.isOnline))

let user = users.map((user) => {
  return{
    ...user,
    status: user.isOnline ? "Active" : "Offline"
  }
})

console.log(user.find(({id}) => id === 3)?.name)

const userAge = user.map((element) => element.age)

console.log(userAge.reduce((prev, curr) => (prev + curr)) / userAge.length)

