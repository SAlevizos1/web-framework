import { User } from '../models/User';

export class UserForm {
    constructor(public parent: Element, public Model: User) { }

    eventsMap(): { [key: string]: () => void } {
        return {
            'click:.set-age': this.onSetAgeClick
        };
    }

    onSetAgeClick = (): void => {
        this.Model.setRandomAge();
    }

    template(): string {
        return `
            <div>
                <h1>User Form</h1>
                <div> User Name: ${this.Model.get('name')}</div>
                <div> User Age: ${this.Model.get('age')}</div>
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
        const templateElement = document.createElement('template');
        templateElement.innerHTML = this.template();
        this.bindEvents(templateElement.content);
        this.parent.append(templateElement.content);
    }

}