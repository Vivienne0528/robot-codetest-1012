//1. 坐标
//2, turn left,turn right
// SOUTH NORTH EAST WEST
//3. Move
//4. grid n*n
//5. Report
//6. fall off 
"use strict"

// Basic require
const readline = require('readline');

const directions = ["NORTH", "EAST", "SOUTH", "WEST"];
let grid = { width: 5, len: 5 };
let position = null;
let direction = null;

const isFallOff = ()=>{
   return (position.x < 0 || position.x >= grid.width || position.y < 0 || position.y >= grid.len)
}


const turn=(turnDirection)=>{  
    let num = directions.indexOf(direction); 
    if (turnDirection == "LEFT"){
        num = (num + 3) % 4
    }
    if (turnDirection == "RIGHT"){
        num = (num + 1) % 4
    } 
    direction = directions[num];
}



const move = ()=>{
    const oldX = position.x;
    const oldY = position.y;
    
    //switch case
    if (direction == "SOUTH") position.y -= 1;
    if (direction == "NORTH") position.y += 1;
    if (direction == "WEST") position.x -= 1;
    if (direction == "EAST") position.x += 1;

    if (isFallOff()) {
        console.log("The robot fell off.");
        position.x = oldX;
        position.y = oldY;
     }
};


const report = ()=>{
    console.log(`(${position.x},${position.y})`,direction)
}

const runCommand = (command) => {

    if (command.startsWith("PLACE")) {
      const [x, y, dir] = command.replace("PLACE", "").trim().split(",");
      position = { x: parseInt(x), y: parseInt(y) };
      direction = dir;
      return;
    }
    if (command === "MOVE") move();
    else if (command === "LEFT") turn("LEFT");
    else if (command === "RIGHT") turn("RIGHT");
    else if (command === "REPORT") report();
  };

// Create interface for input/output
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
// Handle each line from the file
rl.on('line', (line) => {
    runCommand(line)
  });
  
  // Handle end of file
  rl.on('close', () => {
    console.log('Finished processing file');
  });

  
// PLACE 0,0,NORTH
// MOVE
// REPORT
// OUTPUT: 0,1,NORTH

// let position = { x: 0, y: 0 }
// let direction = "NORTH"
// move()
// report()

// PLACE 0,0,NORTH
// LEFT
// REPORT
// OUTPUT:0,0,WEST
// let position = { x: 0, y: 0 }
// let direction = "NORTH"
// turn("LEFT")
// report()

// PLACE 1,2,EAST
// MOVE
// MOVE
// LEFT
// MOVE
// REPORT
// 输出：3,3,NORTH

// let position = { x: 1, y: 2 }
// let direction = "EAST"
// move()
// move()
// turn("LEFT")
// move()
// report()
