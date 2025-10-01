class Vector {
    constructor(x, y, angle) {
        this.x = x;
        this.y = y;
        if(angle) this.angle = angle;
    }

    fromAngle(angle) {

        this.x = cos(angle);
        this.y = sin(angle);

    }
    
    setMag(mag){
        this.x = this.x * mag;
        this.y = this.y * mag;
    }

    add(vector){
        this.x += vector.x;
        this.y += vector.y;
    }

    sub(vector) {
        this.x -= vector.x;
        this.y -= vector.y;
    }

    getAngle(){
        var angle;
        const x = this.x;
        const y = this.y;
        if(x > 0 && y >= 0){
            angle = atan(y/x);
        }
        else if(x < 0){
            angle = atan(y/x) + PI;
        }
        else if(x > 0 && y < 0){
            angle = atan(y/x) + TWO_PI;
        }
        else if(x == 0 && y > 0){
            angle = PI / 2;
        }
        else if(x == 0 && y < 0){
            angle = 3 * PI / 2;
        }

        return angle;
    }

    limit(maxMag){
        var x = this.x;
        var y = this.y;
        var mag = sqrt(x*x + y*y);

        if(mag > maxMag){
            this.x = x * maxMag / mag;
            this.y = y * maxMag / mag;
        }
    }

    invertVelocity(angle) {
        const new_vx = cos(2 * angle) - sin(2 * angle);
        const new_vy = -(sin(2 * angle) + cos(2 * angle));

        this.vel.x = new_vx;
        this.vel.y = new_vy;
    }

    invertAngle(wall) {

        const theta = wall.angle + 3 * PI / 2 - this.angle;
        var new_angle = this.angle + 2 * theta + wall.angle;

        this.angle = new_angle;
    }
}

class Vector3 {
    constructor(x, y, z) {
        this.x = x;
        this.y = y;
        this.z = z;
    }
}

class Line {
    constructor(P1, P2) {

        let x1 = P1.x;
        let x2 = P2.x;
        let y1 = P1.y;
        let y2 = P2.y;

        this.begin = new Vector(x1, y1);
        this.end = new Vector(x2, y2);
    }

    show() {
        let x1 = this.begin.x;
        let x2 = this.end.x;
        let y1 = this.begin.y;
        let y2 = this.end.y;

        stroke(255);
        line(x1, y1, x2, y2);
    }
}

function distance(point1, point2) {

    const x1 = point1.x;
    const y1 = point1.y;

    const x2 = point2.x;
    const y2 = point2.y;

    const dx = x2 - x1;
    const dy = y2 - y1;

    return Math.sqrt(dx*dx + dy*dy);
    
}

function LP_distance(l, point){

    const x1 = l.begin.x;
    const y1 = l.begin.y;

    const x2 = l.end.x;
    const y2 = l.end.y;

    const x0 = point.x;
    const y0 = point.y;

    const dx = x2 - x1;
    const dy = y2 - y1;

    let d = Math.abs((dx * (y1 - y0) - (x1 - x0) * dy)) / distance(l.begin, l.end);

    if ((Math.abs(x0 - x1) < Math.abs(x1 - x2) && Math.abs(x0 - x2) < Math.abs(x1 - x2)) ||
    (Math.abs(y0 - y1) < Math.abs(y1 - y2) && Math.abs(y0 - y2) < Math.abs(y1 - y2))){
        return d;
    }
    else{
        let d1 = distance(point, l.begin);
        let d2 = distance(point, l.end);

        return Min(d1, d2);
    }

}

function Min(a, b){

    if(a <= b){
        return a;
    }
    else{
        return b;
    }
}

function inSquare(line, point){

    const x1 = line.begin.x;
    const y1 = line.begin.y;

    const x2 = line.end.x;
    const y2 = line.end.y;

    const x0 = point.x;
    const y0 = point.y;

    let inSquare = false;

    if (abs(x0 - x1) <= abs(x1 - x2) && abs(y0 - y1) <= abs(y1 - y2) && abs(x0 - x2) <= abs(x1 - x2) && abs(y0 - y2) <= abs(y1 - y2)) {
        inSquare = true;
    }

    return inSquare;
}

function Rotate(arr, angle){
    var new_arr;
    var new_x;
    var new_y;

    new_x = cos(angle)*arr.x - sin(angle)*arr.y;
    new_y = sin(angle)*arr.x + cos(angle)*arr.y;

    new_arr = new Vector(new_x, new_y);

    return new_arr;

}

function Translate(arr, origin){

    var new_arr;
    var new_x;
    var new_y;

    new_x = origin.x + arr.x;
    new_y = origin.y + arr.y;

    new_arr = new Vector(new_x, new_y);

    return new_arr;

}

