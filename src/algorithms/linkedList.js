export function createNode(value, next = null) {
  return { value, next };
}

export function insertAtBeginning(head, value) {
  const newNode = createNode(value, head);
  return newNode;
}

export function deleteNode(head, value) {
  if (!head) return null;
  if (head.value === value) return head.next;
  let current = head;
  while (current.next && current.next.value !== value) {
    current = current.next;
  }
  if (current.next && current.next.value === value) {
    current.next = current.next.next;
  }
  return head;
}

export function toArray(head) {
  const arr = [];
  let current = head;
  while (current) {
    arr.push(current.value);
    current = current.next;
  }
  return arr;
}
