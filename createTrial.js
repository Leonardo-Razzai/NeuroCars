var trial;
var trialJSON
var walls;

function setup() {

  createCanvas(600, 600);
  background(0);

  trial = new Trial();
  trial.addWalls(walls);

  var stop = false;


  trial = new Trial();
  trial.addWalls();

}

function keyPressed() {
    if (keyCode === 'S') {
        saveJSON(trial, 'trial2');
    }
}

function draw() {
    background(0);

    trial.show();

}