import { User } from '../models/User';

export class UserForm {
    constructor(public parent: Element, public model: User) {
        this.bindModel();
    }

    bindModel(): void {
        this.model.on('change', () => {
            this.render();
        });
    }

    eventsMap(): { [key: string]: () => void } {
        return {
            'click:.set-age': this.onSetAgeClick,
            'click:.change-name': this.onChangeNameClick
        };
    }

    onSetAgeClick = (): void => {
        this.model.setRandomAge();
    }

    onChangeNameClick = (): void => {
        const input = this.parent.querySelector('input');
        if (input) {
            const name = input.value;
            this.model.set({ name });
        }
    }

    template(): string {
        return `
            <div>
                <h1>User Form</h1>
                <div> User Name: ${this.model.get('name')}</div>
                <div> User Age: ${this.model.get('age')}</div>
                <input />
                <button class="change-name">Change Name</button>
                <button class="set-age">Set Random Age</button>
            </div>
        `;
    }

    bindEvents(fragment: DocumentFragment): void {
        const eventsMap = this.eventsMap();

        for (let eventKey in eventsMap) {
            const [eventName, selector] = eventKey.split(':');
            const handler = eventsMap[eventKey];
            if (!eventName || !selector || !handler) continue;

            fragment.querySelectorAll(selector!).forEach(element => {
                element.addEventListener(eventName, handler);
            });
        }
    }

    render(): void {
        this.parent.innerHTML = '';

        const templateElement = document.createElement('template');
        templateElement.innerHTML = this.template();

        this.bindEvents(templateElement.content);

        this.parent.append(templateElement.content);
    }

}