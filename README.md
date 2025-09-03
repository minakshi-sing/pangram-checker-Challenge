# 🧩 Pangram Checker Challenge

This repository contains my JavaScript solution to the 
The task is to determine whether a given sentence uses all the letters from a specified set at least once—and no other letters.

---

## ✅ Challenge Description

> Given a word or sentence and a string of lowercase letters, determine if the word or sentence uses all the letters from the given set at least once and no other letters.

---

## 💡 Approach

- Normalize the input by removing non-alphabetic characters and converting to lowercase.
- Use a Set to track unique letters in the sentence.
- Compare the sentence Set with the required letter Set.
- Return `true` only if both Sets match exactly.

---

## 🧪 Test Cases

```js
isPangram("hello", "helo");           // true
isPangram("hello world", "helowrd");  // true
isPangram("Hello World!", "heliowrd");// false
isPangram("abcdefg", "abcdefg");      // true
isPangram("abc def g", "abcdefg");    // true




