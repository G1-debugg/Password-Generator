const char =
    ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z',
        'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
        '0', '1', '2', '3', '4', '5', '6', '7', '8', '9',
        '!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '-', '_', '=', '+', '[', ']', '{', '}', '\\', '|', ';', ':', "'", '"', ',', '<', '.', '>', '/', '?', '`', '~'
    ]

let copyMessage1=document.getElementById('copymessage1')
let copyMessage2=document.getElementById('copymessage2')
let msg1 = 'left password copied!'
let msg2 = 'right password copied!'

let genPass1 = document.getElementById('genpass1')
let genPass2 = document.getElementById('genpass2')
let pass1 = ''
let pass2 = ''


function genPassword() {
    if (pass1=='' && pass2=='') {
        for (let i = 0; i < 15; i++) {
            let randI = Math.floor(Math.random() * char.length)
            pass1 += char[randI]
        }
    
        for (let i = 0; i < 15; i++) {
            let randI = Math.floor(Math.random() * char.length)
            pass2 += char[randI]
        }
        
        genPass1.textContent = pass1
        genPass2.textContent = pass2
    }   
}

function copyPass1(){
    copyMessage1.textContent = msg1
    navigator.clipboard.writeText(pass1)
    pass1 = ''
    // msg1=''
}

function copyPass2(){
    copyMessage2.innerText = msg2
    navigator.clipboard.writeText(pass2)
    pass2 = ''
    // msg2=''
}



