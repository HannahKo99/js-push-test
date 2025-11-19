// 堆疊滿出來
// function aa( ) {
//     bb();
// }

// function bb( ) {
//     aa();
// }
// aa()

// function a() {
//     a()
// }
// a()
//RangeError: Maximum call stack size exceeded

let i = 0
function a() {
    i = i + 1
    console.log(i);
    a()
}
a()
//RangeError: Maximum call stack size exceeded
// 印出堆疊的層數直到堆滿 --> stackoverflow堆疊溢味

