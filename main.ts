let remain = 0
game.splash("Enter the Number")
let Number2 = game.askForNumber("")
if (remain == 0) {
    game.splash("Number is Positive")
}
remain = Number2 % 2
if (remain == 0) {
    game.splash("" + Number2 + "is even number")
} else {
    game.splash("" + Number2 + "is odd number")
}
game.splash("number is negetive")
