type FormatValueType = string | number | boolean;

const formatValue = (param: FormatValueType):FormatValueType => {
  if(typeof param === 'string'){
    return param.toUpperCase();
  }else if(typeof param === 'number'){
    const multifly = param * 10;
    return multifly;
  }else if(typeof param === 'boolean'){
    return !param;
  }else{
    return `The value you provided type is ${typeof param}`;
  }
}


type TypeValue = string | any[];
const getLength = (param: TypeValue):number | undefined => {
  if(typeof param === 'string'){
    return param.length;
  } else if(Array.isArray(param)){
    return param.length;
  }
}


class Person{
  name: string;
  age: number;

  constructor(name: string, age: number){
    this.name = name;
    this.age = age;
  }

  getDetails(){
    return `Name: ${this.name}, Age: ${this.age}`
  }
}


interface RatingObj {
  title: string;
  rating:number;
}

const filterByRating = (params: RatingObj[]):RatingObj[] =>{
  let books:RatingObj[] = [];
  params.map(param => {
    if(param.rating >= 4){
      books.push(param);
    }
  })
  return books;
}

filterByRating([
  { title: 'Book A', rating: 4.5 },
  { title: 'Book B', rating: 3.2 },
  { title: 'Book C', rating: 5.0 },
])


interface userObj {
  id:number;
  name: string;
  email: string;
  isActive: boolean;
}
const filterActiveUsers = (users: userObj[]):userObj[] => {
  let activeUsers:userObj[] = [];
  users.map(user => {
    if(user.isActive === true){
      activeUsers.push(user);
    }
  })
  return activeUsers;
}

filterActiveUsers([
  { id: 1, name: 'Rakib', email: 'rakib@example.com', isActive: true },
  { id: 2, name: 'Asha', email: 'asha@example.com', isActive: false },
  { id: 3, name: 'Rumi', email: 'rumi@example.com', isActive: true },
])


interface Book{
  title:string;
  author:string;
  publishedYear: number;
  isAvailable: boolean;
}

const printBookDetails = (param: Book):string =>{
  const printDetails = `Title: ${param.title}, Author: ${param.author}, Published: ${param.publishedYear}, Available: ${param.isAvailable ? 'Yes' : 'No'}`;
  return printDetails;
}

const myBook: Book = {
  title: 'The Great Gatsby',
  author: 'F. Scott Fitzgerald',
  publishedYear: 1925,
  isAvailable: true,
};
printBookDetails(myBook);


const getUniqueValues = <T extends string | number>(param1: T[], param2: T[]):T[] =>{
  let count = 0;
  let uniqueValues:T[] = [];

  function isNotUnique (num: T):boolean{
    for(let i = 0; i < count; i++){
      if(uniqueValues[i] == num){
        return false;
      }
    }
    return true;
  }

  function add(num:T):void{
    if(isNotUnique(num)){
      uniqueValues[count] = num;
      count++;
    }
  }

  for(let i = 0; i < param1.length; i++){
    add(param1[i]!);
  }

  for(let i = 0; i < param2.length; i++){
    add(param2[i]!);
  }

  return uniqueValues;
}


type productObj = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
}

const calculateTotalPrice = (products: productObj[]):number =>{
  if(products.length === 0) return 0;

  const totals = products.map(product =>{
    return product.price * product.quantity;
  });

  const totalPrice:number = totals.reduce((acc, current)=> acc + current , 0);
  return totalPrice;
}

