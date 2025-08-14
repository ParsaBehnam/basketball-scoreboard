let hScoreEl = document.getElementById("hScoreEl")

let aScoreEl = document.getElementById("aScoreEl")

let hcount = 0

let acount = 0


function homePlus1() {

    hcount += 1
    hScoreEl.textContent = hcount
    
    

}

function homePlus2() {
    
    hcount += 2
    hScoreEl.textContent = hcount
}

function homePlus3() {

    hcount += 3
    hScoreEl.textContent = hcount
    
}

function awayPlus1() {

    acount += 1
    aScoreEl.textContent = acount
    
}

function awayPlus2() {
    acount += 2
    aScoreEl.textContent = acount
}

function awayPlus3() {
    acount += 3
    aScoreEl.textContent = acount
    
}

function reset() {

    hScoreEl.textContent = 0

    aScoreEl.textContent = 0

    hcount = 0

    acount = 0

}

