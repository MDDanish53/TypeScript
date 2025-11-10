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

const theme: themeMode = "dark"

// -----------------------------------------------------

// classes

class Player {
  constructor(private height: number,public weight: number, protected power?: number) {}

  getMyHeight() {
    return this.height;
  }
}

class Cricketer extends Player {
  constructor(height: number, weight: number, power: number, public special: boolean) {
    super(height, weight, power);
  }

  getMyPower() {
    return this.power;
  }}

const danish = new Cricketer(34, 21, 894, true);
console.log(danish.getMyPower())