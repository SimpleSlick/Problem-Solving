const input = require("prompt-sync")();

function palindrome(s: string): string {
    const n = s.length;
    const ans: string[] = new Array<string>(n).fill("");

    const freq: number[] = new Array<number>(26).fill(0);
    const baseCode = "A".charCodeAt(0);

    for (let i = 0; i < n; i++) {
        freq[s.charCodeAt(i) - baseCode] += 1;
    }

    let oddCount = 0;
    for (let i = 0; i < 26; i++) {
        if (freq[i] % 2 !== 0) {
            oddCount += 1;
        }
    }

    if (oddCount > 1) {
        return "NO SOLUTION";
    }

    let left = 0;
    let right = n - 1;

    for (let i = 0; i < 26; i++) {
        const ch = String.fromCharCode(baseCode + i);
        while (freq[i] > 1) {
            ans[left++] = ch;
            ans[right--] = ch;
            freq[i] -= 2;
        }
    }

    for (let i = 0; i < 26; i++) {
        if (freq[i] === 1) {
            ans[Math.floor(n / 2)] = String.fromCharCode(baseCode + i);
            break;
        }
    }

    return ans.join("");
}

const line: string = input("");
console.log(palindrome(line));