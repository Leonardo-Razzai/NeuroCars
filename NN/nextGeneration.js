let maxScore = 0;
var mutation_rate = 0.1;
var maxFitness = 0;

function nextGeneration(){
    gen++;
    //calculate the fitness of each car based on its score
    maxFitness = calculateFitness();
    console.log('generation ' + gen + ' maxfitness = ' + maxFitness + ' maxScore = ' + maxScore);

    var newPopulation = [];
    // var Brain = pickOne(maxFitness);

    for(let i = 0; i < N; i++){
        //pick one car
        //var newBrain = pickOne(maxFitness).copy();
        var newBrain = crossOver();
        newBrain.mutate(mutation_rate);
        var newMember = new Car(trial.begin.x, trial.begin.y, trial, newBrain);

        //add it to the new population
        newPopulation.push(newMember);
    }
    population = newPopulation;
    oldPopulation = [];
}

//it returns the new crossedOver brain
function crossOver() {

    var parent1 = pickOne(maxFitness).copy();
    var parent2 = pickOne(maxFitness).copy();

    //new weigths from input to hidden
    let w1 = parent1.weights_ih;
    let w2 = parent2.weights_ih;

    let new_weights_ih = [];
    for (let i = 0; i < w1.length; i++) {
        for(let j = 0; j < w1[i].length; j++){

            if (random() < 0.5) {
                new_weights_ih.push(w1[i][j]);
            }
            else {
                new_weights_ih.push(w2[i][j]);
            }

        }
    }

    //new weigths from hidden to output
    w1 = parent1.weights_ho;
    w2 = parent2.weights_ho;

    let new_weights_ho = [];
    for (let i = 0; i < w1.length; i++) {
        for (let j = 0; j < w1[i].length; j++) {

            if (random() < 0.5) {
                new_weights_ho.push(w1[i][j]);
            }
            else {
                new_weights_ho.push(w2[i][j]);
            }

        }
    }

    //new biases for hidden
    let b1 = parent1.bias_h;
    let b2 = parent2.bias_h;

    let new_biases_h = [];
    for (let i = 0; i < b1.length; i++) {
        for (let j = 0; j < b1[i].length; j++) {

            if (random() < 0.5) {
                new_biases_ih.push(b1[i][j]);
            }
            else {
                new_biases_ih.push(b2[i][j]);
            }

        }
    }

    //new biases for output
    b1 = parent1.bias_o;
    b2 = parent2.bias_o;

    let new_biases_o = [];
    for (let i = 0; i < b1.length; i++) {
        for (let j = 0; j < b1[i].length; j++) {

            if (random() < 0.5) {
                new_biases_o.push(b1[i]);
            }
            else {
                new_biases_o.push(b2[i]);
            }
        }
    }


    let newBrain = parent1;
    //parent1 = null;

    newBrain.setWeigths(new_weights_ih, new_weights_ho);
    newBrain.setBiases(new_biases_h, new_biases_o);
    
    return newBrain;
}

function calculateFitness() {

    var sum = 0.0001;
    for (let i = 0; i < oldPopulation.length; i++) {
        sum += pow(oldPopulation[i].score, 2);
    }
    
    var maxFitness = 0;
    for (let i = 0; i < oldPopulation.length; i++) {

        oldPopulation[i].fitness = pow(oldPopulation[i].score, 2) / sum;

        //find the maximum fitness
        if(oldPopulation[i].fitness > maxFitness){
            maxFitness = oldPopulation[i].fitness;
        }

        if (oldPopulation[i].score > maxScore) {
            maxScore = oldPopulation[i].score;
        }
    }

    //console.log(maxFitness);

    return maxFitness;
}

function pickOne(maxFitness){

    var index = 0;
    var r = random(maxFitness);

    while(r > 0 && index < oldPopulation.length){
        r = r - oldPopulation[index].fitness;
        index++;
    }
    if(index > 0) index--;

    let newBrain = oldPopulation[index].brain;

    //while using tfNetwork.js
    //newBrain.mutate(mutateWeight);

    //while using NeuralNetwork
    // let mutation = 0.1;
    // newBrain.mutate(mutation);
    //console.log(newBrain);
    return newBrain;
}