class Solution {
public:
    int value(char ch){
        if(ch == 'I') return 1;
        if(ch == 'V') return 5;
        if(ch == 'X') return 10;
        if(ch == 'L') return 50;
        if(ch == 'C') return 100;
        if(ch == 'D') return 500;
        if(ch == 'M') return 1000;

        return 0;
    }

    int romanToInt(string s) {
        int total = 0;

        for(int i = 0; i < s.length(); i++){
            int current = value(s[i]);
            int next = value(s[i + 1]);

            if(i < s.length() && current < next){
                total -= current;
            }else{
                total += current;
            }
        }

        return total;
    }
};