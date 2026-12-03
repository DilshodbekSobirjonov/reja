function calculateWords(a,b) {
    let count = 0
    let wordToArrray = [...b]

    for(let i = 0; i < wordToArrray.length + 1; i++) {
        if(wordToArrray[i] === a) {
            count++
        }

    }
    console.log('count', count)
}

module.exports = calculateWords