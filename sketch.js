var trial;
var trialJSON
var walls;
var ray;
var population = [];
var oldPopulation = [];
var speedSlider;
let gen = 0;

var N = 300;
var time = 0;
var sum = 0;


// function preload(){
//   trialJSON = loadJSON('trial1.json');
// }

function setup() {
  createCanvas(600, 600);
  background(0);

  //tf.setBackend('cpu');

  trial = new Trial();
  // walls = trial.deserialize(trialJSON);
  // trial.addWalls(walls);

  for (let i = 0; i < N; i++) {
    var car = new Car(trial.begin.x, trial.begin.y, trial);
    population.push(car);
  }
  speedSlider = createSlider(1, 10, 1);

}

function draw() {
  background(0);
  trial.show();

  const cycles = speedSlider.value();
  //if(population[0]) population[0].showOut = true;

  for(let n = 0; n < cycles; n++){

    if(population.length > 0){

      for (let i = population.length - 1; i >= 0; i--) {

        var car = population[i];
        if (car.dead == false) {
          car.update(trial);
        }
        else if (car.dead == true && car.oldGen == false) {
          car.oldGen = true;
          population.splice(i, 1);
          oldPopulation.push(car); 
         
        } 
       
      }
      
    }
    else{
      time++;
      let cp = trial.checkpoints;      
      sum += cp[cp.length - 1].passed;  

      if(time % 10 == 0){
        let mean = sum / time;
        console.log('media = ' + mean);
        time = 0;
        sum = 0;
      }
      
      trial = new Trial();
      //console.log(oldPopulation);
      nextGeneration();
      for (let cp of trial.checkpoints){
        cp.reached = false;
        maxScore = 0;
      }
    }

  }

  if(population[0]) population[0].showRays();

  for (let car of population) {

    if (car.dead == false /*&& car.best == true*/) {
      car.show();
    }
  }

}
