export class Task {
    id: number;
    description: string;
    done: boolean;

    constructor(id: number, description: string) {
        this.id = id;
        this.description = description;
        this.done = false;
    }

}