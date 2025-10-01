class Ray{
    constructor(x, y, angle){
        this.pos = new Vector(x, y);
        this.dir = new Vector(1, 0);
        this.angle = angle;
        this.end = new Vector(x, y);//end of the ray
        this.pt = new Vector(x, y);//point of intesection with a wall
        this.lenght =200;
    }

    setDir(x, y){

        this.end.x = x;
        this.end.y = y;

        this.pt = this. end;
    }

    setDir_byAngle(angle) {

        if(angle){

            this.dir.x = cos(this.angle + angle);
            this.dir.y = sin(this.angle + angle);

        }else{

            this.dir.x = cos(this.angle);
            this.dir.y = sin(this.angle);
        }

        this.end.x = this.pos.x + this.dir.x * this.lenght;
        this.end.y = this.pos.y + this.dir.y * this.lenght;
        
        this.pt = this.end;

    }

    cast(walls){

        for(let wall of walls){

            const y1 = wall.begin.y;
            const y2 = wall.end.y;
            const x1 = wall.begin.x;
            const x2 = wall.end.x;
            
            const dy = y2 - y1;
            const dx = x2 - x1;

            const xR0 = this.pos.x;
            const yR0 = this.pos.y;
            const xR1 = this.end.x;
            const yR1 = this.end.y;

            const dxR = xR1 - xR0;
            const dyR = yR1 - yR0;

            const den = dy * dxR - dx * dyR;
            
            //if they are parallel
            if(den == 0){
                return;
            }
            //if they are not
            else{
                const t = (dy * (x1 - xR0) + dx * (yR0 - y1)) / den;
                const u = (dyR * (x1 - xR0) + dxR * (yR0 - y1)) / den;


                //if they intersect each other: set the point of intersection at (x, y)
                if (t <= 1 && t >= 0 && u <= 1 && u >= 0){
                    var x = xR0 + t * (xR1 - xR0);
                    var y = yR0 + t * (yR1 - yR0);
                    this.pt.x = x;
                    this.pt.y = y;                    
                }
                //otherwise set it to the end of the ray
                else{
                    this.pt = this.end;
                }
            }

            
        }

        return distance(this.pos, this.pt);
        //console.log(this.pt);

    }

    update(x, y, angle){

        //update position
        this.pos.x = x;
        this.pos.y = y;

        //update the end of the ray by that position
        this.setDir_byAngle(angle);
    }

    show(){

        stroke(255, 200);
        strokeWeight(1);
        line(this.pos.x, this.pos.y, this.pt.x, this.pt.y);
                
    }
}