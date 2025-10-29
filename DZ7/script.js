class Cars {
  constructor(model, color, wheels, fuel){
    this.model = model
    this.color = color
    this.wheels = wheels
    this.fuel = fuel
  }
  start(){
    console.log(`Машина заведена ${--this.fuel}`);
  }
}

const car = new Cars("honda",'white', 4, 45) 

car.start()