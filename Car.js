class Car{
    constructor(x, y, trial, brain) {
        this.pos = new Vector(x,y);
        this.vel = new Vector(random(-0.01, 0.01),random(-0.01, 0.01));//velocity versor
        this.maxVel = 14;
        this.maxAcc = 2;
        this.angle = random(0, TWO_PI);
        this.acc = new Vector(0,0);
        this.steering = new Vector(0,0);

        this.d = 4;//dimension
        this.rays = [];

        this.reached_checkpoints = [trial.checkpoints[0]];//the beginning is always reached
        this.i = 1;//index of the next checkpoint

        this.dead = false;
        this.oldGen = false;
        this.score = 0;
        this.fitness = 0;

        this.maxLife = 70;
        this.life = this.maxLife;
        
        this.addRays();

        //brain part
        this.input_nodes = this.rays.length;
        this.hidden_nodes = 3 * this.rays.length;
        this.output_nodes = 2;

        this.best = false;

        this.withVelocity = false;

        if(brain){
            this.brain = brain;
        }
        else{
            //while using tfNetwork.js
            this.brain = new NeuralNetwork();
            //while using NeuralNetwork.js
            this.brain = new NeuralNetwork(this.input_nodes, this.hidden_nodes, this.output_nodes);
        }

    }

    addRays() {
        for (let angle = 0; angle <= PI / 8; angle += PI / 16) {

            var ray = new Ray(this.pos.x, this.pos.y, angle);
            ray.setDir_byAngle(angle);
            this.rays.push(ray);

            if(angle != 0){
                var ray = new Ray(this.pos.x, this.pos.y, -angle);
                ray.setDir_byAngle(-angle);
                this.rays.push(ray);
            }
        }

    }

    hitWall(trial) {

        var collision = false;

        for (let ray of this.rays) {
            if (distance(ray.pt, this.pos) <= 2) {
                collision = true;
            }
        }

        for (let wall of trial.walls) {

            if(wall){
                if (LP_distance(wall, this.pos) <= 2 && inSquare(wall, this.pos)) {
                    collision = true;
                }   
            } 
        }
        //if the car is to the last checkpoint in the wrong direction, it dies
        var cp = trial.checkpoints;
        if (inSquare(cp[cp.length - 1], this.pos)){
            if (LP_distance(cp[cp.length - 1], this.pos) <= 2 && this.reached_checkpoints[this.i - 1] != cp[cp.length - 2]){
                collision = true;
            }
        }

        return collision;
    }

    toCheckpoint(){

        var cp = trial.checkpoints;

        if(cp[this.i]){
            //if the car reaches the checkpoint and there is the previous
            if (LP_distance(cp[this.i], this.pos) <= 2) {

                if (cp[this.i - 1] == this.reached_checkpoints[this.i - 1] ){
                    if (this.reached_checkpoints[this.i] == null){

                        this.reached_checkpoints.push(cp[this.i]);
                        if (this.i < cp.length - 1) this.i++;

                        this.score += 0.01;
                        this.life = this.maxLife + 30;

                        cp[this.i].passed++;

                    }
                }
            }
        }

        //if the car reches the end it purchases more score
        if(this.i == cp.length - 1){
            this.score += 10;
            this.dead = true;
            mutation_rate = 0.03;
        }
        else{
            mutation_rate = 0.1;
        }

        //if it is the first to reach a checkpoint it purchases more score
        if (!cp[this.i].reached) {
            cp[this.i].reached = true;
            this.score += 0.5;
        }
    }

    applyForce(vect){
        this.acc = vect;
    }

    think(){

        var inputs = [];

        for (let ray of this.rays) {
            var scope = map(ray.cast(trial.walls), 0, ray.lenght, 1, 0);
            inputs.push(scope);
        }

        if (this.hitWall(trial) == true) {
            this.dead = true;
        }

        if(this.withVelocity){
            inputs.push(map(this.vel.x, -this.maxVel, this.maxVel, 1, 0 ));
            inputs.push(map(this.vel.y, -this.maxVel, this.maxVel, 1, 0));
        }
        

        var outputs = this.brain.predict(inputs);
        if(this.showOut) console.log(outputs);

        // console.log(outputs);
        var angle = map(outputs[0], 0, 1, -PI, PI);
        angle += this.vel.getAngle();
        this.steering.fromAngle(angle);
        this.steering.sub(this.vel);
        this.steering.setMag(this.maxAcc);
        this.applyForce(this.steering);
    }

    calculateScore(){
        //there is a default score for keeping living
        //this.score += 0.00001;
        this.toCheckpoint();
    }

    update() {

        this.life--;
        if (this.life <= 0) this.dead = true;

        this.vel.add(this.acc);
        this.vel.limit(this.maxVel);
        this.pos.add(this.vel);
        this.angle = this.vel.getAngle(); 


        for (let ray of this.rays) {
            ray.update(this.pos.x, this.pos.y, this.angle);
        }        

        this.think();    
        this.calculateScore();

    }

    show() {

        push();
        fill(255, 50);
        translate(this.pos.x, this.pos.y);
        rectMode(CENTER);
        rotate(this.angle);
        rect(0, 0, 2 * this.d, this.d);
        pop();

        // for (let ray of this.rays) {
        //     ray.show();
        // }
    }

    showRays() {
        for (let ray of this.rays) {
            ray.show();
        }
    }
}

function findBest(){
    let maxScore = 0;
    for(let i = 0; i < population.length; i++){
        if(population[i].score > maxScore){
            maxScore = population[i].score;
        }
    }

    for (let i = 0; i < population.length; i++) {
        if (population[i].score == maxScore) {
            population[i].best = true;
        }
        else{
            population[i].best = false;
        }
    }
}

