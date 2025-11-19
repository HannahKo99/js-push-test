interface Person  { 
  name: string; 
  age: number; 
  magic?: boolean;
  status?: "a" | "b" | "c",
};

const hero: Person = {
  name:  "cc",
  age: 20,
};

const mage: Person = {
  name:  "bb",
  age: 30,
  magic: true,
};


console.log(hero, mage);
