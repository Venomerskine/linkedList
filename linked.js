class Node{
    constructor(value)
    {
        this.value = value
        this.next = null
    }
}

export class LinkedList{
    constructor()
    {
        this.head = null
        this.size = 0
    }

    append(value){
        const newNode = new Node(value);

        if(!this.head){
            this.head = newNode
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next
            }
            current.next = newNode
        }
        this.size++
    }

    prepend(value) {
        const newNode = new Node(value);
        newNode.next = this.head
        this.head = newNode
        this.size++
    }

    getSize(){
        return this.size
    }

    getHead(){
        return this.head
    }

    getTail (){
        if (!this.head) return null
        let current = this.head;
            while (current.next) {
                current = current.next
            }
            return current
    }

    at(index){
        if (index < 0 || index >= this.size){
            return null
        } else {
            let current = this.head
            let count = 0

            while(count < index){
                current = current.next
                count++
            }
            return current
        }
        }

    pop(){
        if (!this.head){
            return null
        } else if(!this.head.next) {
            this.head = null
            this.size--
            return
        } else {
            let current = this.head
            while(current.next.next){
                current = current.next
            }
            current.next = null
            this.size--
        }

    }

    contains(value){
        let current = this.head

        while(current !== null){
            if(current.value === value){
                return true
            }

            current = current.next
        }

        return false

    }

    find(value) {
        let current = this.head;
        let index = 0;

        while (current !== null) {
            if (current.value === value) {
            return index;
            }
            current = current.next;
            index++;
        }
        return -1;
    }

    tostring(){
        if(!this.head){
            return 'Empty List'
        } else{
            let current = this.head
            let result = ''

            while(current){
                result += current.value + ' -> '
                current = current.next
            }
            return result  + 'null'
        }
    }

    insertAt(value, index) {
        if (index < 0 || index > this.size) return null;

        if (index === 0) {
            this.prepend(value);
            return;
        }

        const newNode = new Node(value);
        let current = this.head;
        let count = 0;

        while (count < index - 1) {
            current = current.next;
            count++;
        }

        newNode.next = current.next;
        current.next = newNode;
        this.size++;
    }


    removeAt(index) {
        if (index < 0 || index >= this.size) return null;

        if (index === 0) {
            this.head = this.head.next;
            this.size--;
            return;
        }

        let current = this.head;
        let count = 0;

        while (count < index - 1) {
            current = current.next;
            count++;
        }

        current.next = current.next.next;
        this.size--;
    }


}