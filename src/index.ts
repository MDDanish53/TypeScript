// interface Obj {
//   height: number;
//   weight: number;
//   gender?: boolean;
// }

// type FuncType = (n: number, m: number) => void;

// interface NewObj extends Obj {
//   scolar: boolean;
//   func: FuncType;
// }

// const gigi: NewObj = {
//   height: 3434,
//   weight: 3434,
//   scolar: true,
//   func: (n, m) => {
//     console.log(n * m);
//   },
// };

// const kendal: NewObj = {
//   height: 43434,
//   scolar: true,
//   weight: 545,
//   func: (n, m) => {
//     console.log(n * m);
//   },
// };

// kendal.func(20, 10);

// const obj: Obj = {
//   gender: true,
//   height: 3434,
//   weight: 34,
// };

// const obj2: Obj = {
//   gender: false,
//   height: 4434,
//   weight: 94,
// };

// const obj3: Obj = {
//   height: 4434,
//   weight: 94,
// };

// ----------------------------------------

// type FuncType = (n: number, m: number, l?: number) => number;

// // Optional Parameter
// const func: FuncType = (n, m, l) => {
//   if (typeof l === "undefined") return n * m;

//   return n * m * l;
// };

// func(25, 23);

// // Default Parameter
// type FuncType = (n: number, m: number, l?: number) => number;
// const func: FuncType = (n, m, l = 20) => {
//   return n * m * l;
// };

// func(25, 23);

// // Rest Operator
// type FuncType = (...m: number[]) => number[];
// const func: FuncType = (...m) => {
//   return m;
// };
// func(25, 23, 34, 6, 67, 8, 9);

// function lol(n:number):number{
//     return 45
// }

// function with Obj

// interface Product {
//   name: string;
//   stock: number;
//   price: number;
//   photo: string;
//   readonly id: string;
// }

// type GetDataType = (product: Product) => void;

// const getData: GetDataType = (product) => {
//   console.log(product);
// };

// const productOne: Product = {
//   name: "Macbook",
//   stock: 46,
//   price: 999999,
//   photo: "samplephotourl",
//   id: "asdnasjdasjkdas",
// };

// getData(productOne);

// Never Type

const errorHandler = (): never => {
  throw new Error();
};

type themeMode = "light" | "dark";

const theme: themeMode = "dark";

// -----------------------------------------------------

// classes

// class Player {
//   public readonly id: string;
//   constructor(
//     private height: number,
//     public weight: number,
//     protected power?: number
//   ) {
//     this.id = String(Math.random() * 100);
//   }

//   // getter function
//   get getMyHeight(): number {
//     return this.height;
//   }

//   // setter function
//   set changeHeight(val: number) {
//     this.height = val;
//   }
// }

// const danish = new Player(23, 56, 32);
// console.log(danish.getMyHeight)
// danish.changeHeight = 99;
// console.log(danish.getMyHeight)

// class Cricketer extends Player {
//   constructor(
//     height: number,
//     weight: number,
//     power: number,
//     public special: boolean
//   ) {
//     super(height, weight, power);
//   }

//   getMyPower() {
//     return this.power;
//   }
// }

// const danish = new Cricketer(34, 21, 894, true);
// console.log("Power = ", danish.getMyPower());
// console.log("Height = ", danish.getMyHeight());
// console.log("Weight = ", danish.weight);
// console.log("Is Special = ", danish.special);
// console.log("Player ID = ", danish.id)

// interface ProductType {
//   name: string;
//   category: string;
//   stock: number;
//   price: number;
//   offer?: boolean;
// }

// interface getId {
//   getId: () => string;
// }

// class Product implements ProductType, getId {
//   private id: string = String(Math.random() * 1000);
//   constructor(
//     public name: string,
//     public category: string,
//     public stock: number,
//     public price: number,
//     public offer: boolean
//   ) {}

//   getId = () => this.id;
// }

// const motog96 = new Product("Moto G 96", "Phone", 5, 17999, false);
// console.log(motog96.getId());

// ---------------------------------------------------------------------------------------

// Type Assertion

// const btn = document.getElementById("btn") as HTMLElement; // Way - 1
// const btn = <HTMLElement>document.getElementById("btn"); // Way - 2
// const btn = document.getElementById("btn")!; // Way - 3
// btn.onclick

// const img = document.getElementById("photo") as HTMLImageElement;
// const img = document.querySelector("img")!;
// img.src

// const form = document.getElementById("myForm") as HTMLFormElement;
// const input = document.querySelector("form > input") as HTMLInputElement;
// const answer = document.getElementById("answer") as HTMLParagraphElement;
// const body = document.querySelector("body") as HTMLBodyElement;

// form.onsubmit = (e) => {
//   e.preventDefault();
//   const value = Number(input.value);
//   const h2 = document.createElement("h2");
//   h2.innerText = String(value + 20);
//   body.append(h2);
// }

// interface Person  {
// [key: string]: string;
// name: string;
// email: string;
// }

// const myObj: Person = {
//   name: "Mohammad",
//   email: "mohammad@gmail.com"
// }

// let key = "name";

// myObj[key as keyof typeof myObj]

// const getName = (): string => myObj["name"] as string
// const getEmail = (): string => myObj["email"] as string

// const getData = (key: keyof Person): string => {
//   return myObj[key] as string
// }

// ----------------------------------------------------------------------------------

// Type Utility

// 1. Partial<Type> - Used to make fields of a type optional in other type

// type User = {
//   name: string;
//   email: string;
// }

// type User2 = Partial<User>

// 2. Required<Type> - Used to make fields of a type required in other type

// type User = {
//   name?: string;
//   email: string;
// }

// type User2 = Required<User>

// 3. ReadOnly<Type> - Used to make properties(fields) of a type readonly in other type

// type User = {
//   name: string;
//   email: string;
// }

// const user: Readonly<User> = {
//   name: "Danish",
//   email: "mddanishsiddique472@gmail.com"
// }

// 4. Record<Keys, Type> - Used to assign same type to multiple keys

// Normal way
// type User = {
//   name: string;
//   email: string;
//   gender: string;
// }

// Using Record way
// type User2 = Record<"name"|"email"|"gender", string>

// Example

// interface UserInfo {
//   age: number;
// }

// type UserName = "eren" | "levi" | "mikasa" | "armin";

// const soldiers: Record<UserName, UserInfo> = {
//   eren: {age: 22},
//   armin: {age: 20},
//   levi: {age: 25},
//   mikasa: {age: 21}
// }

// 5. Pick<Type, Keys> - Used to pick properties from a type and use them in another type

// type OrderInfo = {
//   readonly id: string;
//   user: string;
//   city: string;
//   state: string;
//   country: string;
//   status: string;
// };

// type ShippingInfo = Pick<OrderInfo, "city" | "state" | "country">;

// 6. Omit<Type, Keys> - Used to exclude keys from a type and use the remaining ones in another type

// type ShippingInfo = {
//   city: string;
//   state: string;
//   country: string;
// };

// type NewInfo = Omit<ShippingInfo, "country">;

// 7. Exclude<Type, ExcludeUnion> - Used to exclude data type from the existing data types

// type MyUnion = string | number | boolean;
// type NewUnion = Exclude<MyUnion, boolean>;

// 8. Extract<Type, Union> - Used to includer a selected data type from the existing ones
// type MyUnion = string | number | boolean;
// type NewUnion = Extract<MyUnion, number>

// 9. NonNullable<Type> - Used to remove null | undefined from the existing data types
// type MyUnion = string | boolean | null | number | undefined
// type NewUnion = NonNullable<MyUnion>

// 10. Parameters<Type> - Used to get the Parameters of a function
// const myFunc = (a: number, b: number): number => {
//   return a+b;
// }

// type Random = Parameters<typeof myFunc>

// 11. ConstructorParameters<Type> - Used to get the Parameters of a class
// class SampleClass {
//   constructor(public name: string, public email: string) {}
// }

// type Random = ConstructorParameters<typeof SampleClass>

// 12. ReturnType<Type> - Used to get the return type of a function
// const myFunc = (name: string, surname: string): string => {
//   return name+" "+"surname";
// }

// type funcReturnType = ReturnType<typeof myFunc>

// 13. InstanceType<Type> - Used to get the constructor type of a class in a type which can be used to create objects

// class SampleClass {
//   constructor(public name: string, public surname: string) {}
// }
// type typeOfClass = InstanceType<typeof SampleClass>

// const user: typeOfClass = {
//   name: "Mohammad Danish",
//   surname: "Siddique"
// }

// -------------------------------------------------------------------------------------------------------------------

// Generics

// const func = <T>(n: T): T => {
//   return n;
// }

// const num = func(2);
// const str = func("Danish");

// type Person = {
//   name: string;
//   age: number;
// }

// const func = <T>(n: T): T => {
//   return n;
// }

// const person1: Person = {
//   name: "Mohammad",
//   age: 21
// }

// const ans = func<Person>(person1);

// const func = <T, U>(n: T, o: U): {n: T, o: U} => {
//   return {n, o}
// }

// const ans = func<number, string>(21, "Mohammad");

// type Person = {
//   name: string;
//   email: string;
// }

// type Person2 = {
//   name: string;
//   email: string;
//   age: number;
// }

// const user: Person = {
//   name: "Mohammad",
//   email: "mohammad@gmail.com"
// }

// const user2: Person2 = {
//   name: "Danish",
//   email: "danish@gmail.com",
//   age: 21
// }

// const func = <T, U extends T>(m: T, n: U): {m: T, n: U} => {
//   return {m, n};
// }

// const ans = func<Person, Person2>(user, user2);

// type Person = {
//   name: string;
//   age: number;
// };

// const users: Person[] = [
//   {
//     name: "Mohammad",
//     age: 23,
//   },
//   {
//     name: "Danish",
//     age: 56,
//   },
//   {
//     name: "Parker",
//     age: 23,
//   },
// ];

// const filterByPeoples = <T, U extends keyof T>(
//   arr: T[],
//   property: U,
//   value: T[U]
// ): T[] => {
//   return arr.filter((item) => item[property] === value);
// };

// const filteredPeopleByName = filterByPeoples(users, "name", "Parker");
// const filteredPeopleByAge = filterByPeoples(users, "age", 23)
// console.log(filteredPeopleByAge)
