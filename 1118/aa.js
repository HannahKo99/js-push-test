var x = 1;
//ts->const ; js->var 轉換過程為了維持相容性會變
function add(a, b) {
    return a + b;
}
console.log(add(1, 2));
console.log(add(1, 3));
