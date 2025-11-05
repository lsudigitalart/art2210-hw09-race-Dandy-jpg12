 apple = {
    x: 100,
    y: 50,
    r:50,

    x2: 95,
    y2: 15,
    r2:10,
    r3:20,

    x3: 110,
    y3: 40,
    r5: 20,

    speed: 10,

    falling: false,

    color: [200, 10, 50],
    color2: [200, 100, 120],
    color3: ["white"],

    move: function(){

        this.y = this.y + this.speed;
        


        this.y2 = this.y2 + this.speed;
       

        this.y3 = this.y3 + this.speed;
        
    },

    display: function(){
        noStroke()
        fill(this.color2);
        rect(this.x2, this.y2, this.r2, this.r3 )
        fill(this.color);
        circle(this.x, this.y, this.r)
        fill(this.color3);
        circle(this.x3, this.y3, this.r5)

    }
}

// Apple 2
apple2 = {
    x6: 500,
    y6: 190,
    r6:50,

    x7: 495,
    y7: 150,
    r7:10,
    r8:20,

    x8: 510,
    y8: 180,
    r9: 20,

    speed2: 6,

    color4: [100, 10, 50],
    color5: ["brown"],
    color6: ["white"],

    move2: function(){

        this.y6 = this.y6 + this.speed2;
        


        this.y7 = this.y7 + this.speed2;
       

        this.y8 = this.y8 + this.speed2;
        
    },

    display2: function(){
        noStroke()
        fill(this.color5);
        rect(this.x7, this.y7, this.r7, this.r8)
        fill(this.color4);
        circle(this.x6, this.y6, this.r6)
        fill(this.color6);
        circle(this.x8, this.y8, this.r9)

    }
}

// Apple 3
apple3 = {
    x7: 300,
    y7: 130,
    r7:50,

    x8: 295,
    y8: 90,
    r8:10,
    r9:20,

    x9: 310,
    y9: 120,
    r10: 20,

    speed3: 4,

    color8: [60, 230, 50],
    color9: [200, 100, 120],
    color10: ["white"],

    move3: function(){

        this.y7 = this.y7 + this.speed3;
        


        this.y8 = this.y8 + this.speed3;
       

        this.y9 = this.y9 + this.speed3;
        
    },

    display3: function(){
        noStroke()
        fill(this.color9);
        rect(this.x8, this.y8, this.r8, this.r9)
        fill(this.color8);
        circle(this.x7, this.y7, this.r7)
        fill(this.color10);
        circle(this.x9, this.y9, this.r10)

    }
}


function setup() {
  createCanvas(600,600)
}

function draw() {
  background(100, 100, 200)


//Trees
push();
noStroke();
fill("brown");
rect(150, 100, 200, 600)
pop();

push();
fill(1, 100, 50);
noStroke();
ellipse(100, 40, 300, 200)
ellipse(250, 70, 300, 200)
ellipse(500, 60, 300, 200)
circle (30, 130, 100)
circle (500, 130, 100)
pop();

push();
fill(1, 170, 50);
noStroke();
ellipse(20, 40, 300, 100)
ellipse(250, 50, 400, 140)
ellipse(500, 40, 400, 100)
circle (500, 110, 80)
circle (20, 120, 80)
pop();

if (apple.falling) apple.move();
if (apple2.falling) apple2.move2();
if (apple3.falling) apple3.move3();

apple.display()

apple2.display2()

apple3.display3()

textSize(30)
text("Click to Make the Apples fall", 100, 500);

}

function mousePressed(){
    apple.falling = true;
    apple2.falling = true;
    apple3.falling = true;
}

