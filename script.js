let colors = ["#F55A5A", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7"]
const buttonEl = document.getElementById('scheme-btn')
const banner = document.getElementById('banner')

/* Color Strips */

strips = [  document.getElementById("strip-1"), 
            document.getElementById("strip-2"), 
            document.getElementById("strip-3"), 
            document.getElementById("strip-4"), 
            document.getElementById("strip-5")
        ]


/* Color Labels */

labels = [  document.getElementById("label-1"), 
            document.getElementById("label-2"), 
            document.getElementById("label-3"), 
            document.getElementById("label-4"), 
            document.getElementById("label-5")
        ]


buttonEl.addEventListener('click', generateScheme)

document.addEventListener('click', function(e) {
    e.target.id === 'strip-1'? copyTextToClipboard(colors[0]) :
    e.target.id === 'strip-2'? copyTextToClipboard(colors[1]) :
    e.target.id === 'strip-3'? copyTextToClipboard(colors[2]) :
    e.target.id === 'strip-4'? copyTextToClipboard(colors[3]) :
    e.target.id === 'strip-5'? copyTextToClipboard(colors[4]) : null
})

/**
 * Takes the colors in the array, paints the strips and changes the label
 */    
function renderColors() {
    colors.forEach(function(color, index) {
        strips[index].style.background = color
        labels[index].textContent = color
    })
}

/**
 * Consumes ColorAPI, paints the strips and changes the label
 */    
function generateScheme() {

    let color = document.getElementById('color-input').value.slice(1)
    let mode = document.getElementById('type-input').value

    fetch(`https://www.thecolorapi.com/scheme?hex=${color}&mode=${mode}`)
        .then(response => response.json())
        .then(data => { colors = data.colors.map(color => color.hex.value)
                        renderColors()
                        })
}

function copyTextToClipboard(text) {
  navigator.clipboard.writeText(text)
    .then(() => {
      console.log('Text successfully copied to clipboard!');
      showBanner()
    })
}

function showBanner() {
    banner.style.display = 'block'
    setTimeout(() => {
        banner.style.display = 'none'
    }, 3000)

}
renderColors()