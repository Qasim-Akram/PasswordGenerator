// Configuration
const CONFIG = {
    PASSWORD_LENGTH: 15,
    ALL_CHARACTERS: [
        "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
        "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
        "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
        "@", "#", "$", "%", "^", "&", "*", "(", ")", "_", "+", "-", "=", "{", "}", "[",
        "]", "|", "\\", ":", ";", "\"", "'", "<", ">", "?", "/"
    ]
}

// DOM Elements
const DOM = {
    generateBtn: document.getElementById("generate-btn"),
    firstPass: document.getElementById("firstPass"),
    secondPass: document.getElementById("secondPass"),
    symbolCheckbox: document.getElementById('symbol-radio'),
    copyBtns: document.querySelectorAll('.copy-btn')
}

const PasswordGenerator = {
    charsets: {
        all: CONFIG.ALL_CHARACTERS.slice(),
        alphanumeric: []
    },

    
    init() {
        this.buildAlphanumericSet()
        this.attachEventListeners()
        this.generate()
    },

    // Build alphanumeric-only character set once
    buildAlphanumericSet() {
        this.charsets.alphanumeric = CONFIG.ALL_CHARACTERS.filter((char) => {
            return /^[a-z0-9]$/.test(char)
        })
    },


    attachEventListeners() {
        DOM.generateBtn.addEventListener('click', () => this.generate())
        DOM.symbolCheckbox.addEventListener('change', () => this.generate())
        
    
        DOM.copyBtns.forEach(btn => {
            btn.addEventListener('click', () => this.copyPassword(btn.dataset.target))
        })
    },

    // Get active character set based on checkbox state
    getActiveCharset() {
        return DOM.symbolCheckbox.checked ? this.charsets.all : this.charsets.alphanumeric
    },


    getRandomChar() {
        const charset = this.getActiveCharset()
        const randomIndex = Math.floor(Math.random() * charset.length)
        return charset[randomIndex]
    },

    // Generate two passwords
    generate() {
        this.clearPasswords()
        for (let i = 0; i < CONFIG.PASSWORD_LENGTH; i++) {
            DOM.firstPass.textContent += this.getRandomChar()
            DOM.secondPass.textContent += this.getRandomChar()
        }
    },


    clearPasswords() {
        DOM.firstPass.textContent = ''
        DOM.secondPass.textContent = ''
    },

    // Copy password to clipboard
    copyPassword(targetId) {
        const passwordText = document.getElementById(targetId).textContent
        if (!passwordText) return

        navigator.clipboard.writeText(passwordText).then(() => {
            const btn = document.querySelector(`[data-target="${targetId}"]`)
            const originalSvg = btn.innerHTML
            btn.innerHTML = '✓'
            btn.style.fontSize = '20px'
            
            setTimeout(() => {
                btn.innerHTML = originalSvg
                btn.style.fontSize = 'inherit'
            }, 1500)
        })
    }
}


PasswordGenerator.init()   

