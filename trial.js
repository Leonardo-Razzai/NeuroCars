class Trial{

    constructor(){

        var x_init = 80;
        var y_init = height / 2 + height / 6;
        var x_end = 500;

        this.walls = [];
        this.internal_walls = [];
        this.external_walls = [];
        this.checkpoints = [];
        this.n = 30;
        this.width = 80;//width of the road
        this.a = width/2 - 40;
        this.b = 3/4 * this.a;

        this.begin = new Vector(0, 0);
        this.end = new Vector(0, 0);     

        this.finish = null;
        
        this.addWalls();
        
    }
    
    addWalls(arr){

        if(arr){
            this.walls = arr;
        }
        else{

            var external_points = [];
            var internal_points = [];
            var checkpoints = [];

            for (let angle = 0; angle < TWO_PI; angle += TWO_PI/this.n){ 

                let a = random(3*this.a / 4, this.a);
                let b = random(3 * this.b / 4, this.b);

                //checkpoints
                let x = width / 2 + a * cos(angle);
                let y = height / 2 + b * sin(angle);

                //external
                let x1 = width / 2 + (a + this.width / 2) * cos(angle);
                let y1 = height / 2 + (b + this.width / 2) * sin(angle);

                //internal
                let x2 = width / 2 + (a - this.width / 2) * cos(angle);
                let y2 = height / 2 + (b - this.width / 2) * sin(angle);

                checkpoints.push(new Vector(x,y));
                external_points.push(new Vector(x1, y1));
                internal_points.push(new Vector(x2, y2));

                
            }

            for(let i = 0; i < checkpoints.length; i++){

                let x1 = external_points[i].x;
                let y1 = external_points[i].y;

                let x2 = external_points[(i + 1) % checkpoints.length].x;
                let y2 = external_points[(i + 1) % checkpoints.length].y;

                this.external_walls.push(new Wall(x1, y1, x2 , y2));
                this.walls.push(new Wall(x1, y1, x2, y2));

                x1 = internal_points[i].x;
                y1 = internal_points[i].y;

                x2 = internal_points[(i + 1) % checkpoints.length].x;
                y2 = internal_points[(i + 1) % checkpoints.length].y;

                this.internal_walls.push(new Wall(x1, y1, x2, y2));
                this.walls.push(new Wall(x1, y1, x2, y2));

                x1 = this.internal_walls[i].begin.x;
                y1 = this.internal_walls[i].begin.y;

                x2 = this.external_walls[i].begin.x;
                y2 = this.external_walls[i].begin.y;

                this.checkpoints.push(new Wall(x1, y1, x2, y2));
            }

            // this.walls.push(this.checkpoints[this.checkpoints.length - 1]);

            let x1 = this.checkpoints[0].begin.x;
            let x2 = this.checkpoints[0].end.x;

            let y1 = this.checkpoints[0].begin.y;
            let y2 = this.checkpoints[0].end.y;

            let x = x1 + 0.5 * (x2 - x1);//x of the midpoint of the first checkpoint
            let y = y1 + 0.5 * (y2 - y1);//y of the midpoint of the first checkpoint

            this.begin.x = x;
            this.begin.y = y;
            this.finish = this.checkpoints[this.checkpoints.length - 1];

        }

    }

    show(){
        
        for(let wall of this.walls){
            stroke(255);
            strokeWeight(0.5);
            line(wall.begin.x, wall.begin.y, wall.end.x, wall.end.y);
        }

        for (let c of this.checkpoints) {
            stroke(255);
            strokeWeight(0.5);
            line(c.begin.x, c.begin.y, c.end.x, c.end.y);
        }

    }

    serialize(name) {
        saveJSON(trial, name);
    }

    deserialize(data) {
        if (typeof data == 'string') {
            data = JSON.parse(data);
        }
        let walls = data.walls;
        return walls;
    }

}
    

class Wall {
    constructor(x1, y1, x2, y2) {

        this.begin = new Vector(x1, y1);
        this.end = new Vector(x2, y2);
        this.reached = false;
        this.passed = 0;
    }

    show(){
        stroke(255);
        line(this.begin.x, this.begin.y, this.end.x, this.end.y);
    }
}

