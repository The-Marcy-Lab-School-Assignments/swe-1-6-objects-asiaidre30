// coments for my understanding




//// This function returns a greeting string based on whether the person is cool.
// If 'isCool' is true, it uses uppercase and a fun tone.
// If 'isCool' is false it uses a polite standard greeting.

const coolGreeting = (person) => {
  if (person.isCool === true) {
    return `What is UP ${person.name.toUpperCase()}? How you been doin'?`;
  } else {
    return `Greetings ${person.name}, how have you been lately?`;
  }
};

//// This function adds 1 to the person's age.
// It directly changes (mutates) the original object.
const haveBirthday = (person) => {

  person.age = person.age + 1;
};

//// This function turns a person into a secret agent.
// It deletes the real name and adds a spy handle.
// Mutates the original object.
const becomeSecretAgent = (person, spyHandle) => {
  delete person.name;
  person.spyHandle = spyHandle;
};


//// This function creates a new car object with name, maker, and year.
// 'needsOilChange' is always false by default.
// Returns a new object without changing any existing objects.
const carMaker = (name, maker, year) => {
  return {
    name: name,
    maker: maker,
    year: year,
    needsOilChange: false
  };
};


//// This function removes the last friend from a person's friends array.
// Returns the removed friend. Mutates the original array.
const weAreNotFriends = (person) => {
  let removedFriend = person.friends.pop();
  return removedFriend;
};


//// This function prints each of the person's hobbies to the console.
// It does not return any value; it just logs information.
const listHobbies = (person) => {
  for (let i = 0; i < person.hobbies.length; i++) {
    console.log(`${person.name} likes ${person.hobbies[i]}.`);
  }
};

//// This function gets the next opponent for a team.
// Returns the name of the first team in the matches array.
// If there are no matches, returns null.
const getNextOpponent = (team) => {
  if (team.matches.length === 0) {
    return null;
  }
  return team.matches[0].teamName;
};

const listAllKeys = (obj) => {
  return Object.keys(obj);
};

const listAllValues = (obj) => {
  return Object.values(obj);
};

const convertToMatrix = () => {

};

module.exports = {
  coolGreeting,
  haveBirthday,
  becomeSecretAgent,
  carMaker,
  weAreNotFriends,
  listHobbies,
  getNextOpponent,
  listAllKeys,
  listAllValues,
  convertToMatrix,
};
