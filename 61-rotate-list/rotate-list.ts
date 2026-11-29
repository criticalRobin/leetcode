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

function rotateRight(head: ListNode | null, k: number): ListNode | null {
    if (head === null || head.next === null) return head;

    let nodes: number = 1;
    let tail: ListNode = head;

    while (tail.next !== null) {
        tail = tail.next;
        nodes++;
    }

    k %= nodes;
    
    if (k === 0) return head;

    let newTail: ListNode = head;

    for (let i: number = 0; i < nodes - k - 1; i++) {
        newTail = newTail.next;
    }

    let newHead: ListNode = newTail.next;
    newTail.next = null;
    tail.next = head;

    return newHead;
};