const user = {
  id: 101,
  name: "user",
  age: 28,
  job: "Frontend Developer",

  skills: {
    programming: ["JavaScript", "TypeScript", "React"],
    softSkills: ["communication", "teamwork"],
  },

  contacts: {
    email: "user@example.com",
    phone: "+996555123456",
  },
};

const { name: userName, age: userAge, job: userJob } = user
console.log(userName, userAge, userJob)

const [firstLang, secondLang, thirdLang] = user.skills.programming
console.log(firstLang)

const softSkills = [
  ...user.skills.softSkills
]


if (user?.address) {
  console.log(user.address);
} else {
  console.log("Адрес не указан");
}

// if(!user?.address) {
//   console.log("Адрес не указан")
// }

// ==================================================================
const users = [
  { name: "user1", age: 29, address: { city: "Bishkek" } },
  { name: "user2", age: 23 },
  { name: "user3", age: 35, address: { city: "Madrid" } },
];

console.log(users.map((element) => element.address?.city ?? "Неизвестно"))

const multiplier = 2

let totalSum = 0 
const calculateSum = (multiplier, ...paramms) => {
  paramms.forEach(element => {
    totalSum = element + totalSum 
  });
  console.log(totalSum * multiplier)
}

calculateSum(multiplier, 2, 2, 2)

const calculateSumReduce = (multiplier, ...paramms) => {
  const totalSumReduce = paramms.reduce((prev, curr) => prev + curr)
  console.log(totalSumReduce * multiplier)
}

calculateSumReduce(multiplier, 2, 2, 2)

