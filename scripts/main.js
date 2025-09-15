
const calculateButton = document.getElementById('calculateBtn')
const principleInput = document.getElementById('userPrinciple')
const intrestInput = document.getElementById('userInterest')
const timeInput = document.getElementById('userTime')
const msgOut = document.getElementById('msgOut')

calculateButton.addEventListener('click', function(){

    msgOut.textContent = ""

    let userPrinciple = principleInput.value
    let userIntrest = intrestInput.value
    let userTime = timeInput.value

    let total = CalculateTotal(userPrinciple, userIntrest, userTime)
    let intrestPay = CalculateIntrestValue(total, parseFloat(userPrinciple))
    let msg = MakeSring(userPrinciple, userIntrest, userTime, String(intrestPay), String(total))

    msgOut.textContent = msg
    console.log(msg)

})

function CalculateTotal(principle, intrest, time){

    principle = parseFloat(principle)
    intrest = parseFloat(intrest)/100
    time = parseInt(time)

    return (principle*(1+(intrest*time))).toFixed(2)
}

function CalculateIntrestValue(total, principle){

    return total - principle
}

function MakeSring(principal, rate, time, intrest, total) {
    
    return'With a beginning principal of $' + principal + ' and with a growth rate of ' + rate +'% for ' + time + ' Years, Your Total Interest will be $' + intrest + ' with a grand total of $' + total

}