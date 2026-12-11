// task d

function checkContent(a, b) {
  const first = [...a];
  const second = [...b];
  if (first.length !== second.length) {
    return false;
  }

  for (let i = 0; i < first.length; i++) {
    let found = false;
    let compare = first[i];

    for (let j = 0; j < second.length; j++) {
      if (compare === second[j]) {
        found = true;
      }
    }

    if (!found) {
      return false;
    }
  }

  return true;
}

const check = checkContent("mitgroup", "mitgroup");
console.log(check);

//task c

// class Shop {
//   constructor(a, b, c) {
//     ((this.non = a), (this.lagmon = b), (this.cola = a));
//   }

//   #getCurrentTime() {
//     let now = new Date();

//     let currentHour = now.getHours();
//     let currentMinute = now.getMinutes();
//     let curTime = [currentHour, currentMinute];
//     return curTime.join(":");
//   }

//   sotish(prName, amount) {
//     let time = this.#getCurrentTime();

//     if (prName == "non" && this.non >= amount) {
//       this.non -= amount;
//       console.log(`hozir ${time}, ${this.non} dona non qoldi`);
//     } else if (prName == "lagmon" && this.lagmon >= amount) {
//       this.lagmon -= amount;
//       console.log(`hozir ${time}, ${this.lagmon} dona lagmon qoldi`);
//     } else if (prName == "cola" && this.cola >= amount) {
//       this.cola -= amount;
//       console.log(`hozir ${time}, ${this.cola} dona cola qoldi`);
//     } else {
//       console.log("notogri malumot kiritdingiz");
//     }
//   }

//   qabulQil(prName, amount) {
//     let time = this.#getCurrentTime();

//     if (prName == "non" && amount > 0) {
//       this.non += amount;
//       console.log(`hozir ${time}, ${this.non} dona non bor`);
//     } else if (prName == "lagmon" && amount > 0) {
//       this.lagmon += amount;
//       console.log(`hozir ${time}, ${this.lagmon} dona lagmon bor`);
//     } else if (prName == "cola" && amount > 0) {
//       this.cola += amount;
//       console.log(`hozir ${time}, ${this.cola} dona cola bor`);
//     } else {
//       console.log("notogri malumot kiritdingiz");
//     }
//   }

//   qoldiq() {
//     let time = this.#getCurrentTime();
//     console.log(
//       `hozir ${time}da ${this.non}ta non, ${this.lagmon}ta lagmon va ${this.cola}ta cola mavjud!`,
//     );
//   }
// }

// const newShop = new Shop(5, 5, 5);
// newShop.sotish("non", 3);
// newShop.qabulQil('cola', 10)
// newShop.qoldiq()

//task b

// function calculateWords(a) {
//     let count = 0
//     let wordToArrray = [...a]

//     for(let i = 0; i < wordToArrray.length; i++) {
//        for(let j = 0; j < 10; j++) {
//         let filter = wordToArrray[i]-0
//         if(filter == j) {
//           count++
//         }
//        }
//     }
//     console.log(count)

// }
// calculateWords('ad2a54y79wet0sfgb9')

// let n = 2
// let nn = '2'
// let check = typeof n == typeof nn
// console.log(check)

// task a

// function calculateWords(a,b) {
//     let count = 0
//     let wordToArrray = [...b]

//     for(let i = 0; i < wordToArrray.length + 1; i++) {
//         if(wordToArrray[i] === a) {
//             count++
//         }

//     }
//     console.log('count', count)
// }

// calculateWords('e', 'salomee')

//callback functionlar

// console.log("Jack Ma maslahatlari");
// const list = [
//   "yahshi talaba boling", // 0-20
//   "togri boshliq tanlang va koproq hato qiling", // 20-30
//   "uzingizga ishlashingizni boshlang", // 30-40
//   "siz kuchli bolgan narsalarni qiling", // 40-50
//   "yoshlarga investitsiya qiling", // 50-60
//   "endi dam oling, foydasi yoq endi", // 60
// ];

// function maslahatBering(a, callback) {
//   if (typeof a !== "number") callback("insert a number", null);
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else {
//     setTimeout(function () {
//       callback(null, list[5]);
//     }, 5000);
//   }
// }

// console.log("passed here 0");
// maslahatBering(65, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   else {
//     console.log("javob:", data);
//   }
// });
// console.log("passed here 1");

//async function

// async function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return new Promise((resolve, reject) => {
//         setTimeout(()  =>{
//             resolve(list[5])
//         }, 5000)
//     })
//   }
// }

//then catch

// console.log("passed here 0");
// maslahatBering(20)
//   .then((data) => {
//     console.log("javob:", data);
//   })
//   .catch((err) => {
//     console.log("ERROR:", err);
//   });
// console.log("passed here 1");

// async function run() {
//   let javob = await maslahatBering(10);
//   console.log(javob);
//   javob = await maslahatBering(131);
// }
// run();
