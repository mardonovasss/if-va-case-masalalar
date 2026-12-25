// // if 16 - masala 

// let x = 5;
// if (x <= 0 ){
//     console.log (-x);
// } else if (x < 2){
//     console.log (x*x);
// } else {
//     console. log (4);
// }

// if 17 - masala 

// let yil = 2024;

// if (yil % 400 == 0){
//     console.log (366);
// } else if (yil % 100 == 0){
//     console.log (365);
// } else if ( yil % 4 == 0){
//     console.log (366);
// } else {
//     console.log (365);
// }


// if 18 - masala

// let a = 125;
// if ( a>=1 && a<= 9){
//     if (a % 2 == 0){
//         console.log ('bir xonali juft son');
//     } else {
//         console.log ('bir xonali toq son');
//     }
// } else if ( a >= 10 && a <= 99){
//     if (a % 2 == 0){
//         console.log ('ikki xonali juft son');
//     } else {
//         console.log ('ikki xonali toq son');
//     }
// } else if ( a >= 100 && a <= 999){
//     if ( a % 2 == 0){
//         console.log ('uch xonali juft son');
//     } else {
//         console. log (' uch xonali toq son');
//     }
// }

// case 1 - masala 

// let k = 4;

// switch (k){
//     case 1:
//         console.log ('yomon');
//         break;

//         case 2:
//             console. log ('qoniqarsiz');
//             break;

//             case 3:
//                 console.log ('qoniqarli');
//                 break;

//                 case 4:
//                     console.log ('yaxshi');
//                     break;

//                     default:
//                         console. log ('xato');
// }


// case 2 - masala 

// let k = 2;

// switch (k){
//     case 12:
//     case 1:
//     case 2:
//         console.log ('qish');
//         break;

//         case 3:
//         case 4:
//             case 5:
//                console.log ('bahor');
//                break ;

//                case 6 :
//                 case 7:
//                     case 8:
//                        console.log ('kuz') ;
//                        break;

//                        default:
//                         console.log ('xato');
// }

// case 3 - masala 

// let k = 2;

// switch (k){
//     case 1:
//         console.log ('31 kun');
//         break;

//         case 2:
//             console.log ('28 yoki 29 kun');
//             break;

//             case 3:
//                 console.log ('31 kun');
//                 break;

//                 case 4:
//                     console. log ('30 kun');
//                     break;

//                     case 5:
//                         console.log ('31 kun');
//                         break;

//                         case 6:
//                             console.log ('30 kun');
//                             break;

//                             case 7:
//                                 console.log ('31 kun');
//                                 break;

//                                 case 8:
//                                     console.log ('31 kun');
//                                     break;

//                                  case 9:
//                                     console.log ('30 kun');
//                                     break;

//                                     case 10:
//                                         console.log('31 kun');
//                                         break;

//                                         case 11:
//                                             console.log('30 kun');
//                                             break;

//                                             case 12:
//                                                 console.log('31 kun');
//                                                 break;

//                                                 default:
//                                             console.log ('xato');       
// }


// case 4 - masala 

//    let k = 1;
//      let uzunlik = 50;
//        let metr;

//  switch (k) {
//     case 1:
//         metr = uzunlik / 10;
//         break;

//      case 2:
//         metr = uzunlik * 1000;
//         break;

//      case 3:
//         metr = uzunlik;
//         break;

//      case 4:
//         metr = uzunlik / 1000;
//         break;

//      case 5:
//         metr = uzunlik / 100;
//         break;

//     default:
//         console.log("Xato");}
    
//         if (k >= 1 && k <= 5) {
//     console.log(metr + " metr");
// }


// case - 5 masala 

//    let k = 3;
//   let ogirlik = 500;
//    let kg;

//    switch (k) {
//       case 1:
//         kg = ogirlik;
//         break;

//      case 2:
//         kg = ogirlik / 1000000;
//         break;

//        case 3:
//         kg = ogirlik / 1000;
//         break;

//       case 4:
//         kg = ogirlik * 1000;
//         break;

//       case 5:
//         kg = ogirlik * 100;
//         break;

//      default:
//         console.log("Xato");
// }
//      if (k >= 1 && k <= 5) {
//     console.log(kg + " kilogramm");
// }


// case 6 - masala 

//    let D = 15;
//      let M = 3;
    
//      switch (M) {
//        case 1:
//         console.log(D + "-yanvar");
//            break;

//          case 2:
//            console.log(D + "-fevral");
//             break;

//         case 3:
//           console.log(D + "-mart");
//             break;

//          case 4:
//            console.log(D + "-aprel");
//              break;

//         case 5:
//             console.log(D + "-may");
//               break;

//        case 6:
//         console.log(D + "-iyun");
//            break;

//         case 7:
//            console.log(D + "-iyul");
//               break;

//        case 8:
//           console.log(D + "-avgust");
//            break;

//        case 9:
//         console.log(D + "-sentabr");
//           break;

//        case 10:
//         console.log(D + "-oktabr");
//           break;

//        case 11:
//         console.log(D + "-noyabr");
//           break;

//        case 12:
//         console.log(D + "-dekabr");
//           break;

//     default:
//         console.log("Xato");
//    }

// case - 7 masala 

//   let D = 31;
//    let M = 12;

//   switch (M) {
//     case 1:
//     case 3:
//     case 5:
//     case 7:
//     case 8:
//     case 10:
//         if (D == 31) {
//             D = 1;
//             M++;
//         } else {
//             D++;
//         }
//         break;

//     case 4:
//     case 6:
//     case 9:
//     case 11:
//         if (D == 30) {
//             D = 1;
//             M++;
//         } else {
//             D++;
//         }
//         break;

//     case 2:
//         if (D == 28) {
//             D = 1;
//             M++;
//         } else {
//             D++;
//         }
//         break;

//     case 12:
//         if (D == 31) {
//             D = 1;
//             M = 1;
//         } else {
//             D++;
//         }
//         break;

//     default:
//         console.log("Xato");
// }

// console.log(D + "." + M);


// case 8 - masala 

//    let Y = "s";
//     let K = 1;

//   switch (Y) {
//     case "s":
//         if (K == 1) {
//             Y = "g";
//         } else if (K == 2) {
//             Y = "q";
//         }
//         break;

//     case "j":
//         if (K == 1) {
//             Y = "q";
//         } else if (K == 2) {
//             Y = "g";
//         }
//         break;

//     case "q":
//         if (K == 1) {
//             Y = "s";
//         } else if (K == 2) {
//             Y = "j";
//         }
//         break;

//     case "g":
//         if (K == 1) {
//             Y = "j";
//         } else if (K == 2) {
//             Y = "s";
//         }
//         break;

//       default:
//         console.log("Xato");
// }
   
//     if (K >= 0 && K <= 2) {
//     console.log(Y);
// }


// case 9 - masala

//     let N = 12;
//      let M = 4;

//      let karta = "";
//        let tur = "";

//    switch (N) {
//     case 6: karta = "Olti"; break;
//       case 7: karta = "Yetti"; break;
//         case 8: karta = "Sakkiz"; break;
//          case 9: karta = "To'qqiz"; break;
//          case 10: karta = "O'n"; break;
//         case 11: karta = "Valet"; break;
//           case 12: karta = "Dama"; break;
//       case 13: karta = "Qirol"; break;
//        case 14: karta = "Tuz"; break;

//     default: karta = "Xato";
// }
//    switch (M) {
//       case 1: tur = "g'isht"; break;
//         case 2: tur = "olma"; break;
//           case 3: tur = "chillak"; break;
//            case 4: tur = "qarg'a"; break;

//     default: tur = "Xato";
// }
//      if (karta != "Xato" && tur != "Xato") {
//     console.log(karta + " " + tur);
// } else {
//     console.log("Xato");
// }


// case 10 - masala 

//    let n = 23;

//      let onlik = "";
//       let birlik = "";

//   switch (Math.floor(n / 10)) {
//       case 1: onlik = "o'n"; break;
//        case 2: onlik = "yigirma"; break;
//         case 3: onlik = "o'ttiz"; break;
//          case 4: onlik = "qirq"; break;
// }

//  switch (n % 10) {
//       case 1: birlik = "bir"; break;
//        case 2: birlik = "ikki"; break;
//         case 3: birlik = "uch"; break;
//         case 4: birlik = "to'rt"; break;
//         case 5: birlik = "besh"; break;
//          case 6: birlik = "olti"; break;
//          case 7: birlik = "yetti"; break;
//         case 8: birlik = "sakkiz"; break;
//           case 9: birlik = "to'qqiz"; break;
// }

//   if (n >= 10 && n <= 40) {
//      if (n == 10) {
//         console.log("O'n ta masala");
//       } else if (n == 20) {
//         console.log("Yigirma ta masala");
//         } else if (n == 30) {
//         console.log("O'ttiz ta masala");
//          } else if (n == 40) {
//         console.log("Qirq ta masala");
//           } else {
//         console.log(onlik + " " + birlik + " ta masala");
//           }

//        }    else {
//     console.log("Xato");
// }
