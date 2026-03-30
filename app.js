require('dotenv').config();


const mongoose = require('mongoose');
const Person = require('./models/person');

// ============================================
// 1. CONNECT TO DATABASE
// ============================================
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB Atlas!');
    console.log('Database:', mongoose.connection.name);
  } catch (error) {
    console.error(' Connection failed:', error.message);
    process.exit(1);
  }
}

// ============================================
// 2. CREATE AND SAVE A SINGLE RECORD
// ============================================
async function createAndSavePerson() {
  console.log('2. Creating and saving a single person...');
  
  
  const person = new Person({
    name: "Mary",
    age: 21,
    favoriteFoods: ["pizza", "pasta", "couscous"]
  });
  
  person.save()
  .then((data) => {
    console.log('Person saved successfully!');
    console.log('  Saved person:', data);
  })
  .catch((err) => {
    console.log('Error saving person:', err.message);
  });

};

// ============================================
// 3. CREATE MANY PEOPLE 
// ============================================
async function createManyPeople() {
  console.log('3. Creating multiple people');
  

  const arrayOfPeople = [
    { name: "Alice Smith", age: 28, favoriteFoods: ["sushi", "ramen","couscous"] },
    { name: "Bob Johnson", age: 32, favoriteFoods: ["burger", "fries", "pasta"] },
    { name: "Charlie Brown", age: 22, favoriteFoods: ["burrito", "tacos" , "sushi"] },
    { name: "Mary Wilson", age: 30, favoriteFoods: ["salad", "soup", "burger"] },
    { name: "Mary Adams", age: 35, favoriteFoods: ["steak", "potatoes", "salad"] },
    { name: "David Lee", age: 27, favoriteFoods: ["burrito", "nachos", "tacos"] }
  ];
  
 
  Person.create(arrayOfPeople)
    .then((people) => {
      console.log(`Created ${people.length} people successfully!`);
    })
    .catch((err) => {
      console.log('Error creating people:', err.message);
    });
}

// ============================================
// 4. FIND PEOPLE BY NAME 
// ============================================
async function findPeopleByName(personName) {
  console.log(`4. Finding people with name: "${personName}"...`);
  
  Person.find({ name: personName })
    .then((people) => {
      console.log(`Found ${people.length} person(s) named "${personName}"`);
      people.forEach(p => {
        console.log(`   - ${p.name}, Age: ${p.age}, Foods: ${p.favoriteFoods.join(', ')}`);
      });
    })
    .catch((err) => {
      console.log('Error finding people:', err.message);
    });
}

// ============================================
// 5. FIND ONE PERSON BY FAVORITE FOOD 
// ============================================
async function findOneByFavoriteFood(food) {
  console.log(`5. Finding one person who likes "${food}"...`);
  
  Person.findOne({ favoriteFoods: food })
    .then((person) => {
      if (!person) {
        console.log(`No one found who likes "${food}"`);
      } else {
        console.log(`Found person who likes ${food}:`);
        console.log(`   - ${person.name}, Age: ${person.age}, Foods: ${person.favoriteFoods.join(', ')}`);
      }
    })
    .catch((err) => {
      console.log('Error finding person:', err.message);
    });
}


// ============================================
// 6. FIND PERSON BY ID 
// ============================================
async function findPersonById(personId) {
  console.log(`6. Finding person with ID: ${personId}`);
  
  Person.findById(personId)
    .then((person) => {
      if (!person) {
        console.log(`No person found with ID: ${personId}`);
      } else {
        console.log(`Found person:`);
        console.log(`   - ${person.name}, Age: ${person.age}, Foods: ${person.favoriteFoods.join(', ')}`);
      }
    })
    .catch((err) => {
      console.log('Error finding person:', err.message);
    });
}


// ============================================
// 7. UPDATE USING findOneAndUpdate
// ============================================
async function updatePersonAgeByName(personName, newAge) {
  console.log(`7. Setting ${personName}'s age to ${newAge}...`);
  
  Person.findOneAndUpdate(
    { name: personName },
    { age: newAge },
    { new: true }
  )
    .then((updatedPerson) => {
      if (!updatedPerson) {
        console.log(`No person found with name: ${personName}`);
      } else {
        console.log(`Updated ${updatedPerson.name}'s age to ${updatedPerson.age}`);
      }
    })
    .catch((err) => {
      console.log('Error updating person:', err.message);
    });
}

// ============================================
// 9. DELETE ONE PERSON BY ID 
// ============================================
async function deletePersonById(personId) {
  
  
  Person.findByIdAndDelete(personId)
    .then((removedPerson) => {
      if (!removedPerson) {
        console.log(`No person found with ID: ${personId}`);
      } else {
        console.log(`Deleted: ${removedPerson.name} (${removedPerson.age} years old)`);
      }
      return removedPerson;
    })
    .catch((err) => {
      console.log('Error deleting person:', err.message);
      throw err;
    });
}
//===============================================
// 10. Delete many by name 
//===============================================s
async function deletePeopleByNameAsync(personName) {
  
  try {
    const result = await Person.deleteMany({ name: personName });
    console.log(`Deleted ${result.deletedCount} person(s) named "${personName}"`);
  } catch (err) {
    console.log('Error deleting people:', err.message);
  }
}
//===========================================
//11. Chain search  
//===========================================
async function findPeopleWhoLikeBurritosAsync() {

  
  try {
    const people = await Person.find({ favoriteFoods: "burrito" })
      .sort({ name: 1 })
      .limit(2)
      .select('-age')
      .exec();
    
    console.log(`Found ${people.length} person(s) who like burritos:`);
    people.forEach(p => {
      console.log(`   - ${p.name}, Foods: ${p.favoriteFoods.join(', ')}`);
    });
  } catch (err) {
    console.log('Error finding people:', err.message);
  }
}
async function main() {
 
    await connectDB();
  
    await createAndSavePerson();

    await createManyPeople();

    await findPeopleByName("Redouane Mohamed");

    await findOneByFavoriteFood("hamburger");
    
    await findPersonById("69c2b9fa049c668c04b69bc7");


    await updatePersonAgeByName("Redouane Mohamed", 21);
    
    await deletePersonById("69c2b9fa049c668c04b69bcd"); 

    await deletePeopleByNameAsync("Mary Adams");

    await findPeopleWhoLikeBurritosAsync();
}  

main().catch(console.error);