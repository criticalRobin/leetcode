/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }
 */

function partition(head: ListNode | null, x: number): ListNode | null {
    if (head === null || head.next === null) return head;
    
    let curr: ListNode | null = head;
    let low: ListNode = new ListNode();
    let lowTail: ListNode = low;
    let high: ListNode = new ListNode();
    let highTail: ListNode = high;

    while (curr !== null) {
        const val: number = curr.val;

        if (val < x) {
            lowTail.next = curr;
            lowTail = lowTail.next;
        } else {
            highTail.next = curr;
            highTail = highTail.next;
        }

        curr = curr.next;
    }
    
    if (low.next === null) return high.next;
    if (high.next === null) return low.next;

    high = high.next;
    highTail.next = null;
    low = low.next;
    lowTail.next = high;

    return low;
};