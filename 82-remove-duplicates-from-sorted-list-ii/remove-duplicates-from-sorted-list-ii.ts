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

function deleteDuplicates(head: ListNode | null): ListNode | null {
    const dummy: ListNode = new ListNode(0, head);
    let left: ListNode = dummy;
    let right: ListNode = dummy.next;

    while (right !== null) {
        if (right.next !== null && right.val === right.next.val) {
            const dupVal: number = right.val;

            while (right !== null && right.val === dupVal) right = right.next;

            left.next = right;
        } else {
            left = right;
            right = right.next;
        }
    }

    return dummy.next;
};