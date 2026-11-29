# Problem Statement
You have two piles of coins with sizes $a$ and $b$. In each move, you can either take $1$ coin from the left pile and $2$ from the right, or $2$ coins from the left pile and $1$ from the right. Your goal is to quickly figure out if it is possible to completely empty both piles at the exact same time.

### Input Requirements:
* The first line gives $t$ ($1 \le t \le 10^5$), the number of test cases.
* Each of the next $t$ lines contains two integers $a$ and $b$ ($0 \le a, b \le 10^9$), representing the coins in each pile.

### Output Goal:
For each test case, print `"YES"` if both piles can be completely emptied, or `"NO"` if it is impossible.

# The Trap
## 2. The Trap (The Naive Bottleneck)

### The Obvious Approach:
The most natural first idea is to simulate the game move-by-move using a `while` loop or recursion (like Breadth-First Search or Depth-First Search). On every step, you check which pile currently has more coins, subtract $2$ coins from the bigger pile and $1$ coin from the smaller pile, and keep repeating this process until one or both piles reach $0$.

### Why this Approach Fails (The Bottlenecks):
* **Guaranteed Time Limit Exceeded ($O(a + b)$ per Test Case):**
  * The problem gives you up to $t = 10^5$ test cases, and the piles can hold up to $a, b = 10^9$ coins each.
  * Every single move removes only $3$ coins total. If a single test case has $a = 10^9$ and $b = 10^9$, simulating the game one move at a time takes roughly $\frac{2 \times 10^9}{3} \approx 6.6 \times 10^8$ loop iterations for just **one** test case.
  * Across $10^5$ test cases, this explodes to over $10^{13}$ operations, blowing way past the 1.00-second time limit.
* **Recursive Stack Overflow:**
  * If you write a recursive function to try both move options (`(a - 1, b - 2)` and `(a - 2, b - 1)`), the recursion depth reaches hundreds of millions of calls—crashing the program's call stack almost immediately—and creates an exponential $O(2^{\text{moves}})$ branching explosion.
* **Unnecessary Step-by-Step Tracking:**
  * You are not asked to print the exact sequence of moves or count how many turns it takes. You only need a simple `"YES"` or `"NO"` answer, so simulating individual coin removals is completely wasted work.

# Math Shortcut
* **Total Coins Rule (Divisibility by 3):** Every single move removes a total of $1 + 2 = 3$ coins across both piles. Because you remove $3$ coins every time, you can only reach zero if the total starting coins $(a + b)$ is cleanly divisible by $3$.
* **Balance Rule (The 2x Limit):** Even if you always pick the maximum possible amount ($2$ coins) from the larger pile on every move, the smaller pile still loses at least $1$ coin per move. This means the bigger pile cannot be more than twice the size of the smaller pile ($\max(a, b) \le 2 \times \min(a, b)$)—otherwise, the smaller pile will run out of coins before the bigger pile finishes.
* **The True Question:** You don't actually need to play the game or simulate any moves. You are simply checking two math rules at once: **Is $(a + b) \pmod 3 == 0$, AND is the bigger pile at most $2 \times$ the smaller pile?**

# Algorithm
```
BEGIN ALGORITHM
    t <- INPUT()

    WHILE (t--)
        (Long) -> a, b
        a, b <- INPUT()

        IF ((a + b) % 3 == 0 AND a <= 2 * b AND <= 2 * a)
            DISPLAY "YES"
        ELSE
            DISPLAY "NO"
        END IF
    END WHILE
END ALGORITHM
```

# Complexity Analysis
**Time Math**

To calculate how fast this algorithm runs, we analyze the repeating operations performed throughout the algorithm and represent them mathematically. The loop starts at $t$ and decrements $t$ by $1$ after each iteration. Therefore, the loop executes approximately $t$ times. During each iteration, the algorithm performs one addition, one modulo, two multiplications, and three comparison/logical operations, contributing approximately $7$ operations per iteration, while the remaining statements are constant operations. Therefore, the time equation becomes:

$$T(t) = 7t + 3$$

### Time Math
To calculate complexity we need to apply few principles:

- **Ignore Constants:** Constant values do not significantly affect the growth of an algorithm because they remain fixed even when the input size increases. Therefore, constants are ignored while finding the BigO notation. After removing constants, the equations becomes:

$$T(t) = t + 1$$

- **Power dominance:** In time complexity analysis, the term with the highest growth rate dominates the entire equation as the input size becomes very large. Lower-order terms and smaller growth terms become negligible. Here, the term with the highest power is n, so the equation simplifies to:

$$O(t) = t$$

Which can be finally represented as:

$$O(t)$$

### Space Math
To calculate the space complexity, we analyze how much memory the algorithm uses during execution. This algorithm mainly uses:

- `t` → stores the number of test cases
- `a` → stores the first input number of the current test case
- `b` → stores the second input number of the current test case

No arrays, recursion, or dynamically growing data structures are created. All variables require a fixed amount of memory regardless of the input value. Therefore, the space equation becomes:

$$S(t) = 3$$

After applying the principles of space complexity, the equation becomes:

$$S(t) = 1$$

Which can be finally represented as:

$$\boxed{O(1)}$$

### Auxiliary Space Math
To calculate the auxiliary space complexity, we exclude the input variable `t` and consider only the additional memory used during execution. The algorithm uses two auxiliary variables: `a` and `b`. Since their memory usage remains constant, the auxiliary space equation becomes:

$$AS(t) = 2$$

After removing constants, the equation becomes:

$$AS(t) = 1$$

Which can be finally represented as:

$$\boxed{O(1)}$$

# Edge Cases
### 1. Both Piles Already Empty ($a = 0, b = 0$)
The test case starts with zero coins in both piles:
* **Inside the algorithm:** The total coin count is $0 + 0 = 0$ (which is divisible by $3$), and $2 \times \min(0, 0) \ge \max(0, 0)$ ($0 \ge 0$, which is true). Because both piles are already empty, zero moves are required.
* **Result:** **False `"NO"` Rejection.** If the code explicitly rejects inputs containing zeros (e.g., adding a guard like `if (a == 0 || b == 0) return "NO"`), it will fail the $(0, 0)$ case. The guard must only reject inputs when *one* pile is zero while the other is strictly positive—which the inequality $2 \times \min(a, b) \ge \max(a, b)$ already handles naturally without special-casing.
### 2. One Pile Empty, One Pile Non-Empty ($a = 0, b = 3$ or $a = 6, b = 0$)
One pile has $0$ coins while the other pile has a positive multiple of $3$:
* **Inside the algorithm:** The divisibility check passes because $(0 + 3) \pmod 3 == 0$. However, every legal move removes at least $1$ coin from *both* piles, making it impossible to reduce the non-empty pile without dipping the empty pile below zero.
* **Result:** **Divisibility-Only Trap.** If an implementation only checks `(a + b) % 3 == 0` and forgets the balance ratio rule, it will falsely output `"YES"`. The ratio check $2 \times \min(a, b) \ge \max(a, b)$ evaluates to $0 \ge 3$ (false), safely catching and rejecting this case.
### 3. Extreme Skew Beyond the 2:1 Ratio ($a = 1, b = 5$ or $a = 2, b = 7$)
The total sum $(a + b)$ is cleanly divisible by $3$, but one pile is more than twice as large as the other:
* **Inside the algorithm:** For $(1, 5)$, the sum is $6$ (divisible by $3$). Even if you remove $2$ coins from the pile of $5$ and $1$ coin from the pile of $1$, the state becomes $(0, 3)$—leaving $3$ coins stranded in the right pile with no coins left on the left.
* **Result:** **False Positive Output.** Any solution missing the inequality check $2 \times \min(a, b) \ge \max(a, b)$ fails here. Checking $2 \times 1 \ge 5$ ($2 \ge 5$, false) immediately catches the imbalance.
### 4. Integer Overflow on Maximum Bounds ($a = 10^9, b = 10^9$)
Both piles contain the maximum allowed $10^9$ coins:
* **Inside the algorithm:** Computing `a + b` or `2 * min(a, b)` evaluates to $2 \times 10^9$. While $2 \times 10^9$ barely fits inside a signed 32-bit integer ($2{,}147{,}483{,}647$), slightly higher intermediate arithmetic or careless expressions (like `a + b + ...` or scaling) can overflow 32-bit registers in C++ or Java.
* **Result:** **Signed Integer Wrap-Around.** If `a + b` overflows into a negative value, `(a + b) % 3` produces a negative remainder (e.g., `-1` or `-2`) instead of `0`, causing a false `"NO"`. Always use 64-bit integers (`long long` in C++ or `long` in Java) to store $a$ and $b$.
### 5. I/O Bottleneck at $t = 10^5$ Test Cases
The input file supplies the maximum $10^5$ independent test queries within a strict 1.00-second time limit:
* **Inside the algorithm:** Even though the mathematical logic runs in $O(1)$ per query, reading $2 \times 10^5$ integers and flushing $10^5$ output lines happens inside a tight loop.
* **Result:** **I/O Time Limit Exceeded (TLE).** Using slow unbuffered I/O (such as standard `Scanner` in Java, `cin`/`cout` without `ios::sync_with_stdio(false)` in C++, or flushing the buffer on every line with `std::endl`) can easily exceed $1.00\text{ s}$. Fast I/O and buffered newline printing (`'\n'`) are mandatory to stay well under the time limit.