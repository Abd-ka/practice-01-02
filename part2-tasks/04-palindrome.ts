export {};
function isPalindrome(text: string): boolean {
    const clean = text
        .toLowerCase()
        .replace(/[^a-zа-яё0-9]/g, "");

    return clean === clean.split("").reverse().join("");
}

// Tests
console.log(isPalindrome("А роза упала на лапу Азора"));
console.log(isPalindrome("Never odd or even"));
console.log(isPalindrome("TypeScript"));
