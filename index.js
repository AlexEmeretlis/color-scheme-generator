function renderColorScheme() {
    const colorPicker = document.getElementById("colorPicker").value.replace("#", "")
    const mode = document.getElementById("mode").value

    fetch(`https://www.thecolorapi.com/scheme?hex=${colorPicker}&mode=${mode}&count=5`)
        .then(res => res.json())
        .then(data => {
            const colorBars = data.colors.map(color => {
                return `
                <div class="color-item">
                    <div class="color-bar" style="background-color: ${color.hex.value}"></div>
                        <p data-color="${color.hex.value}">${color.hex.value}</p>
                </div>`
            })
            document.getElementById("color-container").innerHTML = colorBars.join("")
        })
}

document.addEventListener("submit", function (e) {
    e.preventDefault()
    renderColorScheme()
})

document.addEventListener("click", function(e) {
    if (e.target.dataset.color) {
        copyColor(e.target.dataset.color, e.target)
    }
})

function copyColor(hexValue,element) {
    navigator.clipboard.writeText(hexValue)
        .then(() => {
            element.textContent = "Copied!"
            setTimeout(() => {
                element.textContent = hexValue
            }, 1000)
        })
}

renderColorScheme()