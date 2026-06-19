const fs = require('fs');

fs.writeFile('file.txt', 'Hello, World!', (err) =>{
    if (err) {
        console.log(err);
}
});
// fs.readFile('file.txt', 'pikapika', (err, data) => {
//     if (err) {
//         console.log(err);
//     }
// });
// fs.appendFile('file.txt', 'dikapika', (err) =>{
//     if (err) {
//         console.log(err);
// }
// });
// fs.unlink('file.txt', (err) =>{
//     if (err) {
//         console.log(err);
// }
// });