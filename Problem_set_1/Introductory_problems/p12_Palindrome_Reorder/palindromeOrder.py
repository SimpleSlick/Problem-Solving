import sys

def palindrome(s: str) -> str:
    n = len(s)
    ans = [""] * n

    freq = [0] * 26
    for ch in s:
        freq[ord(ch) - ord("A")] += 1

    odd_count = sum(1 for f in freq if f % 2 != 0)
    if odd_count > 1:
        return "NO SOLUTION"

    left, right = 0, n - 1
    for i in range(26):
        ch = chr(ord("A") + i)
        while freq[i] > 1:
            ans[left] = ch
            ans[right] = ch
            left += 1
            right -= 1
            freq[i] -= 2

    for i in range(26):
        if freq[i] == 1:
            ans[n // 2] = chr(ord("A") + i)
            break

    return "".join(ans)

def main() -> None:
    line = sys.stdin.readline().rstrip("\r\n")
    print(palindrome(line))


if __name__ == "__main__":
    main()