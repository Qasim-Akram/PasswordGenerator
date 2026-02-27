# 🔐 Password Generator

<div align="center">

![Password Generator](https://img.shields.io/badge/Password-Generator-blueviolet?style=for-the-badge&logo=lock&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

**A clean, lightweight password generator that creates two strong 15-character passwords instantly — with or without special symbols.**

</div>

---

## ✨ Features

- 🔄 **Dual Password Generation** — generates two unique passwords at once so you always have a backup
- 🔣 **Symbol Toggle** — switch between alphanumeric-only or full special character sets with one click
- 📋 **One-Click Copy** — copy either password to your clipboard instantly with visual confirmation
- ⚡ **Zero Dependencies** — pure vanilla JavaScript, no libraries or frameworks needed
- 🎯 **15-Character Length** — long enough to be secure, short enough to be practical

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com//Qasim-Akram/PassworGenerator.git
```

### 2. Open in your browser

```bash
cd PasswordGenerator
open index.html
```

> No build steps. No installs. Just open and go.

---

## 🗂️ Project Structure

```
password-generator/
│
├── index.html        # Main HTML structure
├── style.css         # Styling
└── script.js         # Core password generation logic
```

---

## ⚙️ How It Works

The generator is built around a single `PasswordGenerator` object with a clean separation of concerns:

| Method | Description |
|---|---|
| `init()` | Builds character sets and binds event listeners |
| `getActiveCharset()` | Returns the correct character set based on the symbol toggle |
| `getRandomChar()` | Picks a cryptographically-random character from the active set |
| `generate()` | Clears and rebuilds both passwords |
| `copyPassword()` | Writes a password to the clipboard and shows a ✓ confirmation |

### Character Sets

| Mode | Characters Included |
|---|---|
| **Alphanumeric** | `a–z`, `0–9` |
| **All Characters** | `a–z`, `0–9`, `@#$%^&*()_+-={}[]` and more |

---

## 🛠️ Configuration

You can tweak the generator by editing the `CONFIG` object in `script.js`:

```js
const CONFIG = {
    PASSWORD_LENGTH: 15,       // Change password length here
    ALL_CHARACTERS: [ ... ]    // Add or remove characters from the pool
}
```

---

## 📸 Preview

> 

```
[ 🔐 Password Generator ]

  kT3#mZ9@xL1$vBq    [ Copy ]
  2nR%wY7!pD4^jQs    [ Copy ]

  [ ☑ Include Symbols ]   [ Generate ]
```

![alt text](image.png)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

Made with ❤️ and vanilla JavaScript

</div>