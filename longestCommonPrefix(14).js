// problem 14 leetcode 
// Write a function to find the longest common prefix string amongst an array of strings.

// If there is no common prefix, return an empty string "".

 

// Example 1:

// Input: strs = ["flower","flow","flight"]
// Output: "fl"
// Example 2:

// Input: strs = ["dog","racecar","car"]
// Output: ""
// Explanation: There is no common prefix among the input strings.
 

// Constraints:

// 1 <= strs.length <= 200
// 0 <= strs[i].length <= 200
// strs[i] consists of only lowercase English letters if it is non-empty.



/**
 * @param {string[]} strs
 * @return {string}
 */
var longestCommonPrefix = function(string) {
   let len_list = string.length;

    if (len_list == 0) return "";
    if (len_list == 1) return string[0];

    let min = string[0].length;

    // find shortest length
    for (let i = 1; i < len_list; i++) {
        if (string[i].length < min) {
            min = string[i].length;
        }
    }

    // compare characters
    for (let j = 0; j < min; j++) {
        for (let i = 0; i < len_list - 1; i++) {
            if (string[i][j] !== string[i + 1][j]) {
                return string[0].slice(0, j);
            }
        }
    }

    return string[0].slice(0, min);

};