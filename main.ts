game.splash("Welcome to the Giuessepe recapi pizzaria")
let diameter = game.askForNumber("How big will the diameter be in inches")
let rent_price = 1
let labour_price = 0.75
let subtotal = labour_price + (rent_price + 0.5 * diameter)
game.splash("The subtotal is " + "$" + subtotal)
let HST = 1.13
let total = subtotal * HST
let rounded_total = Math.round(total * 100) / 100
game.splash("The total for a " + diameter + " Inch pizza" + "is" + "$ " + rounded_total)
